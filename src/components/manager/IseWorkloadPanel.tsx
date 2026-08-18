import { Card } from "@/components/ui/Card";
import { AvailabilityBadge } from "@/components/ui/StatusBadge";
import type { IseWorkload } from "@/lib/selectors";

export function IseWorkloadPanel({ workload }: { workload: IseWorkload[] }) {
  return (
    <Card title="ISE team — who is on what">
      <ul className="divide-y divide-hairline">
        {workload.map((member) => (
          <li key={member.id} className="flex items-center justify-between gap-3 py-3 first:pt-0 last:pb-0">
            <span className="text-sm font-medium text-primary">{member.name}</span>
            <div className="flex items-center gap-3">
              <AvailabilityBadge availability={member.availability} />
              {member.mostRecentCaseId ? (
                <span className="text-xs font-medium text-series-blue">{member.mostRecentCaseId}</span>
              ) : null}
              <span className="w-14 text-right text-xs text-muted">
                {member.openCaseCount} {member.openCaseCount === 1 ? "case" : "cases"}
              </span>
            </div>
          </li>
        ))}
      </ul>
    </Card>
  );
}
