import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({
  apiKey: process.env.AI_INTEGRATIONS_GEMINI_API_KEY,
  httpOptions: {
    apiVersion: "",
    baseUrl: process.env.AI_INTEGRATIONS_GEMINI_BASE_URL,
  } as any,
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

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  /**
   * POST /api/career-recommendations
   * Body: {
   *   anchorScores: Record<string, number>,       // 8 anchors, score 0–15
   *   candidates: Array<{ code, title, hebrewTitle, anchorId, relevanceScore }>
   * }
   * Returns: Array<{ code, hebrewTitle, anchorId, reason }> — top 20
   */
  app.post("/api/career-recommendations", async (req, res) => {
    try {
      const { anchorScores, candidates } = req.body as {
        anchorScores: Record<string, number>;
        candidates: Array<{
          code: string;
          title: string;
          hebrewTitle: string;
          anchorId: string;
          relevanceScore: number;
        }>;
      };

      if (!anchorScores || !candidates || !Array.isArray(candidates)) {
        return res.status(400).json({ error: "Missing anchorScores or candidates" });
      }

      // Format anchor scores for the prompt (sorted highest first)
      const sortedAnchors = Object.entries(anchorScores)
        .sort(([, a], [, b]) => b - a)
        .map(([id, score]) => `${ANCHOR_NAMES_HE[id] ?? id}: ${score}/15`)
        .join("\n");

      // Compact candidate list: just index and code (shorter prompt = more output budget)
      const candidateList = candidates
        .map((c, i) => `${i + 1}:${c.code}`)
        .join(" ");

      const prompt = `Career anchor profile (scores out of 15):
${sortedAnchors}

Candidate occupation codes (${candidates.length} total):
${candidateList}

Task: Select and rank the best 20 occupation codes from the list above that best fit this career anchor profile. Consider all anchors weighted by their scores.

Reply ONLY with a JSON object, no other text:
{"top20":["XX-XXXX.XX","XX-XXXX.XX",...]}

Rules:
- Exactly 20 codes, ranked best-first
- Codes must match exactly from the candidate list
- JSON only, no markdown`;

      // Use streaming to collect the full response and avoid truncation
      const stream = await ai.models.generateContentStream({
        model: "gemini-2.5-flash",
        contents: [{ role: "user", parts: [{ text: prompt }] }],
        config: {
          maxOutputTokens: 8192,
        },
      });

      let raw = "";
      for await (const chunk of stream) {
        raw += chunk.text ?? "";
      }

      console.log("[career-recommendations] full streamed response length:", raw.length);
      console.log("[career-recommendations] raw preview:", raw.slice(0, 300));

      // Extract JSON object from the response (handle markdown fences + extra text)
      const jsonMatch = raw.match(/\{[\s\S]*\}/);
      if (!jsonMatch) {
        throw new Error(`No JSON object found in Gemini response: ${raw.slice(0, 200)}`);
      }
      const jsonText = jsonMatch[0];

      const parsed = JSON.parse(jsonText) as { top20: string[] };
      const codes = parsed.top20 ?? [];

      // Build response by matching codes back to candidates
      const codeMap = new Map(candidates.map(c => [c.code, c]));
      const result = codes.slice(0, 20)
        .map(code => {
          const occ = codeMap.get(code);
          if (!occ) return null;
          return {
            code,
            hebrewTitle: occ.hebrewTitle,
            anchorId: occ.anchorId,
            reason: "",
          };
        })
        .filter(Boolean);

      res.json({ recommendations: result });
    } catch (err) {
      console.error("Error calling Gemini for career recommendations:", err);
      res.status(500).json({ error: "Failed to generate recommendations" });
    }
  });

  return httpServer;
}
