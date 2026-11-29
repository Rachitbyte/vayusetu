import type { TranslationDictionary } from "../../i18n/types";
import { CPCB_AQI_BANDS } from "../../lib/format/airFormat";
import type { IndianAqiCategory } from "../../types/air";

interface AqiScaleBarProps {
  t: TranslationDictionary;
  activeCategory?: IndianAqiCategory;
}

export function AqiScaleBar({ t, activeCategory }: AqiScaleBarProps) {
  return (
    <div className="space-y-2" aria-label={t.today.aqiScaleTitle}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-[11px] font-semibold uppercase tracking-wide text-[var(--vs-text-muted)]">
          {t.today.aqiScaleTitle}
        </p>
        {activeCategory && (
          <span className="text-[11px] font-medium text-[var(--vs-text-secondary)]">
            {t.today.aqiScaleCurrentMarker}:{" "}
            <strong className="text-[var(--vs-text)]">
              {t.today.aqiCategories[activeCategory]}
            </strong>
          </span>
        )}
      </div>

      <ol className="grid grid-cols-2 gap-1.5 sm:grid-cols-3 lg:grid-cols-6">
        {CPCB_AQI_BANDS.map((band) => {
          const isActive = activeCategory === band.category;
          return (
            <li
              key={band.category}
              aria-current={isActive ? "true" : undefined}
              className={`rounded-lg border p-2 transition-colors ${
                isActive
                  ? "border-[var(--vs-primary)] bg-[var(--vs-surface)] ring-2 ring-[var(--vs-primary)]/25"
                  : "border-[var(--vs-border)] bg-[var(--vs-surface)]/75"
              }`}
            >
              <span className={`block h-2 w-full rounded-full ${band.segmentClass}`} />
              <div className="mt-1.5 flex items-center justify-between gap-1">
                <span className="text-[11px] font-bold text-[var(--vs-text)]">{band.range}</span>
                {isActive && (
                  <span
                    className="h-2 w-2 shrink-0 rounded-full bg-[var(--vs-primary)]"
                    aria-hidden="true"
                  />
                )}
              </div>
              <p className="mt-0.5 text-[11px] leading-tight text-[var(--vs-text-secondary)] break-words">
                {t.today.aqiCategories[band.category]}
              </p>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
