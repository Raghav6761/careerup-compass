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

const VALID_ANCHORS = new Set(Object.keys(ANCHOR_NAMES_HE));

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

const geminiPickSchema = z.array(
  z.object({
    title: z.string(),
    anchor: z.string().default("technical"),
    reason: z.string().default(""),
    education: z.string().default(""),
  })
);

export interface GeminiCareer {
  hebrewTitle: string;
  anchorId: string;
  reason: string;
  education: string;
  rank: number;
}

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

  app.post("/api/career-recommendations", async (req, res) => {
    const body = requestSchema.safeParse(req.body);
    if (!body.success) {
      return res.status(400).json({ error: "Invalid request body" });
    }

    const { anchorScores, userProfile } = body.data;

    try {
      const anchorProfile = Object.entries(anchorScores)
        .sort(([, a], [, b]) => b - a)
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
      if (userProfile?.passions) profileLines.push(`- תחומי עניין ותיאור עצמי: ${userProfile.passions}`);
      if (userProfile?.currentRole) profileLines.push(`- רקע ותפקיד נוכחי: ${userProfile.currentRole}`);
      if (userProfile?.cvText) profileLines.push(`- קורות חיים (תמצית):\n${userProfile.cvText.slice(0, 2000)}`);

      const personalSection = profileLines.length > 0
        ? `\nפרופיל אישי של המשתמש:\n${profileLines.join("\n")}\n`
        : "";

      const filteringRules = profileLines.length > 0 ? `
כללי סינון חובה:
1. התאמת השכלה: בחר מקצועות שדורשים רמת השכלה התואמת את זו שצוינה.
   - "ללא תואר" → אל תציע מקצועות הדורשים תואר אקדמי.
   - "תעודה / הנדסאי" → העדף מקצועות טכניים-מקצועיים.
   - "תואר ראשון" / "תואר שני ומעלה" → אל תציע מקצועות שדורשים הכשרה מקצועית בלבד (כבאי, שוטר, נהג, טבח וכד').
2. התאמת מטרה:
   - "להתקדם בתחום הנוכחי" → תן עדיפות למקצועות המשך ישיר.
   - "כניסה לתחום חדש" / "שינוי קריירה" → תן עדיפות למקצועות שניתן להיכנס אליהם מרקע אחר.
   - "לעבוד משכיר לעצמאי/פרילנס" → תן עדיפות למקצועות עם פוטנציאל עצמאי.
   - "לעבור מעצמאי לשכר" → תן עדיפות למקצועות ארגוניים.
3. רקע מקצועי: אם צוינו קורות חיים או רקע — תן עדיפות למקצועות שדורשים מיומנויות דומות.
` : "";

      const prompt = `אתה יועץ קריירה ישראלי מומחה.

פרופיל מצפני קריירה (ציון מתוך 15): ${anchorProfile}
${personalSection}${filteringRules}
המשימה: הצע בדיוק 20 קריירות שיש להן ביקוש גבוה בשוק העבודה הישראלי ב-2025 ובשנים הקרובות (2026-2028), ומתאימות לפרופיל המצפנים והפרופיל האישי של המשתמש.

הקפד:
- שמות המקצועות יהיו בעברית ברורה שמוכרת בישראל (לדוגמה: "מהנדס תוכנה", "אנליסט נתונים", "מנהל מוצר")
- בחר מקצועות עם ביקוש אמיתי וצמיחה בשוק הישראלי בלבד
- לכל מקצוע ציין את מצפן הקריירה הדומיננטי (אחד מ: technical, managerial, autonomy, security, entrepreneurial, service, challenge, lifestyle)
- הסיבה תהיה משפט אחד קצר שמסביר למה המקצוע מתאים לפרופיל הספציפי הזה
- לכל מקצוע הוסף שדה "education" עם תיאור קצר של הלימודים הנדרשים בישראל (לדוגמה: "תואר ראשון בהנדסת תוכנה", "קורס מקצועי / בוטקמפ"). אם אין דרישת לימוד פורמלית — החזר מחרוזת ריקה "" בלבד

החזר ONLY מערך JSON של בדיוק 20 אובייקטים:
[{"title":"שם המקצוע בעברית","anchor":"technical","reason":"סיבה קצרה בעברית","education":"דרישת לימוד או ריק"},...]

JSON בלבד, ללא markdown.`;

      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: [{ role: "user", parts: [{ text: prompt }] }],
        config: {
          maxOutputTokens: 8192,
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              careers: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    title:     { type: Type.STRING },
                    anchor:    { type: Type.STRING },
                    reason:    { type: Type.STRING },
                    education: { type: Type.STRING },
                  },
                  required: ["title", "anchor", "reason", "education"],
                },
              },
            },
            required: ["careers"],
          },
        },
      });

      const raw = response.text ?? "";

      if (process.env.NODE_ENV !== "production") {
        console.log("[career-rec] raw length:", raw.length);
        console.log("[career-rec] raw (first 500):", raw.slice(0, 500));
        if (raw.length > 500) console.log("[career-rec] raw (last 200):", raw.slice(-200));
      }

      // Sanitize: strip BOM, fancy quotes, and any non-JSON prefix/suffix
      const sanitize = (s: string) =>
        s
          .replace(/^\uFEFF/, "")                // BOM
          .replace(/[\u200E\u200F\u202A-\u202E]/g, "") // bidi marks
          .replace(/[""]/g, '"')                 // fancy double quotes
          .replace(/['']/g, "'")                 // fancy single quotes
          .trim();

      const tryParse = (s: string) => {
        const clean = sanitize(s);
        const direct = JSON.parse(clean);
        return Array.isArray(direct)
          ? direct
          : ((direct.careers ?? Object.values(direct)[0]) as unknown[]);
      };

      let geminiPicks: Array<{ title: string; anchor: string; reason: string; education: string }> = [];

      let parseErr: unknown = null;
      try {
        const asArray = tryParse(raw);
        const parsed = geminiPickSchema.safeParse(asArray);
        if (parsed.success) {
          geminiPicks = parsed.data;
        } else {
          console.warn("[career-rec] schema mismatch:", parsed.error.issues.slice(0, 3));
        }
      } catch (e) {
        parseErr = e;
        console.warn("[career-rec] JSON.parse failed:", e instanceof Error ? e.message : String(e));

        // Fallback: extract the outermost {...} or [...] and retry
        const objMatch = raw.match(/\{[\s\S]*\}/);
        const arrMatch = raw.match(/\[[\s\S]*\]/);
        const candidate = objMatch?.[0] ?? arrMatch?.[0];
        if (candidate) {
          try {
            const asArray = tryParse(candidate);
            const parsed = geminiPickSchema.safeParse(asArray);
            if (parsed.success) {
              geminiPicks = parsed.data;
              parseErr = null;
            } else {
              console.warn("[career-rec] fallback schema mismatch:", parsed.error.issues.slice(0, 3));
            }
          } catch (e2) {
            console.warn("[career-rec] fallback parse failed:", e2 instanceof Error ? e2.message : String(e2));
          }
        }

        if (parseErr) {
          console.warn("[career-rec] No usable JSON in Gemini response. Raw length:", raw.length);
        }
      }

      const recommendations: GeminiCareer[] = geminiPicks.slice(0, 20).map((p, idx) => ({
        hebrewTitle: p.title,
        anchorId: VALID_ANCHORS.has(p.anchor) ? p.anchor : "technical",
        reason: p.reason,
        education: p.education ?? "",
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
