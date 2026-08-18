"use client";

import {
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Card } from "@/components/ui/Card";
import type { QuoteVolumePoint } from "@/types/quotes";

const AXIS_TICK = { fill: "var(--text-muted)", fontSize: 12 };

export function QuoteVolumeTrendChart({ data }: { data: QuoteVolumePoint[] }) {
  return (
    <Card title="Incoming quote volume — last 8 weeks">
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 8, right: 12, left: -12, bottom: 0 }}>
            <CartesianGrid vertical={false} stroke="var(--grid-hairline)" />
            <XAxis dataKey="week" tick={AXIS_TICK} axisLine={{ stroke: "var(--axis-line)" }} tickLine={false} />
            <YAxis tick={AXIS_TICK} axisLine={false} tickLine={false} allowDecimals={false} />
            <Tooltip
              contentStyle={{
                background: "var(--surface-card)",
                border: "1px solid var(--border-hairline)",
                borderRadius: 8,
                fontSize: 12,
              }}
            />
            <Legend wrapperStyle={{ fontSize: 12, color: "var(--text-secondary)" }} iconType="plainline" />
            <Line
              type="monotone"
              dataKey="received"
              name="Received"
              stroke="var(--series-blue)"
              strokeWidth={2}
              dot={{ r: 3, fill: "var(--series-blue)", strokeWidth: 0 }}
              activeDot={{ r: 5, stroke: "var(--surface-card)", strokeWidth: 2 }}
            />
            <Line
              type="monotone"
              dataKey="quoted"
              name="Quoted"
              stroke="var(--series-blue)"
              strokeWidth={2}
              strokeDasharray="5 4"
              dot={{ r: 3, fill: "var(--series-blue)", strokeWidth: 0 }}
              activeDot={{ r: 5, stroke: "var(--surface-card)", strokeWidth: 2 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
      <p className="mt-2 text-xs text-muted">
        Received vs quoted per week. Gap between the two lines = growing backlog.
      </p>
    </Card>
  );
}
