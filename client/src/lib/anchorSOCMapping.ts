import { getOccupationsByGroups } from "./onetOccupations";

// Maps each career anchor ID to SOC major group codes.
// IMPORTANT: Each SOC group code appears under exactly ONE anchor (its primary anchor).
// Assignment follows the task spec: when a SOC group maps to multiple anchors,
// it is placed under the FIRST anchor listed (the primary one).
//
// Primary assignments:
//  11 → managerial          (only)
//  13 → entrepreneurial     (primary; also sec-related)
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
export const anchorSOCMap: Record<string, string[]> = {
  technical:       ["15", "17", "19", "47", "49", "51"],
  managerial:      ["11"],
  autonomy:        ["23", "27", "41"],
  security:        ["43", "53"],
  entrepreneurial: ["13"],
  service:         ["21", "25", "29", "31", "39"],
  challenge:       ["33", "55"],
  lifestyle:       ["35", "37", "45"],
};

export function getCareersForAnchor(anchorId: string) {
  const groupCodes = anchorSOCMap[anchorId] ?? [];
  return getOccupationsByGroups(groupCodes);
}
