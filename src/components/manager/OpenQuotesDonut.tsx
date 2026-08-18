"use client";

import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";
import { Card } from "@/components/ui/Card";
import { formatCurrencyCompact } from "@/lib/format";
import type { OpenQuotesSummary } from "@/types/quotes";

const COLORS = {
  assigned: "var(--series-blue)",
  unassigned: "var(--status-critical)",
};

export function OpenQuotesDonut({ summary }: { summary: OpenQuotesSummary }) {
  const data = [
    { key: "assigned", name: "Assigned", value: summary.assigned },
    { key: "unassigned", name: "Unassigned", value: summary.unassigned },
  ];

  return (
    <Card title="Incoming quotes — assigned vs unassigned">
      <div className="flex items-center gap-6">
        <div className="relative h-40 w-40 shrink-0">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                dataKey="value"
                nameKey="name"
                innerRadius={52}
                outerRadius={72}
                paddingAngle={3}
                stroke="var(--surface-card)"
                strokeWidth={2}
              >
                {data.map((entry) => (
                  <Cell key={entry.key} fill={COLORS[entry.key as keyof typeof COLORS]} />
                ))}
              </Pie>
              <Tooltip
                formatter={(value, name) => [`${value} quotes`, name]}
                contentStyle={{
                  background: "var(--surface-card)",
                  border: "1px solid var(--border-hairline)",
                  borderRadius: 8,
                  fontSize: 12,
                }}
              />
            </PieChart>
          </ResponsiveContainer>
          <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-2xl font-semibold text-primary">{summary.totalOpen}</span>
            <span className="text-xs text-muted">open quotes</span>
          </div>
        </div>

        <dl className="flex-1 space-y-2.5 text-sm">
          <div className="flex items-center justify-between gap-3">
            <dt className="flex items-center gap-2 text-secondary">
              <span className="size-2 rounded-full" style={{ background: COLORS.assigned }} aria-hidden />
              Assigned
            </dt>
            <dd className="font-medium text-primary">{summary.assigned}</dd>
          </div>
          <div className="flex items-center justify-between gap-3">
            <dt className="flex items-center gap-2 text-secondary">
              <span className="size-2 rounded-full" style={{ background: COLORS.unassigned }} aria-hidden />
              Unassigned
            </dt>
            <dd className="font-medium text-primary">{summary.unassigned}</dd>
          </div>
          <div className="flex items-center justify-between gap-3 border-t border-hairline pt-2.5">
            <dt className="text-secondary">High priority</dt>
            <dd className="font-medium text-status-critical">{summary.highPriority}</dd>
          </div>
          <div className="flex items-center justify-between gap-3">
            <dt className="text-secondary">Total pipeline</dt>
            <dd className="font-medium text-primary">{formatCurrencyCompact(summary.totalPipeline)}</dd>
          </div>
        </dl>
      </div>
    </Card>
  );
}
