export type CaseStatus =
  | "Ready to review"
  | "Needs clarification"
  | "In progress"
  | "Awaiting customer";

export type Priority = "High" | "Medium" | "Low";

export type IseAvailability = "Active" | "Pending";

export interface IseTeamMember {
  id: string;
  name: string;
  availability: IseAvailability;
  currentCaseId: string;
  openCaseCount: number;
}

export interface QuoteVolumePoint {
  week: string;
  received: number;
  quoted: number;
}

export interface LeadTimeStage {
  stage: string;
  days: number;
  isBottleneck: boolean;
}

export interface QuoteCase {
  id: string;
  opportunityId: string;
  customer: string;
  region: string;
  request: string;
  sites: number;
  iseId: string;
  iseName: string;
  status: CaseStatus;
  priority: Priority;
  dueDate: string;
  estValue: number;
}

export interface OpenQuotesSummary {
  totalOpen: number;
  assigned: number;
  unassigned: number;
  highPriority: number;
  totalPipeline: number;
}

export interface CurrentUser {
  id: string;
  name: string;
  initials: string;
  role: "Manager" | "ISE";
}
