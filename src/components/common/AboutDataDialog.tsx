import { useEffect, useRef } from "react";
import type { TranslationDictionary } from "../../i18n/types";
import type { HealthResponse } from "../../types/air";
import { CloseIcon, InfoCircleIcon } from "./Icons";
import { Skeleton } from "./Skeleton";

export type HealthState =
  { status: "loading" } | { status: "ready"; data: HealthResponse } | { status: "error" };

interface AboutDataDialogProps {
  open: boolean;
  onClose: () => void;
  t: TranslationDictionary;
  health: HealthState;
}

export function AboutDataDialog({ open, onClose, t, health }: AboutDataDialogProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;

    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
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
              <p className="text-[var(--vs-red-text)]">{t.aboutModal.healthError}</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
