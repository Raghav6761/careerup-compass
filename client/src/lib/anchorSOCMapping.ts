import { getOccupationsByGroups, allOccupationsByCode } from "./onetOccupations";
import { curatedTop, groupRelevance } from "./anchorRelevanceRanking";

export interface AnchorSOCGroupDef {
  groupCode: string;
  hebrewName: string;
}

// Hebrew display names for every SOC major group used in this app
export const socGroupHebrewNames: Record<string, string> = {
  "11": "ניהול",
  "13": "עסקים, כלכלה ומימון",
  "15": "מחשוב ומתמטיקה",
  "17": "הנדסה ואדריכלות",
  "19": "מדעים",
  "21": "שירותים קהילתיים וסוציאליים",
  "23": "משפט",
  "25": "חינוך והוראה",
  "27": "אמנות, מדיה ובידור",
  "29": "בריאות ורפואה",
  "31": "סיוע רפואי ותמיכה",
  "33": "ביטחון ואכיפת חוק",
  "35": "מזון ואוכל",
  "37": "תחזוקה וניקיון",
  "39": "שירותים אישיים",
  "41": "מכירות ושיווק",
  "43": "אדמיניסטרציה ומשרד",
  "45": "חקלאות, דיג ויערנות",
  "47": "בנייה ועבודות עפר",
  "49": "תחזוקה ותיקונים",
  "51": "ייצור ותעשייה",
  "53": "תחבורה והובלה",
  "55": "שירות צבאי",
};

// Maps each career anchor ID to SOC major group codes.
// Each SOC group appears under exactly ONE anchor (its primary anchor).
export const anchorSOCMap: Record<string, AnchorSOCGroupDef[]> = {
  technical:      [{ groupCode: "15", hebrewName: socGroupHebrewNames["15"] }, { groupCode: "17", hebrewName: socGroupHebrewNames["17"] }, { groupCode: "19", hebrewName: socGroupHebrewNames["19"] }, { groupCode: "47", hebrewName: socGroupHebrewNames["47"] }, { groupCode: "49", hebrewName: socGroupHebrewNames["49"] }, { groupCode: "51", hebrewName: socGroupHebrewNames["51"] }],
  managerial:     [{ groupCode: "11", hebrewName: socGroupHebrewNames["11"] }],
  autonomy:       [{ groupCode: "23", hebrewName: socGroupHebrewNames["23"] }, { groupCode: "27", hebrewName: socGroupHebrewNames["27"] }, { groupCode: "41", hebrewName: socGroupHebrewNames["41"] }],
  security:       [{ groupCode: "43", hebrewName: socGroupHebrewNames["43"] }, { groupCode: "53", hebrewName: socGroupHebrewNames["53"] }],
  entrepreneurial:[{ groupCode: "13", hebrewName: socGroupHebrewNames["13"] }],
  service:        [{ groupCode: "21", hebrewName: socGroupHebrewNames["21"] }, { groupCode: "25", hebrewName: socGroupHebrewNames["25"] }, { groupCode: "29", hebrewName: socGroupHebrewNames["29"] }, { groupCode: "31", hebrewName: socGroupHebrewNames["31"] }, { groupCode: "39", hebrewName: socGroupHebrewNames["39"] }],
  challenge:      [{ groupCode: "33", hebrewName: socGroupHebrewNames["33"] }, { groupCode: "55", hebrewName: socGroupHebrewNames["55"] }],
  lifestyle:      [{ groupCode: "35", hebrewName: socGroupHebrewNames["35"] }, { groupCode: "37", hebrewName: socGroupHebrewNames["37"] }, { groupCode: "45", hebrewName: socGroupHebrewNames["45"] }],
};

// ─── Build full per-anchor rankings covering all ~923 occupations ─────────────
//
// For each anchor:
//   Tier 1 — curatedTop entries in explicit order (most relevant first).
//   Tier 2 — remaining occupations sorted by group relevance score (desc),
//             then by SOC code (asc) as a stable tiebreaker.
//
// This produces a complete ordered list where every occupation participates.
// Computed once at module load time (not per query).

function buildFullRankings(): Record<string, string[]> {
  const allCodes = Array.from(allOccupationsByCode.keys());
  const anchorIds = Object.keys(curatedTop);
  const result: Record<string, string[]> = {};

  for (const anchorId of anchorIds) {
    const curated = curatedTop[anchorId] ?? [];
    const curatedSet = new Set(curated);
    const grpScores = groupRelevance[anchorId] ?? {};

    // Occupations not in the curated list, sorted by group relevance then SOC code
    const remaining = allCodes
      .filter(code => !curatedSet.has(code))
      .sort((a, b) => {
        const groupA = a.split("-")[0];
        const groupB = b.split("-")[0];
        const scoreA = grpScores[groupA] ?? 0;
        const scoreB = grpScores[groupB] ?? 0;
        if (scoreB !== scoreA) return scoreB - scoreA; // higher relevance first
        return a.localeCompare(b);                      // stable SOC code order
      });

    result[anchorId] = [...curated, ...remaining];
  }

  return result;
}

// Pre-computed complete rankings: anchorId → ordered array of all ~923 SOC codes
export const anchorRelevanceRanking: Record<string, string[]> = buildFullRankings();

// Validation: assert every anchor has a full ranking (dev-time safety check).
// Guard is written to be safe in both Vite browser bundles and Node environments.
const _isDev = (typeof import.meta !== "undefined" && (import.meta as { env?: { DEV?: boolean } }).env?.DEV === true)
  || (typeof process !== "undefined" && process.env?.NODE_ENV === "development");
if (_isDev) {
  const totalOccupations = allOccupationsByCode.size;
  for (const [anchorId, ranking] of Object.entries(anchorRelevanceRanking)) {
    if (ranking.length !== totalOccupations) {
      console.warn(
        `[anchorSOCMapping] Ranking for "${anchorId}" has ${ranking.length} entries, expected ${totalOccupations}.`
      );
    }
    const unique = new Set(ranking).size;
    if (unique !== ranking.length) {
      console.warn(
        `[anchorSOCMapping] Ranking for "${anchorId}" has ${ranking.length - unique} duplicate SOC codes.`
      );
    }
  }
}

export function getCareersForAnchor(anchorId: string) {
  const groupDefs = anchorSOCMap[anchorId] ?? [];
  const groupCodes = groupDefs.map(g => g.groupCode);
  return getOccupationsByGroups(groupCodes).map((item) => ({
    ...item,
    hebrewName: socGroupHebrewNames[item.group.code] ?? item.group.hebrewName,
    occupations: [...item.occupations]
      .sort((a, b) => a.code.localeCompare(b.code))
      .slice(0, 30),
  }));
}

export interface RankedOccupation {
  code: string;
  title: string;
  hebrewTitle: string;
  groupCode: string;
  anchorId: string;
  anchorScore: number;
  relevanceScore: number;
}

/**
 * Returns the top N most relevant occupations for the user's anchor profile.
 *
 * Algorithm:
 * 1. For every anchor, use its complete pre-ranked SOC list (all ~923 occupations).
 * 2. Assign each occupation a contribution per anchor:
 *      contribution = anchorWeight × (1 / (rankPosition + 1))
 *    where anchorWeight = userAnchorScore / maxPossibleScore (normalised 0–1).
 * 3. Accumulate contributions into a total relevance score per occupation.
 *    The anchor with the highest individual contribution is recorded separately
 *    for icon attribution (best single-anchor contribution, not cumulative total).
 * 4. Sort by total relevance score descending, return top N enriched occupations.
 */
export function getTopCareersForProfile(
  anchorScores: Record<string, number>,
  topN = 20
): RankedOccupation[] {
  const MAX_ANCHOR_SCORE = 25; // 5 statements × max rating 5

  interface OccData {
    totalScore: number;
    bestAnchorId: string;
    bestAnchorContrib: number;
    bestAnchorScore: number;
  }
  const occMap = new Map<string, OccData>();

  for (const [anchorId, userScore] of Object.entries(anchorScores)) {
    if (userScore <= 0) continue;
    const ranking = anchorRelevanceRanking[anchorId];
    if (!ranking) continue;

    const anchorWeight = userScore / MAX_ANCHOR_SCORE;

    ranking.forEach((socCode, rankIdx) => {
      const contribution = anchorWeight / (rankIdx + 1);
      const existing = occMap.get(socCode);

      if (!existing) {
        occMap.set(socCode, {
          totalScore: contribution,
          bestAnchorId: anchorId,
          bestAnchorContrib: contribution,
          bestAnchorScore: userScore,
        });
      } else {
        existing.totalScore += contribution;
        if (contribution > existing.bestAnchorContrib) {
          existing.bestAnchorId = anchorId;
          existing.bestAnchorContrib = contribution;
          existing.bestAnchorScore = userScore;
        }
      }
    });
  }

  // Sort by cumulative relevance score, take top N
  const sorted = Array.from(occMap.entries())
    .sort(([, a], [, b]) => b.totalScore - a.totalScore)
    .slice(0, topN);

  const results: RankedOccupation[] = [];
  for (const [socCode, data] of sorted) {
    const occ = allOccupationsByCode.get(socCode);
    if (!occ) continue;
    results.push({
      code: occ.code,
      title: occ.title,
      hebrewTitle: occ.hebrewTitle,
      groupCode: occ.groupCode,
      anchorId: data.bestAnchorId,
      anchorScore: data.bestAnchorScore,
      relevanceScore: data.totalScore,
    });
  }

  return results;
}
