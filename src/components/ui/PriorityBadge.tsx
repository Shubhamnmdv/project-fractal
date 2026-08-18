import type { Priority } from "@/types/quotes";

const PRIORITY_CLASSES: Record<Priority, string> = {
  High: "text-status-critical",
  Medium: "text-status-warning",
  Low: "text-secondary",
};

export function PriorityBadge({ priority }: { priority: Priority }) {
  return <span className={`text-xs font-medium ${PRIORITY_CLASSES[priority]}`}>{priority}</span>;
}
