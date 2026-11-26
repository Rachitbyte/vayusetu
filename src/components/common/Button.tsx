import type { ButtonHTMLAttributes, ReactNode } from "react";

type ButtonVariant = "primary" | "secondary" | "outline" | "ghost";
type ButtonSize = "md" | "sm";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  icon?: ReactNode;
}

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "bg-[var(--vs-primary)] text-[var(--vs-on-primary)] hover:bg-[var(--vs-primary-hover)] border border-transparent shadow-xs",
  secondary:
    "bg-[var(--vs-primary-soft)] text-[var(--vs-primary)] border border-[var(--vs-primary-soft-border)] hover:opacity-90",
  outline:
    "bg-[var(--vs-surface)] text-[var(--vs-text)] border border-[var(--vs-border-strong)] hover:bg-[var(--vs-surface-subtle)]",
  ghost:
    "bg-transparent text-[var(--vs-text-secondary)] border border-transparent hover:bg-[var(--vs-surface-subtle)] hover:text-[var(--vs-text)]",
};

const sizeClasses: Record<ButtonSize, string> = {
  md: "min-h-[44px] px-4 py-2 text-sm",
  sm: "min-h-[44px] sm:min-h-[38px] px-3 py-1.5 text-xs sm:text-sm",
};

export function Button({
  variant = "primary",
  size = "md",
  icon,
  className = "",
  type = "button",
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={`inline-flex cursor-pointer items-center justify-center gap-2 rounded-lg font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-60 ${variantClasses[variant]} ${sizeClasses[size]} ${className}`}
      {...props}
    >
      {icon}
      <span>{children}</span>
    </button>
  );
}
