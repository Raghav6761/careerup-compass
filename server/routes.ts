import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { z } from "zod";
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

const candidateSchema = z.object({
  code: z.string(),
  hebrewTitle: z.string(),
  anchorId: z.string(),
  relevanceScore: z.number(),
});

const requestBodySchema = z.object({
  anchorScores: z.record(z.string(), z.number()),
  candidates: z.array(candidateSchema).min(1),
});

export type RankedOccupation = z.infer<typeof candidateSchema> & {
  reason: string;
  rank: number;
};

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  /**
   * POST /api/career-recommendations
   *
   * Body (validated by requestBodySchema):
   *   anchorScores: Record<string, number>    — 8 anchors, score 0–15
   *   candidates: Array<{ code, hebrewTitle, anchorId, relevanceScore }>
   *
   * Returns: { recommendations: RankedOccupation[] }
   *   — exactly 20 items, best-match first, each with rank (1-based) and reason
   */
  app.post("/api/career-recommendations", async (req, res) => {
    const parsed = requestBodySchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({ error: "Invalid request body", details: parsed.error.flatten() });
    }

    const { anchorScores, candidates } = parsed.data;

    try {
      const anchorProfile = Object.entries(anchorScores)
        .sort(([, a], [, b]) => b - a)
        .map(([id, score]) => `${ANCHOR_NAMES_HE[id] ?? id}:${score}`)
        .join(" | ");

      const candidateList = candidates
        .map((c, i) => `${i + 1}:${c.code}=${c.hebrewTitle}`)
        .join("\n");

      // Pipe-delimited format: compact and robust to partial responses
      // Each line: CODE|Hebrew-reason — no JSON nesting, no brackets to balance
      const prompt = `Career anchor profile (score/15): ${anchorProfile}

Candidates (${candidates.length}):
${candidateList}

Select and rank exactly 20 candidates that best match this anchor profile.
Reply with ONLY 20 lines (best match first), one per line, in this exact format:
CODE|2-3 Hebrew words

Example output:
15-1252.00|מומחיות טכנית
17-2141.00|אתגר הנדסי

No JSON, no markdown, no extra text — just the 20 lines.`;

      // Streaming to collect the complete response without truncation
      const stream = await ai.models.generateContentStream({
        model: "gemini-2.5-flash",
        contents: [{ role: "user", parts: [{ text: prompt }] }],
        config: { maxOutputTokens: 8192 },
      });

      let raw = "";
      for await (const chunk of stream) {
        raw += chunk.text ?? "";
      }

      console.log("[career-rec] response length:", raw.length, "| preview:", raw.slice(0, 300));

      const codeMap = new Map(candidates.map(c => [c.code, c]));
      let geminiPicks: Array<{ code: string; reason: string }> = [];

      // Primary parser: pipe-delimited lines "CODE|reason" — resilient to partial truncation
      // since each complete line is independently parseable.
      const lines = raw.split(/\n/).map(l => l.trim()).filter(Boolean);
      for (const line of lines) {
        const pipeIdx = line.indexOf("|");
        if (pipeIdx > 0) {
          const code = line.slice(0, pipeIdx).trim();
          const reason = line.slice(pipeIdx + 1).trim();
          if (codeMap.has(code)) geminiPicks.push({ code, reason });
        }
      }

      // Fallback A: if Gemini ignored the pipe format and responded with JSON,
      // extract individual complete pairs using a regex that works on partial JSON too.
      // Pattern matches: ["XX-XXXX.XX","reason text"]
      if (geminiPicks.length < 10) {
        const pairRegex = /\["(\d{2}-\d{4}\.\d{2})","([^"]+)"\]/g;
        const partialPicks: Array<{ code: string; reason: string }> = [];
        let m: RegExpExecArray | null;
        while ((m = pairRegex.exec(raw)) !== null) {
          const code = m[1];
          const reason = m[2];
          if (codeMap.has(code)) partialPicks.push({ code, reason });
        }
        if (partialPicks.length > geminiPicks.length) {
          geminiPicks = partialPicks;
          console.log("[career-rec] used JSON pair extractor, found", partialPicks.length);
        }
      }

      // Fallback B: parse a full JSON array from the response
      if (geminiPicks.length < 10) {
        try {
          const arrMatch = raw.match(/\[[\s\S]*\]/);
          if (arrMatch) {
            const topLevel = JSON.parse(arrMatch[0]) as unknown[];
            const jsonPicks: Array<{ code: string; reason: string }> = [];
            for (const item of topLevel) {
              if (Array.isArray(item) && item.length >= 1) {
                const code = String(item[0]);
                const reason = item.length >= 2 ? String(item[1]) : "";
                if (codeMap.has(code)) jsonPicks.push({ code, reason });
              } else if (item !== null && typeof item === "object" && !Array.isArray(item)) {
                const obj = item as Record<string, unknown>;
                const code = String(obj["code"] ?? obj["c"] ?? "");
                const reason = String(obj["reason"] ?? obj["r"] ?? "");
                if (code && codeMap.has(code)) jsonPicks.push({ code, reason });
              } else if (typeof item === "string" && codeMap.has(item)) {
                jsonPicks.push({ code: item, reason: "" });
              }
            }
            if (jsonPicks.length > geminiPicks.length) {
              geminiPicks = jsonPicks;
              console.log("[career-rec] used JSON array parser, found", jsonPicks.length);
            }
          }
        } catch {
          // ignore JSON parse errors
        }
      }

      console.log("[career-rec] picked", geminiPicks.length, "from Gemini");

      // Deduplicate by code
      const seen = new Set<string>();
      geminiPicks = geminiPicks.filter(({ code }) => {
        if (seen.has(code)) return false;
        seen.add(code);
        return true;
      });

      // Guarantee exactly 20: if Gemini returned fewer, fill from candidates in relevance order
      for (const c of candidates) {
        if (geminiPicks.length >= 20) break;
        if (!seen.has(c.code)) {
          geminiPicks.push({ code: c.code, reason: "" });
          seen.add(c.code);
        }
      }

      const recommendations: RankedOccupation[] = geminiPicks.slice(0, 20).map(({ code, reason }, idx) => {
        const occ = codeMap.get(code)!;
        return {
          code,
          hebrewTitle: occ.hebrewTitle,
          anchorId: occ.anchorId,
          relevanceScore: occ.relevanceScore,
          reason,
          rank: idx + 1,
        };
      });

      res.json({ recommendations });
    } catch (err) {
      console.error("Error calling Gemini for career recommendations:", err);
      res.status(500).json({ error: "Failed to generate recommendations" });
    }
  });

  return httpServer;
}
