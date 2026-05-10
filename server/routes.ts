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
  userProfile: userProfileSchema,
});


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

  app.post("/api/anchor-insights", async (req, res) => {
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
          maxOutputTokens: 2048,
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
      let insights: Record<string, string>;

      try {
        const cleaned = raw
          .replace(/^\uFEFF/, "")
          .replace(/^```(?:json)?\s*/im, "")
          .replace(/\s*```\s*$/m, "")
          .replace(/[""]/g, '"')
          .trim();
        insights = JSON.parse(cleaned);
      } catch {
        const match = raw.match(/\{[\s\S]*\}/);
        if (match) {
          insights = JSON.parse(match[0]);
        } else {
          throw new Error("Could not parse Gemini response");
        }
      }

      res.json({ insights });
    } catch (err) {
      console.error("[anchor-insights] error:", err);
      res.status(500).json({ error: "Failed to generate insights" });
    }
  });

  return httpServer;
}
