import type { IseRosterEntry } from "@/mocks/iseTeam";
import type { OpenQuotesSummary, QuoteCase } from "@/types/quotes";

export interface IseWorkload extends IseRosterEntry {
  openCaseCount: number;
  mostRecentCaseId: string | null;
}

export function getOpenQuotesSummary(cases: QuoteCase[]): OpenQuotesSummary {
  const assigned = cases.filter((c) => c.iseId !== "").length;
  const unassigned = cases.length - assigned;
  const highPriority = cases.filter((c) => c.priority === "High").length;
  const totalPipeline = cases.reduce((sum, c) => sum + c.estValue, 0);

  return {
    totalOpen: cases.length,
    assigned,
    unassigned,
    highPriority,
    totalPipeline,
  };
}

export function getIseWorkload(
  roster: IseRosterEntry[],
  cases: QuoteCase[],
): IseWorkload[] {
  return roster.map((member) => {
    const memberCases = cases.filter((c) => c.iseId === member.id);
    return {
      ...member,
      openCaseCount: memberCases.length,
      mostRecentCaseId: memberCases.length > 0 ? memberCases[memberCases.length - 1].id : null,
    };
  });
}

export function getCasesForIse(cases: QuoteCase[], iseId: string): QuoteCase[] {
  return cases.filter((c) => c.iseId === iseId);
}

export function countCasesByStatus(cases: QuoteCase[]) {
  return {
    "Ready to review": cases.filter((c) => c.status === "Ready to review").length,
    "Needs clarification": cases.filter((c) => c.status === "Needs clarification").length,
    "In progress": cases.filter((c) => c.status === "In progress").length,
    "Awaiting customer": cases.filter((c) => c.status === "Awaiting customer").length,
  };
}
