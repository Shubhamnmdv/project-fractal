import type { CaseStatus, IseAvailability } from "@/types/quotes";

type StatusTone = "good" | "critical" | "info" | "neutral" | "warning";

const CASE_STATUS_TONE: Record<CaseStatus, StatusTone> = {
  "Ready to review": "good",
  "Needs clarification": "critical",
  "In progress": "info",
  "Awaiting customer": "neutral",
};

const AVAILABILITY_TONE: Record<IseAvailability, StatusTone> = {
  Active: "good",
  Pending: "warning",
};

const TONE_CLASSES: Record<StatusTone, string> = {
  good: "bg-status-good-bg text-status-good",
  critical: "bg-status-critical-bg text-status-critical",
  info: "bg-status-info-bg text-status-info",
  neutral: "bg-status-neutral-bg text-status-neutral",
  warning: "bg-status-warning-bg text-status-warning",
};

const DOT_CLASSES: Record<StatusTone, string> = {
  good: "bg-status-good",
  critical: "bg-status-critical",
  info: "bg-status-info",
  neutral: "bg-status-neutral",
  warning: "bg-status-warning",
};

function Badge({ label, tone }: { label: string; tone: StatusTone }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium whitespace-nowrap ${TONE_CLASSES[tone]}`}
    >
      <span className={`size-1.5 rounded-full ${DOT_CLASSES[tone]}`} aria-hidden />
      {label}
    </span>
  );
}

export function CaseStatusBadge({ status }: { status: CaseStatus }) {
  return <Badge label={status} tone={CASE_STATUS_TONE[status]} />;
}

export function AvailabilityBadge({ availability }: { availability: IseAvailability }) {
  return <Badge label={availability} tone={AVAILABILITY_TONE[availability]} />;
}
