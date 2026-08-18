import type { LeadTimeStage } from "@/types/quotes";

export const leadTimeByStage: LeadTimeStage[] = [
  { stage: "Intake → assign", days: 0.8, isBottleneck: false },
  { stage: "Extraction & review", days: 1.6, isBottleneck: false },
  { stage: "Selection & pricing", days: 2.4, isBottleneck: true },
  { stage: "Quote build & send", days: 1.4, isBottleneck: false },
];

export const leadTimeTargetDays = 5.0;
