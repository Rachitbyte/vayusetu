import type { ReactNode } from "react";

interface CardProps {
  children: ReactNode;
  className?: string;
  subtle?: boolean;
  as?: "section" | "article" | "div";
  ariaLabelledBy?: string;
}

export function Card({
  children,
  className = "",
  subtle = false,
  as: Component = "section",
  ariaLabelledBy,
}: CardProps) {
  const bg = subtle
    ? "bg-[var(--vs-surface-subtle)] border-[var(--vs-border)]"
    : "bg-[var(--vs-surface)] border-[var(--vs-border)] shadow-xs";

  return (
    <Component
      aria-labelledby={ariaLabelledBy}
      className={`rounded-xl border p-4 sm:p-6 ${bg} ${className}`}
    >
      {children}
    </Component>
  );
}
