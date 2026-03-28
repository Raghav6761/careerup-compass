import { getOccupationsByGroups } from "./onetOccupations";

export interface AnchorSOCGroup {
  groupCode: string;
  hebrewName: string;
}

// Maps each career anchor ID to a prioritized list of SOC major groups
export const anchorSOCMap: Record<string, string[]> = {
  technical:       ["15", "17", "19", "49"],
  managerial:      ["11"],
  autonomy:        ["23", "27", "41"],
  security:        ["43", "13", "25", "37", "53"],
  entrepreneurial: ["13", "41", "11"],
  service:         ["21", "29", "31", "25", "39"],
  challenge:       ["33", "23", "55", "19"],
  lifestyle:       ["25", "27", "35", "37", "39", "45", "53"],
};

export function getCareersForAnchor(anchorId: string) {
  const groupCodes = anchorSOCMap[anchorId] ?? [];
  return getOccupationsByGroups(groupCodes);
}
