"use client";

import { Bar, BarChart, Cell, LabelList, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Card } from "@/components/ui/Card";
import type { LeadTimeStage } from "@/types/quotes";

const AXIS_TICK = { fill: "var(--text-muted)", fontSize: 12 };

export function LeadTimeByStageChart({
  stages,
  targetDays,
  currentDays,
}: {
  stages: LeadTimeStage[];
  targetDays: number;
  currentDays: number;
}) {
  const overTarget = currentDays > targetDays;

  return (
    <Card title="Avg case lead time by stage (days)">
      <div className="h-52">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={stages}
            layout="vertical"
            margin={{ top: 4, right: 32, left: 4, bottom: 0 }}
            barCategoryGap={18}
          >
            <XAxis type="number" hide />
            <YAxis
              type="category"
              dataKey="stage"
              width={140}
              tick={AXIS_TICK}
              axisLine={false}
              tickLine={false}
            />
            <Tooltip
              cursor={{ fill: "var(--surface-hover)" }}
              formatter={(value) => [`${Number(value).toFixed(1)}d`, "Avg duration"]}
              contentStyle={{
                background: "var(--surface-card)",
                border: "1px solid var(--border-hairline)",
                borderRadius: 8,
                fontSize: 12,
              }}
            />
            <Bar dataKey="days" radius={[0, 4, 4, 0]} maxBarSize={24} background={{ fill: "var(--surface-hover)" }}>
              {stages.map((stage) => (
                <Cell
                  key={stage.stage}
                  fill={stage.isBottleneck ? "var(--status-critical)" : "var(--series-blue)"}
                />
              ))}
              <LabelList
                dataKey="days"
                position="right"
                formatter={(value: unknown) => `${Number(value).toFixed(1)}d`}
                style={{ fill: "var(--text-primary)", fontSize: 12, fontWeight: 500 }}
              />
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
      <p className="mt-2 text-xs text-muted">
        Intake → quote sent. Target end-to-end: {targetDays.toFixed(1)} days · current:{" "}
        <span className={overTarget ? "font-medium text-status-critical" : "font-medium text-status-good"}>
          {currentDays.toFixed(1)} days
        </span>
      </p>
    </Card>
  );
}
