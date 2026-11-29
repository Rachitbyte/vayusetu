import type { TranslationDictionary } from "../../i18n/types";
import { getPreferredScrollBehavior } from "../../lib/a11y/motion";
import type { HealthState } from "../common/AboutDataDialog";
import { InfoCircleIcon } from "../common/Icons";

interface SiteFooterProps {
  t: TranslationDictionary;
  health: HealthState;
  onOpenAbout: () => void;
}

export function SiteFooter({ t, health, onOpenAbout }: SiteFooterProps) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: getPreferredScrollBehavior() });
  };

  return (
    <footer className="border-t border-[var(--vs-border)] bg-[var(--vs-surface)] pb-20 md:pb-0">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-5 text-xs text-[var(--vs-text-muted)] sm:px-6 md:flex-row md:items-center md:justify-between">
        <div className="space-y-1">
          <p className="font-medium text-[var(--vs-text-secondary)]">{t.footer.promise}</p>
          <p>{t.footer.phaseLabel}</p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <span
            aria-live="polite"
            className="inline-flex items-center gap-1.5 rounded-full border border-[var(--vs-border)] bg-[var(--vs-surface-subtle)] px-2.5 py-1 text-xs text-[var(--vs-text-secondary)]"
          >
            <span
              aria-hidden="true"
              className={`h-2 w-2 rounded-full ${
                health.status === "ready"
                  ? "bg-emerald-600 dark:bg-emerald-400"
                  : health.status === "error"
                    ? "bg-red-600 dark:bg-red-400"
                    : "bg-amber-500"
              }`}
            />
            <span>
              {t.footer.serviceLabel}: {health.status === "loading" && t.footer.serviceChecking}
              {health.status === "ready" && `${t.footer.serviceOk} (v${health.data.version})`}
              {health.status === "error" && t.footer.serviceDown}
            </span>
          </span>

          <button
            type="button"
            onClick={onOpenAbout}
            className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-lg px-2 text-xs font-medium text-[var(--vs-primary)] hover:underline md:min-h-[36px]"
          >
            <InfoCircleIcon className="h-3.5 w-3.5 shrink-0" />
            <span>{t.controls.aboutData}</span>
          </button>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex min-h-[44px] cursor-pointer items-center rounded-lg px-2 text-xs font-medium text-[var(--vs-text-secondary)] hover:text-[var(--vs-text)] hover:underline md:min-h-[36px]"
          >
            {t.a11y.backToTop}
          </button>
        </div>
      </div>
    </footer>
  );
}
