import { useEffect, useRef } from "react";
import type { TranslationDictionary } from "../../i18n/types";
import type { HealthResponse } from "../../types/air";
import { Button } from "./Button";
import { CloseIcon, InfoCircleIcon } from "./Icons";
import { Skeleton } from "./Skeleton";

export type HealthState =
  { status: "loading" } | { status: "ready"; data: HealthResponse } | { status: "error" };

interface AboutDataDialogProps {
  open: boolean;
  onClose: () => void;
  t: TranslationDictionary;
  health: HealthState;
  onRetryHealth?: () => void;
}

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

export function AboutDataDialog({ open, onClose, t, health, onRetryHealth }: AboutDataDialogProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!open) return;

    previousFocusRef.current =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
        return;
      }

      if (event.key !== "Tab" || !dialogRef.current) return;
      const focusables = Array.from(
        dialogRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)
      ).filter((el) => el.offsetParent !== null || el === document.activeElement);

      if (focusables.length === 0) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = prevOverflow;
      previousFocusRef.current?.focus();
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
      role="presentation"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="about-data-title"
        className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-xl border border-[var(--vs-border-strong)] bg-[var(--vs-surface)] p-5 shadow-lg sm:p-6"
      >
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <InfoCircleIcon className="h-5 w-5 shrink-0 text-[var(--vs-primary)]" />
            <h2 id="about-data-title" className="text-lg font-semibold text-[var(--vs-text)]">
              {t.aboutModal.title}
            </h2>
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label={t.a11y.closeDialog}
            className="inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded-lg text-[var(--vs-text-secondary)] hover:bg-[var(--vs-surface-subtle)] hover:text-[var(--vs-text)]"
          >
            <CloseIcon className="h-5 w-5" />
          </button>
        </div>

        <p className="mt-3 text-sm text-[var(--vs-text-secondary)]">{t.aboutModal.intro}</p>

        <ul className="mt-4 space-y-2.5 text-sm text-[var(--vs-text-secondary)]">
          {t.aboutModal.points.map((point) => (
            <li key={point} className="flex items-start gap-2.5">
              <span
                aria-hidden="true"
                className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--vs-primary)]"
              />
              <span>{point}</span>
            </li>
          ))}
        </ul>

        <div className="mt-5 rounded-lg border border-[var(--vs-border)] bg-[var(--vs-surface-subtle)] p-3.5">
          <p className="text-xs font-semibold uppercase tracking-wide text-[var(--vs-text-muted)]">
            {t.aboutModal.healthHeading}
          </p>
          <div className="mt-2 text-sm text-[var(--vs-text)]" aria-live="polite">
            {health.status === "loading" && (
              <div className="space-y-2">
                <p className="text-xs text-[var(--vs-text-secondary)]">
                  {t.aboutModal.healthLoading}
                </p>
                <Skeleton className="h-3.5 w-48" />
              </div>
            )}
            {health.status === "ready" && (
              <p>
                {t.aboutModal.healthReady} · v{health.data.version} ({health.data.environment})
              </p>
            )}
            {health.status === "error" && (
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-[var(--vs-red-text)]">{t.aboutModal.healthError}</p>
                {onRetryHealth && (
                  <Button size="sm" variant="outline" onClick={onRetryHealth}>
                    {t.controls.retry}
                  </Button>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
