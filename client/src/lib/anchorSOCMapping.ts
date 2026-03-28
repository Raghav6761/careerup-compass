import { getOccupationsByGroups, allOccupationsByCode } from "./onetOccupations";
import { anchorRelevanceRanking } from "./anchorRelevanceRanking";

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
// IMPORTANT: Each SOC group code appears under exactly ONE anchor (its primary anchor).
// Assignment follows the task spec: when a SOC group maps to multiple anchors,
// it is placed under the FIRST anchor listed (the primary one).
//
// Primary assignments:
//  11 → managerial          (only)
//  13 → entrepreneurial     (primary; also security-related)
//  15 → technical           (only)
//  17 → technical           (only)
//  19 → technical           (primary over challenge)
//  21 → service             (only)
//  23 → autonomy            (primary over challenge)
//  25 → service             (primary over lifestyle)
//  27 → autonomy            (primary over lifestyle)
//  29 → service             (primary over technical)
//  31 → service             (only)
//  33 → challenge           (only)
//  35 → lifestyle           (only)
//  37 → lifestyle           (primary over security)
//  39 → service             (primary over lifestyle)
//  41 → autonomy            (primary over entrepreneurial)
//  43 → security            (only)
//  45 → lifestyle           (only)
//  47 → technical           (primary over security)
//  49 → technical           (only)
//  51 → technical           (primary over security)
//  53 → security            (primary over lifestyle)
//  55 → challenge           (only)
export const anchorSOCMap: Record<string, AnchorSOCGroupDef[]> = {
  technical: [
    { groupCode: "15", hebrewName: socGroupHebrewNames["15"] },
    { groupCode: "17", hebrewName: socGroupHebrewNames["17"] },
    { groupCode: "19", hebrewName: socGroupHebrewNames["19"] },
    { groupCode: "47", hebrewName: socGroupHebrewNames["47"] },
    { groupCode: "49", hebrewName: socGroupHebrewNames["49"] },
    { groupCode: "51", hebrewName: socGroupHebrewNames["51"] },
  ],
  managerial: [
    { groupCode: "11", hebrewName: socGroupHebrewNames["11"] },
  ],
  autonomy: [
    { groupCode: "23", hebrewName: socGroupHebrewNames["23"] },
    { groupCode: "27", hebrewName: socGroupHebrewNames["27"] },
    { groupCode: "41", hebrewName: socGroupHebrewNames["41"] },
  ],
  security: [
    { groupCode: "43", hebrewName: socGroupHebrewNames["43"] },
    { groupCode: "53", hebrewName: socGroupHebrewNames["53"] },
  ],
  entrepreneurial: [
    { groupCode: "13", hebrewName: socGroupHebrewNames["13"] },
  ],
  service: [
    { groupCode: "21", hebrewName: socGroupHebrewNames["21"] },
    { groupCode: "25", hebrewName: socGroupHebrewNames["25"] },
    { groupCode: "29", hebrewName: socGroupHebrewNames["29"] },
    { groupCode: "31", hebrewName: socGroupHebrewNames["31"] },
    { groupCode: "39", hebrewName: socGroupHebrewNames["39"] },
  ],
  challenge: [
    { groupCode: "33", hebrewName: socGroupHebrewNames["33"] },
    { groupCode: "55", hebrewName: socGroupHebrewNames["55"] },
  ],
  lifestyle: [
    { groupCode: "35", hebrewName: socGroupHebrewNames["35"] },
    { groupCode: "37", hebrewName: socGroupHebrewNames["37"] },
    { groupCode: "45", hebrewName: socGroupHebrewNames["45"] },
  ],
};

const MAX_OCCUPATIONS_PER_GROUP = 30;

export function getCareersForAnchor(anchorId: string) {
  const groupDefs = anchorSOCMap[anchorId] ?? [];
  const groupCodes = groupDefs.map(g => g.groupCode);
  return getOccupationsByGroups(groupCodes).map((item) => ({
    ...item,
    hebrewName: socGroupHebrewNames[item.group.code] ?? item.group.hebrewName,
    occupations: [...item.occupations]
      .sort((a, b) => a.code.localeCompare(b.code))
      .slice(0, MAX_OCCUPATIONS_PER_GROUP),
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
 * 1. For every anchor, retrieve its ranked SOC list from anchorRelevanceRanking.
 * 2. Assign each occupation a contribution per anchor:
 *      contribution = anchorWeight × (1 / (rankPosition + 1))
 *    where anchorWeight = userAnchorScore / maxPossibleScore (normalised 0–1).
 * 3. Accumulate contributions into a total relevance score per occupation.
 *    The anchor with the highest individual contribution is recorded separately
 *    for icon attribution (so we always credit the single strongest anchor,
 *    not a blended "winner" based on an ever-growing cumulative total).
 * 4. Sort by total relevance score descending, return top N enriched occupations.
 */
export function getTopCareersForProfile(
  anchorScores: Record<string, number>,
  topN = 30
): RankedOccupation[] {
  const MAX_ANCHOR_SCORE = 15; // 3 statements × max rating 5

  // Per SOC code: track (a) cumulative score for sorting, (b) best single-anchor attribution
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
        // Update attribution only when this anchor contributes more than the current best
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

  // Enrich with occupation data from the database
  const results: RankedOccupation[] = [];
  for (const [socCode, data] of sorted) {
    const occ = allOccupationsByCode.get(socCode);
    if (!occ) continue; // SOC code not in our database — skip silently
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
