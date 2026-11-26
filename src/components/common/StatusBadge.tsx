import { AlertTriangleIcon, CheckCircleIcon, InfoCircleIcon } from "./Icons";

export type StatusTone = "neutral" | "caution" | "danger" | "ok" | "info";

interface StatusBadgeProps {
  tone: StatusTone;
  label: string;
  className?: string;
}

const toneStyles: Record<StatusTone, string> = {
  neutral:
    "bg-[var(--vs-neutral-bg)] text-[var(--vs-neutral-text)] border-[var(--vs-neutral-border)]",
  caution: "bg-[var(--vs-amber-bg)] text-[var(--vs-amber-text)] border-[var(--vs-amber-border)]",
  danger: "bg-[var(--vs-red-bg)] text-[var(--vs-red-text)] border-[var(--vs-red-border)]",
  ok: "bg-[var(--vs-primary-soft)] text-[var(--vs-primary)] border-[var(--vs-primary-soft-border)]",
  info: "bg-[var(--vs-primary-soft)] text-[var(--vs-primary)] border-[var(--vs-primary-soft-border)]",
};

function renderToneIcon(tone: StatusTone) {
  switch (tone) {
    case "caution":
    case "danger":
      return <AlertTriangleIcon className="h-3.5 w-3.5 shrink-0" />;
    case "ok":
      return <CheckCircleIcon className="h-3.5 w-3.5 shrink-0" />;
    case "neutral":
    case "info":
      return <InfoCircleIcon className="h-3.5 w-3.5 shrink-0" />;
  }
}

export function StatusBadge({ tone, label, className = "" }: StatusBadgeProps) {
  return (
    <span
      className={`inline-flex max-w-full items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium leading-tight ${toneStyles[tone]} ${className}`}
    >
      {renderToneIcon(tone)}
      <span className="wrap-break-word">{label}</span>
    </span>
  );
}
