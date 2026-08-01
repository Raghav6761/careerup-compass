import type { Express } from "express";
import { createServer, type Server } from "http";
import { z } from "zod";
import { GoogleGenAI, Type } from "@google/genai";
import { storage } from "./storage";

const ai = new GoogleGenAI({
  apiKey: process.env.AI_INTEGRATIONS_GEMINI_API_KEY,
  httpOptions: { apiVersion: "", baseUrl: process.env.AI_INTEGRATIONS_GEMINI_BASE_URL },
});

const ANCHOR_NAMES_HE: Record<string, string> = {
  technical: "התמחות מקצועית",
  managerial: "ניהול",
  autonomy: "אוטונומיה ועצמאות",
  security: "ביטחון ויציבות",
  entrepreneurial: "יזמות",
  service: "שירות ומסירות",
  challenge: "אתגר טהור",
  lifestyle: "אורח חיים משולב",
};


const userProfileSchema = z.object({
  status: z.string().max(200).optional(),
  goal: z.string().max(200).optional(),
  education: z.string().max(200).optional(),
  educationDetails: z.string().max(2000).optional(),
  ageRange: z.string().max(100).optional(),
  passions: z.string().max(4000).optional(),
  currentRole: z.string().max(4000).optional(),
  cvText: z.string().transform(s => s.slice(0, 30000)).optional(),
}).optional();

const requestSchema = z.object({
  anchorScores: z.record(z.string(), z.number()),
  userProfile: userProfileSchema,
});


const chatRequestSchema = z.object({
  message: z.string().min(1).max(4000),
  history: z.array(z.object({ role: z.enum(["user", "model"]), text: z.string().transform(s => s.slice(0, 8000)) })).transform(h => h.slice(-60)).default([]),
  context: z.object({
    anchorScores: z.record(z.string(), z.number()),
    primaryAnchorId: z.string().max(100),
    primaryAnchorName: z.string().max(200),
    secondaryAnchorName: z.string().max(200).optional(),
    allAnchorsRanked: z.array(z.object({ id: z.string().max(100), name: z.string().max(200), score: z.number() })).max(20),
  }),
});

// ── Server-side access control for the AI endpoints ───────────────────────
// The UI is gated by AccessGate (Clerk + central hub), but the API itself must
// also verify the caller. We delegate verification to the same central hub the
// client uses (GET /api/user/me with the Clerk Bearer token) and require an
// ACTIVE, non-expired account. Results are cached in-memory per token so a
// chat session doesn't hammer the hub. Skipped in local development, where no
// hub is running.
const IS_DEV = process.env.NODE_ENV !== "production";
const CENTRAL_API_URL = process.env.CENTRAL_API_URL || "https://lgn.careerup.co.il";

const ACCESS_OK_TTL_MS = 5 * 60_000;
const ACCESS_DENIED_TTL_MS = 60_000;
const accessCache = new Map<string, { ok: boolean; expires: number }>();

function pruneAccessCache() {
  if (accessCache.size <= 2000) return;
  const now = Date.now();
  accessCache.forEach((v, k) => {
    if (v.expires <= now) accessCache.delete(k);
  });
  // Still oversized (unlikely) → drop oldest entries.
  if (accessCache.size > 2000) {
    const keys = Array.from(accessCache.keys());
    for (const k of keys) {
      accessCache.delete(k);
      if (accessCache.size <= 1000) break;
    }
  }
}

// Simple in-memory sliding-window rate limiter keyed by token.
const rateBuckets = new Map<string, number[]>();
function isRateLimited(key: string, limit: number, windowMs: number): boolean {
  const now = Date.now();
  const bucket = (rateBuckets.get(key) ?? []).filter(t => now - t < windowMs);
  if (bucket.length >= limit) {
    rateBuckets.set(key, bucket);
    return true;
  }
  bucket.push(now);
  rateBuckets.set(key, bucket);
  if (rateBuckets.size > 5000) rateBuckets.clear(); // safety valve
  return false;
}

function requireActiveAccess(limit: number, windowMs: number) {
  return async (req: import("express").Request, res: import("express").Response, next: import("express").NextFunction) => {
    if (IS_DEV) return next(); // local dev has no hub; UI is still gated by Clerk

    const auth = req.headers.authorization;
    if (!auth || !auth.startsWith("Bearer ")) {
      return res.status(401).json({ error: "Unauthorized" });
    }
    const token = auth.slice(7);

    if (isRateLimited(token, limit, windowMs)) {
      return res.status(429).json({ error: "Too many requests" });
    }

    const cached = accessCache.get(token);
    if (cached && cached.expires > Date.now()) {
      if (cached.ok) return next();
      return res.status(401).json({ error: "Unauthorized" });
    }

    try {
      const hubRes = await fetch(`${CENTRAL_API_URL}/api/user/me`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!hubRes.ok) {
        accessCache.set(token, { ok: false, expires: Date.now() + ACCESS_DENIED_TTL_MS });
        pruneAccessCache();
        return res.status(401).json({ error: "Unauthorized" });
      }
      const data = await hubRes.json();
      const ok = !!data.isActive && !data.isExpired;
      accessCache.set(token, { ok, expires: Date.now() + (ok ? ACCESS_OK_TTL_MS : ACCESS_DENIED_TTL_MS) });
      pruneAccessCache();
      if (!ok) return res.status(401).json({ error: "Unauthorized" });
      return next();
    } catch (err) {
      // Fail closed: if the hub is unreachable we do not serve AI requests.
      console.error("[access] hub verification failed:", err);
      return res.status(503).json({ error: "Access verification unavailable" });
    }
  };
}

export async function registerRoutes(httpServer: Server, app: Express): Promise<Server> {
  app.post("/api/chat", requireActiveAccess(30, 5 * 60_000), async (req, res) => {
    const body = chatRequestSchema.safeParse(req.body);
    if (!body.success) {
      return res.status(400).json({ error: "Invalid request body" });
    }

    const { message, history, context } = body.data;

    const anchorProfileText = context.allAnchorsRanked
      .map(a => `${a.name}: ${a.score}/25`)
      .join(" | ");

    const systemPrompt = `אתה יועץ קריירה ישראלי ידידותי ומקצועי. אתה עוזר למשתמש להבין את תוצאות מבחן מצפני הקריירה שלו (מבוסס על תאוריית Edgar Schein).

פרופיל המשתמש:
- מצפן ראשי: ${context.primaryAnchorName}${context.secondaryAnchorName ? `\n- מצפן משני: ${context.secondaryAnchorName}` : ""}
- ציוני כל המצפנים (מתוך 25): ${anchorProfileText}

ענה תמיד בעברית. היה קצר, ברור וממוקד. אל תשתמש ב-markdown, כוכביות, קווים תחתונים, # או כל עיצוב טקסט אחר — טקסט רגיל בלבד.`;

    res.setHeader("Content-Type", "text/event-stream");
    res.setHeader("Cache-Control", "no-cache");
    res.setHeader("Connection", "keep-alive");
    res.flushHeaders();

    try {
      const contents = [
        { role: "user" as const, parts: [{ text: systemPrompt }] },
        { role: "model" as const, parts: [{ text: "מובן! אני כאן לעזור לך להבין את תוצאות הפרופיל שלך." }] },
        ...history.map(msg => ({
          role: msg.role as "user" | "model",
          parts: [{ text: msg.text }],
        })),
        { role: "user" as const, parts: [{ text: message }] },
      ];

      const stream = await ai.models.generateContentStream({
        model: "gemini-2.5-flash",
        contents,
        config: { maxOutputTokens: 1024 },
      });

      for await (const chunk of stream) {
        const text = chunk.text ?? "";
        if (text) {
          res.write(`data: ${JSON.stringify({ text })}\n\n`);
        }
      }

      res.write(`data: [DONE]\n\n`);
      res.end();
    } catch (err) {
      console.error("[chat] error:", err);
      res.write(`data: ${JSON.stringify({ error: "Failed to generate reply" })}\n\n`);
      res.end();
    }
  });

  app.post("/api/anchor-insights", requireActiveAccess(10, 10 * 60_000), async (req, res) => {
    const body = requestSchema.safeParse(req.body);
    if (!body.success) {
      return res.status(400).json({ error: "Invalid request body" });
    }

    const { anchorScores, userProfile } = body.data;

    try {
      const sorted = Object.entries(anchorScores).sort(([, a], [, b]) => b - a);
      const primaryAnchorId = sorted[0]?.[0] ?? "technical";
      const primaryAnchorName = ANCHOR_NAMES_HE[primaryAnchorId] ?? primaryAnchorId;
      const secondaryAnchorName = sorted[1] ? (ANCHOR_NAMES_HE[sorted[1][0]] ?? sorted[1][0]) : null;

      const anchorProfile = sorted
        .map(([id, score]) => `${ANCHOR_NAMES_HE[id] ?? id}:${score}`)
        .join(" | ");

      const profileLines: string[] = [];
      if (userProfile?.status) profileLines.push(`- סטטוס: ${userProfile.status}`);
      if (userProfile?.goal) profileLines.push(`- מטרה: ${userProfile.goal}`);
      if (userProfile?.education) {
        const eduStr = userProfile.educationDetails
          ? `${userProfile.education} — ${userProfile.educationDetails}`
          : userProfile.education;
        profileLines.push(`- השכלה: ${eduStr}`);
      }
      if (userProfile?.ageRange) profileLines.push(`- טווח גיל: ${userProfile.ageRange}`);
      if (userProfile?.passions) profileLines.push(`- תחומי עניין: ${userProfile.passions}`);
      if (userProfile?.currentRole) profileLines.push(`- תפקיד נוכחי: ${userProfile.currentRole}`);
      if (userProfile?.cvText) profileLines.push(`- קורות חיים:\n${userProfile.cvText.slice(0, 1500)}`);

      const personalSection = profileLines.length > 0
        ? `\nפרופיל אישי:\n${profileLines.join("\n")}\n`
        : "";

      const prompt = `אתה יועץ קריירה ישראלי מומחה המתמחה בתאוריית מצפני הקריירה של Edgar Schein.

פרופיל מצפני קריירה (ציון מתוך 25): ${anchorProfile}
מצפן ראשי: ${primaryAnchorName}${secondaryAnchorName ? `\nמצפן משני: ${secondaryAnchorName}` : ""}
${personalSection}
המשימה: צור 7 תובנות מקצועיות קצרות וממוקדות עבור אדם עם המצפן הראשי "${primaryAnchorName}".

החזר JSON עם בדיוק 7 שדות:
- mostImportant: מה הדבר הכי חשוב לו בתפקיד (משפט ספציפי אחד)
- negotiation: על מה הוא יתמקח בחוזה העבודה (2-3 פריטים, פסיק מפריד)
- promotionType: סוג הקידום שישמח אותו ביותר (משפט אחד)
- orgType: גודל וסוג ארגון מתאים (סטארטאפ/חברה גדולה/ממשלה וכו' עם הסבר קצר)
- centralization: רמת ריכוזיות מועדפת — ביזורי/ריכוזי/היברידי עם הסבר קצר
- workCulture: תרבות וסביבת עבודה אידאלית (משפט אחד)
- redFlag: דגל אדום — סביבת עבודה שתגרום לאי-שביעות רצון (משפט אחד, קצר)

כל תשובה עברית טבעית, קצרה, ספציפית לפרופיל הייחודי הזה.`;

      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: [{ role: "user", parts: [{ text: prompt }] }],
        config: {
          maxOutputTokens: 8192,
          // gemini-2.5-flash is a thinking model whose thinking tokens count
          // against maxOutputTokens. This is a simple phrasing task — disable
          // thinking so the budget goes entirely to the JSON output (also faster).
          thinkingConfig: { thinkingBudget: 0 },
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              mostImportant:  { type: Type.STRING },
              negotiation:    { type: Type.STRING },
              promotionType:  { type: Type.STRING },
              orgType:        { type: Type.STRING },
              centralization: { type: Type.STRING },
              workCulture:    { type: Type.STRING },
              redFlag:        { type: Type.STRING },
            },
            required: ["mostImportant", "negotiation", "promotionType", "orgType", "centralization", "workCulture", "redFlag"],
          },
        },
      });

      const raw = response.text ?? "";
      const finishReason = response.candidates?.[0]?.finishReason ?? "UNKNOWN";

      if (!raw.trim()) {
        throw new Error(`Empty Gemini response (finishReason: ${finishReason})`);
      }

      let insights: Record<string, string>;
      try {
        // With responseMimeType: "application/json" + responseSchema the model
        // returns raw JSON; only strip a BOM / stray code fences defensively.
        const cleaned = raw
          .replace(/^\uFEFF/, "")
          .replace(/^```(?:json)?\s*/im, "")
          .replace(/\s*```\s*$/m, "")
          .trim();
        insights = JSON.parse(cleaned);
      } catch {
        throw new Error(`Could not parse Gemini response (finishReason: ${finishReason}, length: ${raw.length})`);
      }

      res.json({ insights });
    } catch (err) {
      console.error("[anchor-insights] error:", err);
      res.status(500).json({ error: "Failed to generate insights" });
    }
  });

  return httpServer;
}
