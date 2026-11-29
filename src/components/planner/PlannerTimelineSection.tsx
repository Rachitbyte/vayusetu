import type { TranslationDictionary } from "../../i18n/types";
import type { TimeOfDayRecommendation } from "../../types/planner";
import { InfoCircleIcon } from "../common/Icons";

interface PlannerTimelineSectionProps {
  t: TranslationDictionary;
  periods: TimeOfDayRecommendation[];
}

export function PlannerTimelineSection({ t, periods }: PlannerTimelineSectionProps) {
  return (
    <section aria-labelledby="planner-timeline-heading" className="space-y-3">
      <div>
        <h3 id="planner-timeline-heading" className="text-sm font-semibold text-[var(--vs-text)]">
          {t.today.planner.timelineTitle}
        </h3>
      </div>

      <div className="flex items-start gap-2 rounded-lg border border-[var(--vs-border)] bg-[var(--vs-surface-subtle)] px-3 py-2.5 text-[11px] leading-relaxed text-[var(--vs-text-secondary)]">
        <InfoCircleIcon className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--vs-primary)]" />
        <p>{t.today.planner.timelineHonestyNote}</p>
      </div>

      <ol className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
        {periods.map((item) => {
          const periodCopy = t.today.planner.periods[item.period];
          return (
            <li
              key={item.period}
              className="rounded-xl border border-[var(--vs-border)] bg-[var(--vs-surface-subtle)]/55 p-3"
            >
              <div className="flex items-baseline justify-between gap-2">
                <h4 className="text-xs font-bold uppercase tracking-wide text-[var(--vs-text)]">
                  {periodCopy.label}
                </h4>
                <span className="text-[11px] text-[var(--vs-text-muted)]">
                  {periodCopy.timeHint}
                </span>
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-[var(--vs-text-secondary)]">
                {periodCopy.byVariant[item.variant]}
              </p>
              {item.ozoneAfternoonNote && (
                <p className="mt-2 rounded-md border border-[var(--vs-amber-border)] bg-[var(--vs-amber-bg)] px-2 py-1 text-[11px] text-[var(--vs-amber-text)]">
                  {t.today.planner.timelineOzoneExtra}
                </p>
              )}
            </li>
          );
        })}
      </ol>
    </section>
  );
}
