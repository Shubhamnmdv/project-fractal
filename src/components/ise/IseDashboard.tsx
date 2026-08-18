"use client";

import { useMemo, useState } from "react";
import { CaseStatusBadge } from "@/components/ui/StatusBadge";
import { formatDueDate } from "@/lib/format";
import { countCasesByStatus } from "@/lib/selectors";
import type { CaseStatus, CurrentUser, QuoteCase } from "@/types/quotes";

const TILES: { status: CaseStatus; accentColor: string }[] = [
  { status: "Ready to review", accentColor: "var(--status-good)" },
  { status: "Needs clarification", accentColor: "var(--status-critical)" },
  { status: "In progress", accentColor: "var(--status-info)" },
  { status: "Awaiting customer", accentColor: "var(--status-neutral)" },
];

export function IseDashboard({ user, myCases }: { user: CurrentUser; myCases: QuoteCase[] }) {
  const [activeStatus, setActiveStatus] = useState<CaseStatus | null>(null);
  const counts = useMemo(() => countCasesByStatus(myCases), [myCases]);

  const visibleCases = activeStatus ? myCases.filter((c) => c.status === activeStatus) : myCases;

  function toggleStatus(status: CaseStatus) {
    setActiveStatus((current) => (current === status ? null : status));
  }

  return (
    <div className="mx-auto max-w-6xl space-y-4 p-6">
      <div>
        <h1 className="text-lg font-semibold text-primary">
          My briefing — <span className="font-normal text-secondary">{user.name}</span>
        </h1>
        <p className="text-sm text-muted">Tap a tile to filter your cases by state. Tap again to clear.</p>
      </div>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        {TILES.map((tile) => {
          const isActive = activeStatus === tile.status;
          return (
            <button
              key={tile.status}
              type="button"
              onClick={() => toggleStatus(tile.status)}
              style={{ borderLeftColor: tile.accentColor }}
              className={`rounded-lg border border-hairline border-l-4 bg-card p-4 text-left transition-colors ${
                isActive ? "bg-card-hover ring-1 ring-inset ring-hairline" : "hover:bg-card-hover"
              }`}
            >
              <span className="block text-2xl font-semibold text-primary">{counts[tile.status]}</span>
              <span className="text-xs text-muted">{tile.status}</span>
            </button>
          );
        })}
      </div>

      <section className="rounded-lg border border-hairline bg-card p-5">
        <header className="mb-4 flex items-center justify-between">
          <h2 className="text-sm font-semibold text-primary">My cases</h2>
          {activeStatus ? (
            <button
              type="button"
              onClick={() => setActiveStatus(null)}
              className="text-xs font-medium text-series-blue hover:underline"
            >
              Clear filter
            </button>
          ) : null}
        </header>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px] text-left text-sm">
            <thead>
              <tr className="border-b border-hairline text-xs text-muted">
                <th className="py-2 pr-4 font-medium">Case ID</th>
                <th className="py-2 pr-4 font-medium">Opportunity</th>
                <th className="py-2 pr-4 font-medium">Customer</th>
                <th className="py-2 pr-4 font-medium">Sites</th>
                <th className="py-2 pr-4 font-medium">Request</th>
                <th className="py-2 pr-4 font-medium">Status</th>
                <th className="py-2 pr-0 font-medium">Due</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-hairline">
              {visibleCases.map((c) => (
                <tr key={c.id} className="hover:bg-card-hover">
                  <td className="py-2.5 pr-4 font-medium text-series-blue">{c.id}</td>
                  <td className="py-2.5 pr-4 text-secondary">{c.opportunityId}</td>
                  <td className="py-2.5 pr-4 text-primary">{c.customer}</td>
                  <td className="py-2.5 pr-4 text-secondary tabular-nums">{c.sites}</td>
                  <td className="py-2.5 pr-4 text-secondary">{c.request}</td>
                  <td className="py-2.5 pr-4">
                    <CaseStatusBadge status={c.status} />
                  </td>
                  <td className="py-2.5 pr-0 text-secondary tabular-nums">{formatDueDate(c.dueDate)}</td>
                </tr>
              ))}
              {visibleCases.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-8 text-center text-sm text-muted">
                    No cases in this state.
                  </td>
                </tr>
              ) : null}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
