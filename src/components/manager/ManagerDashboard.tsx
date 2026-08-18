import { cases } from "@/mocks/cases";
import { iseRoster } from "@/mocks/iseTeam";
import { leadTimeByStage, leadTimeTargetDays } from "@/mocks/leadTime";
import { quoteVolumeLast8Weeks } from "@/mocks/quoteVolume";
import { getIseWorkload, getOpenQuotesSummary } from "@/lib/selectors";
import { CasesExplorer } from "./CasesExplorer";
import { IseWorkloadPanel } from "./IseWorkloadPanel";
import { LeadTimeByStageChart } from "./LeadTimeByStageChart";
import { OpenQuotesDonut } from "./OpenQuotesDonut";
import { QuoteVolumeTrendChart } from "./QuoteVolumeTrendChart";

export function ManagerDashboard() {
  const summary = getOpenQuotesSummary(cases);
  const workload = getIseWorkload(iseRoster, cases);
  const currentLeadTimeDays = leadTimeByStage.reduce((sum, stage) => sum + stage.days, 0);

  return (
    <div className="mx-auto max-w-7xl space-y-4 p-6">
      <div>
        <h1 className="text-lg font-semibold text-primary">
          Quote operations — <span className="font-normal text-secondary">Manager view</span>
        </h1>
        <p className="text-sm text-muted">
          Assignment status, ISE workload, trends and every open HVAC quote case.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <OpenQuotesDonut summary={summary} />
        <IseWorkloadPanel workload={workload} />
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <QuoteVolumeTrendChart data={quoteVolumeLast8Weeks} />
        <LeadTimeByStageChart
          stages={leadTimeByStage}
          targetDays={leadTimeTargetDays}
          currentDays={currentLeadTimeDays}
        />
      </div>

      <CasesExplorer cases={cases} roster={iseRoster} />
    </div>
  );
}
