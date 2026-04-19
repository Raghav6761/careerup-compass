import type { Express } from "express";
import { createServer, type Server } from "http";
import { z } from "zod";
import { GoogleGenAI } from "@google/genai";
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

const candidateSchema = z.object({
  code: z.string(),
  hebrewTitle: z.string(),
  anchorId: z.string(),
  relevanceScore: z.number(),
});

const userProfileSchema = z.object({
  status: z.string().optional(),
  goal: z.string().optional(),
  education: z.string().optional(),
  educationDetails: z.string().optional(),
  ageRange: z.string().optional(),
  passions: z.string().optional(),
  currentRole: z.string().optional(),
  cvText: z.string().optional(),
}).optional();

const requestSchema = z.object({
  anchorScores: z.record(z.string(), z.number()),
  candidates: z.array(candidateSchema).min(1),
  userProfile: userProfileSchema,
});

const geminiPickSchema = z.array(
  z.object({ code: z.string(), reason: z.string().default("") })
);

export type RankedOccupation = z.infer<typeof candidateSchema> & {
  reason: string;
  rank: number;
};

const chatRequestSchema = z.object({
  message: z.string().min(1),
  history: z.array(z.object({ role: z.enum(["user", "model"]), text: z.string() })).default([]),
  context: z.object({
    anchorScores: z.record(z.string(), z.number()),
    primaryAnchorId: z.string(),
    primaryAnchorName: z.string(),
    secondaryAnchorName: z.string().optional(),
    allAnchorsRanked: z.array(z.object({ id: z.string(), name: z.string(), score: z.number() })),
  }),
});

export async function registerRoutes(httpServer: Server, app: Express): Promise<Server> {
  app.post("/api/chat", async (req, res) => {
    const body = chatRequestSchema.safeParse(req.body);
    if (!body.success) {
      return res.status(400).json({ error: "Invalid request body" });
    }

    const { message, history, context } = body.data;

    const anchorProfileText = context.allAnchorsRanked
      .map(a => `${a.name}: ${a.score}/15`)
      .join(" | ");

    const systemPrompt = `אתה יועץ קריירה ישראלי ידידותי ומקצועי. אתה עוזר למשתמש להבין את תוצאות מבחן מצפני הקריירה שלו (מבוסס על תאוריית Edgar Schein).

פרופיל המשתמש:
- מצפן ראשי: ${context.primaryAnchorName}${context.secondaryAnchorName ? `\n- מצפן משני: ${context.secondaryAnchorName}` : ""}
- ציוני כל המצפנים (מתוך 15): ${anchorProfileText}

ענה תמיד בעברית. היה קצר, ברור וממוקד.`;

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

  app.post("/api/career-recommendations", async (req, res) => {
    const body = requestSchema.safeParse(req.body);
    if (!body.success) {
      return res.status(400).json({ error: "Invalid request body" });
    }

    const { anchorScores, candidates, userProfile } = body.data;

    try {
      const anchorProfile = Object.entries(anchorScores)
        .sort(([, a], [, b]) => b - a)
        .map(([id, score]) => `${ANCHOR_NAMES_HE[id] ?? id}:${score}`)
        .join(" | ");

      const candidateList = candidates
        .map((c, i) => `${i + 1}. ${c.code} — ${c.hebrewTitle}`)
        .join("\n");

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
      if (userProfile?.passions) profileLines.push(`- תחומי עניין/תחביבים: ${userProfile.passions}`);
      if (userProfile?.currentRole) profileLines.push(`- תיאור עצמי: ${userProfile.currentRole}`);
      if (userProfile?.cvText) profileLines.push(`- קורות חיים (תמצית):\n${userProfile.cvText.slice(0, 2000)}`);

      const personalSection = profileLines.length > 0
        ? `\nפרופיל אישי של המשתמש:\n${profileLines.join("\n")}\n`
        : "";

      const prompt = `המשתמש הוא ישראלי המחפש קריירה בשוק העבודה הישראלי.
פרופיל מצפני קריירה (ציון מתוך 15): ${anchorProfile}
${personalSection}
מהרשימה הבאה, בחר ודרג בדיוק 20 מקצועות המתאימים ביותר —
לפי פרופיל המצפנים האישי, הפרופיל האישי של המשתמש, ולפי ביקוש גבוה בשוק העבודה הישראלי כיום וצפי ביקוש גבוה בשנים הקרובות.

מועמדים:
${candidateList}

החזר ONLY מערך JSON של בדיוק 20 אובייקטים:
[{"code":"XX-XXXX.XX","reason":"משפט קצר בעברית המסביר למה המקצוע מתאים לפרופיל"},...]

השתמש רק בקודים מהרשימה למעלה. JSON בלבד, ללא markdown.`;

      const stream = await ai.models.generateContentStream({
        model: "gemini-2.5-flash",
        contents: [{ role: "user", parts: [{ text: prompt }] }],
        config: { maxOutputTokens: 8192 },
      });

      let raw = "";
      for await (const chunk of stream) {
        raw += chunk.text ?? "";
      }

      const codeMap = new Map(candidates.map(c => [c.code, c]));
      let geminiPicks: Array<{ code: string; reason: string }> = [];

      const arrayMatch = raw.match(/\[[\s\S]*\]/);
      if (arrayMatch) {
        try {
          const parsed = geminiPickSchema.safeParse(JSON.parse(arrayMatch[0]));
          if (parsed.success) {
            geminiPicks = parsed.data.filter(p => codeMap.has(p.code));
          } else {
            console.warn("[career-rec] Gemini response did not match expected schema");
          }
        } catch {
          console.warn("[career-rec] Gemini response contained invalid JSON");
        }
      } else {
        console.warn("[career-rec] No JSON array found in Gemini response");
      }

      const seen = new Set(geminiPicks.map(p => p.code));
      for (const c of candidates) {
        if (geminiPicks.length >= 20) break;
        if (!seen.has(c.code)) {
          geminiPicks.push({ code: c.code, reason: "" });
          seen.add(c.code);
        }
      }

      const recommendations: RankedOccupation[] = geminiPicks.slice(0, 20).map(({ code, reason }, idx) => ({
        ...codeMap.get(code)!,
        reason,
        rank: idx + 1,
      }));

      res.json({ recommendations });
    } catch (err) {
      console.error("[career-rec] error:", err);
      res.status(500).json({ error: "Failed to generate recommendations" });
    }
  });

  return httpServer;
}
