"use client";

import { useMemo, useState } from "react";
import { CaseStatusBadge } from "@/components/ui/StatusBadge";
import { PriorityBadge } from "@/components/ui/PriorityBadge";
import { formatCurrency, formatDueDate } from "@/lib/format";
import type { IseRosterEntry } from "@/mocks/iseTeam";
import type { CaseStatus, Priority, QuoteCase } from "@/types/quotes";

const STATUS_OPTIONS: CaseStatus[] = [
  "Ready to review",
  "Needs clarification",
  "In progress",
  "Awaiting customer",
];

const PRIORITY_OPTIONS: Priority[] = ["High", "Medium", "Low"];

const ALL = "all";

interface Filters {
  iseId: string;
  customer: string;
  status: string;
  priority: string;
  dueBefore: string;
}

const INITIAL_FILTERS: Filters = {
  iseId: ALL,
  customer: ALL,
  status: ALL,
  priority: ALL,
  dueBefore: "",
};

export function CasesExplorer({ cases, roster }: { cases: QuoteCase[]; roster: IseRosterEntry[] }) {
  const [filters, setFilters] = useState<Filters>(INITIAL_FILTERS);

  const customers = useMemo(
    () => Array.from(new Set(cases.map((c) => c.customer))).sort(),
    [cases],
  );

  const filtered = useMemo(() => {
    return cases.filter((c) => {
      if (filters.iseId !== ALL && c.iseId !== filters.iseId) return false;
      if (filters.customer !== ALL && c.customer !== filters.customer) return false;
      if (filters.status !== ALL && c.status !== filters.status) return false;
      if (filters.priority !== ALL && c.priority !== filters.priority) return false;
      if (filters.dueBefore && c.dueDate > filters.dueBefore) return false;
      return true;
    });
  }, [cases, filters]);

  const hasActiveFilters = Object.entries(filters).some(([key, value]) =>
    key === "dueBefore" ? value !== "" : value !== ALL,
  );

  function updateFilter<K extends keyof Filters>(key: K, value: Filters[K]) {
    setFilters((prev) => ({ ...prev, [key]: value }));
  }

  return (
    <section className="rounded-lg border border-hairline bg-card p-5">
      <header className="mb-4 flex items-center justify-between">
        <h2 className="text-sm font-semibold text-primary">All cases</h2>
        {hasActiveFilters ? (
          <button
            type="button"
            onClick={() => setFilters(INITIAL_FILTERS)}
            className="text-xs font-medium text-series-blue hover:underline"
          >
            Clear filters
          </button>
        ) : null}
      </header>

      <div className="mb-4 flex flex-wrap gap-2">
        <Select
          value={filters.iseId}
          onChange={(v) => updateFilter("iseId", v)}
          label="ISE"
          options={[{ value: ALL, label: "ISE — all" }, ...roster.map((r) => ({ value: r.id, label: r.name }))]}
        />
        <Select
          value={filters.customer}
          onChange={(v) => updateFilter("customer", v)}
          label="Customer"
          options={[{ value: ALL, label: "Customer — all" }, ...customers.map((c) => ({ value: c, label: c }))]}
        />
        <Select
          value={filters.status}
          onChange={(v) => updateFilter("status", v)}
          label="Status"
          options={[{ value: ALL, label: "Status — all" }, ...STATUS_OPTIONS.map((s) => ({ value: s, label: s }))]}
        />
        <Select
          value={filters.priority}
          onChange={(v) => updateFilter("priority", v)}
          label="Priority"
          options={[{ value: ALL, label: "Priority — all" }, ...PRIORITY_OPTIONS.map((p) => ({ value: p, label: p }))]}
        />
        <input
          type="date"
          value={filters.dueBefore}
          onChange={(e) => updateFilter("dueBefore", e.target.value)}
          className="rounded-md border border-hairline bg-card px-3 py-1.5 text-sm text-secondary"
          aria-label="Due before"
        />
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[900px] text-left text-sm">
          <thead>
            <tr className="border-b border-hairline text-xs text-muted">
              <th className="py-2 pr-4 font-medium">Case ID</th>
              <th className="py-2 pr-4 font-medium">Customer</th>
              <th className="py-2 pr-4 font-medium">Region</th>
              <th className="py-2 pr-4 font-medium">Request</th>
              <th className="py-2 pr-4 font-medium">ISE</th>
              <th className="py-2 pr-4 font-medium">Status</th>
              <th className="py-2 pr-4 font-medium">Priority</th>
              <th className="py-2 pr-4 font-medium">Due</th>
              <th className="py-2 pr-0 text-right font-medium">Est. value</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-hairline">
            {filtered.map((c) => (
              <tr key={c.id} className="hover:bg-card-hover">
                <td className="py-2.5 pr-4 font-medium text-series-blue">{c.id}</td>
                <td className="py-2.5 pr-4 text-primary">{c.customer}</td>
                <td className="py-2.5 pr-4 text-secondary">{c.region}</td>
                <td className="py-2.5 pr-4 text-secondary">{c.request}</td>
                <td className="py-2.5 pr-4 text-secondary">{c.iseName}</td>
                <td className="py-2.5 pr-4">
                  <CaseStatusBadge status={c.status} />
                </td>
                <td className="py-2.5 pr-4">
                  <PriorityBadge priority={c.priority} />
                </td>
                <td className="py-2.5 pr-4 text-secondary tabular-nums">{formatDueDate(c.dueDate)}</td>
                <td className="py-2.5 pr-0 text-right text-primary tabular-nums">{formatCurrency(c.estValue)}</td>
              </tr>
            ))}
            {filtered.length === 0 ? (
              <tr>
                <td colSpan={9} className="py-8 text-center text-sm text-muted">
                  No cases match the selected filters.
                </td>
              </tr>
            ) : null}
          </tbody>
        </table>
      </div>
    </section>
  );
}

function Select({
  value,
  onChange,
  label,
  options,
}: {
  value: string;
  onChange: (value: string) => void;
  label: string;
  options: { value: string; label: string }[];
}) {
  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      aria-label={label}
      className="rounded-md border border-hairline bg-card px-3 py-1.5 text-sm text-secondary"
    >
      {options.map((option) => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
  );
}
