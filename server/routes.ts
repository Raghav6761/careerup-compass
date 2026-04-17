import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({
  apiKey: process.env.AI_INTEGRATIONS_GEMINI_API_KEY,
  httpOptions: {
    apiVersion: "",
    baseUrl: process.env.AI_INTEGRATIONS_GEMINI_BASE_URL,
  },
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
   *
   * Body: {
   *   anchorScores: Record<string, number>,         // 8 anchors, score 0–15
   *   candidates: Array<{ code, hebrewTitle, anchorId, relevanceScore }>
   * }
   *
   * Returns: { recommendations: Array<{ code, hebrewTitle, anchorId, reason }> }
   *   — always exactly 20 items (Gemini picks, fallback fills from candidates)
   */
  app.post("/api/career-recommendations", async (req, res) => {
    try {
      const { anchorScores, candidates } = req.body as {
        anchorScores: Record<string, number>;
        candidates: Array<{
          code: string;
          hebrewTitle: string;
          anchorId: string;
          relevanceScore: number;
        }>;
      };

      if (!anchorScores || !candidates || !Array.isArray(candidates) || candidates.length === 0) {
        return res.status(400).json({ error: "Missing anchorScores or candidates" });
      }

      // Anchor profile summary, sorted highest first
      const anchorProfile = Object.entries(anchorScores)
        .sort(([, a], [, b]) => b - a)
        .map(([id, score]) => `${ANCHOR_NAMES_HE[id] ?? id}:${score}`)
        .join(" | ");

      // Compact candidate list: "index:code=hebrewName" for each candidate
      const candidateList = candidates
        .map((c, i) => `${i + 1}:${c.code}=${c.hebrewTitle}`)
        .join("\n");

      // Simple pipe-delimited format: resilient to partial truncation
      const prompt = `Career anchor profile (score/15): ${anchorProfile}

Candidates (${candidates.length}):
${candidateList}

Select and rank exactly 20 candidates that best match this anchor profile.

Respond ONLY with 20 lines in this exact format (one per line, no extra text):
CODE|brief Hebrew reason (2-3 words)

Example:
15-1252.00|מומחיות טכנית
17-2141.00|הנדסה ואתגר

Output only the 20 lines, nothing else.`;

      // Streaming to collect the complete response
      const stream = await ai.models.generateContentStream({
        model: "gemini-2.5-flash",
        contents: [{ role: "user", parts: [{ text: prompt }] }],
        config: { maxOutputTokens: 8192 },
      });

      let raw = "";
      for await (const chunk of stream) {
        raw += chunk.text ?? "";
      }

      console.log("[career-rec] response length:", raw.length, "| preview:", raw.slice(0, 200));

      // Parse the pipe-delimited response: "CODE|Hebrew reason" per line
      // Also handles JSON fallback formats in case Gemini ignores the format instruction
      const codeMap = new Map(candidates.map(c => [c.code, c]));
      let geminiPicks: Array<{ code: string; reason: string }> = [];

      // Primary: parse pipe-delimited lines (XX-XXXX.XX|reason)
      const lines = raw.split(/\n/).map(l => l.trim()).filter(Boolean);
      for (const line of lines) {
        const pipeIdx = line.indexOf("|");
        if (pipeIdx > 0) {
          const code = line.slice(0, pipeIdx).trim();
          const reason = line.slice(pipeIdx + 1).trim();
          if (codeMap.has(code)) {
            geminiPicks.push({ code, reason });
          }
        }
      }

      // Fallback A: JSON object with array value (handles {"r":[...]} or {"recommendations":[...]})
      if (geminiPicks.length < 5) {
        try {
          const objMatch = raw.match(/\{[\s\S]*?\}/);
          if (objMatch) {
            const obj = JSON.parse(objMatch[0]) as Record<string, unknown>;
            const arr = (obj["r"] ?? obj["recommendations"] ?? obj["top20"] ??
              Object.values(obj).find(v => Array.isArray(v))) as unknown[] | undefined;
            if (Array.isArray(arr)) {
              geminiPicks = [];
              for (const item of arr) {
                if (Array.isArray(item) && item.length >= 1) {
                  const code = String(item[0]);
                  const reason = String(item[1] ?? "");
                  if (codeMap.has(code)) geminiPicks.push({ code, reason });
                } else if (item && typeof item === "object" && !Array.isArray(item)) {
                  const o = item as Record<string, string>;
                  const code = o["code"] ?? o["c"] ?? "";
                  const reason = o["reason"] ?? o["r"] ?? "";
                  if (code && codeMap.has(code)) geminiPicks.push({ code, reason });
                } else if (typeof item === "string" && codeMap.has(item)) {
                  geminiPicks.push({ code: item, reason: "" });
                }
              }
            }
          }
        } catch {
          // ignore JSON parse errors in fallback
        }
      }

      // Fallback B: flat JSON array at top level
      if (geminiPicks.length < 5) {
        try {
          const arrMatch = raw.match(/\[[\s\S]*?\]/);
          if (arrMatch) {
            const arr = JSON.parse(arrMatch[0]) as unknown[];
            const fb: Array<{ code: string; reason: string }> = [];
            for (const item of arr) {
              if (typeof item === "string" && codeMap.has(item)) {
                fb.push({ code: item, reason: "" });
              } else if (Array.isArray(item) && item.length >= 1) {
                const code = String(item[0]);
                const reason = String(item[1] ?? "");
                if (codeMap.has(code)) fb.push({ code, reason });
              }
            }
            if (fb.length > geminiPicks.length) geminiPicks = fb;
          }
        } catch {
          // ignore
        }
      }

      console.log("[career-rec] picked", geminiPicks.length, "from Gemini");

      // Deduplicate
      const seen = new Set<string>();
      geminiPicks = geminiPicks.filter(({ code }) => {
        if (seen.has(code)) return false;
        seen.add(code);
        return true;
      });

      // Guarantee exactly 20: if Gemini returned fewer, fill from candidates in order
      if (geminiPicks.length < 20) {
        for (const c of candidates) {
          if (geminiPicks.length >= 20) break;
          if (!seen.has(c.code)) {
            geminiPicks.push({ code: c.code, reason: "" });
            seen.add(c.code);
          }
        }
      }

      const result = geminiPicks.slice(0, 20).map(({ code, reason }) => {
        const occ = codeMap.get(code)!;
        return {
          code,
          hebrewTitle: occ.hebrewTitle,
          anchorId: occ.anchorId,
          reason,
        };
      });

      res.json({ recommendations: result });
    } catch (err) {
      console.error("Error calling Gemini for career recommendations:", err);
      res.status(500).json({ error: "Failed to generate recommendations" });
    }
  });

  return httpServer;
}
