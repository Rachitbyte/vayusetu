import type { TranslationDictionary } from "../../i18n/types";
import {
  classifySubIndexCategory,
  CPCB_CORE_POLLUTANTS,
  formatPollutantCode,
  getAqiCategoryBadgeClass,
  type CoreCpcbPollutantCode,
} from "../../lib/format/airFormat";
import type { AirQualitySnapshot, PollutantReading } from "../../types/air";
import { Card } from "../common/Card";

interface PollutantBreakdownProps {
  t: TranslationDictionary;
  snapshot: AirQualitySnapshot;
}

function isCorePollutant(code: string): code is CoreCpcbPollutantCode {
  return (CPCB_CORE_POLLUTANTS as readonly string[]).includes(code);
}

export function PollutantBreakdown({ t, snapshot }: PollutantBreakdownProps) {
  const readingByCode = new Map<string, PollutantReading>();
  for (const reading of snapshot.pollutants) {
    readingByCode.set(reading.pollutant, reading);
  }

  return (
    <Card ariaLabelledBy="pollutant-breakdown-heading">
      <div className="space-y-1">
        <h3
          id="pollutant-breakdown-heading"
          className="text-base font-semibold text-[var(--vs-text)]"
        >
          {t.today.pollutantBreakdownTitle}
        </h3>
        <p className="text-xs leading-relaxed text-[var(--vs-text-secondary)]">
          {t.today.pollutantBreakdownSubtitle}
        </p>
      </div>

      <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
        {CPCB_CORE_POLLUTANTS.map((code) => {
          if (!isCorePollutant(code)) return null;
          const info = t.today.pollutantInfo[code];
          const reading = readingByCode.get(code);
          const isDominant = snapshot.dominantPollutant === code && reading !== undefined;
          const readingBand =
            reading && reading.valueKind === "cpcb_sub_index"
              ? classifySubIndexCategory(reading.value)
              : undefined;

          return (
            <li
              key={code}
              className={`flex flex-col justify-between rounded-xl border p-3.5 ${
                isDominant
                  ? "border-[var(--vs-primary)] bg-[var(--vs-primary-soft)]/35"
                  : reading
                    ? "border-[var(--vs-border)] bg-[var(--vs-surface-subtle)]/70"
                    : "border-dashed border-[var(--vs-border)] bg-[var(--vs-surface-subtle)]/35"
              }`}
            >
              <div>
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="text-sm font-bold text-[var(--vs-text)]">
                        {formatPollutantCode(code)}
                      </span>
                      {isDominant && (
                        <span className="rounded-full border border-[var(--vs-primary)]/40 bg-[var(--vs-primary-soft)] px-2 py-0.5 text-[10px] font-semibold text-[var(--vs-primary)]">
                          {t.today.pollutantDominantBadge}
                        </span>
                      )}
                    </div>
                    <p className="text-xs font-medium text-[var(--vs-text-secondary)]">
                      {info.name}
                    </p>
                  </div>

                  {reading ? (
                    <div className="text-right">
                      <p className="text-xl font-bold leading-none text-[var(--vs-text)]">
                        {reading.value}
                      </p>
                      <p className="mt-1 text-[10px] font-medium text-[var(--vs-text-muted)]">
                        {reading.valueKind === "cpcb_sub_index"
                          ? t.today.pollutantSubIndexUnit
                          : reading.unit}
                      </p>
                    </div>
                  ) : (
                    <span className="rounded-md border border-[var(--vs-neutral-border)] bg-[var(--vs-neutral-bg)] px-2 py-0.5 text-[11px] font-medium text-[var(--vs-neutral-text)]">
                      {t.today.pollutantUnavailable}
                    </span>
                  )}
                </div>

                {reading && (
                  <div className="mt-2.5 flex flex-wrap items-center gap-2">
                    {readingBand && (
                      <span
                        className={`inline-flex items-center rounded-full border px-2 py-0.5 text-[11px] font-semibold ${getAqiCategoryBadgeClass(
                          readingBand
                        )}`}
                      >
                        {t.today.aqiCategories[readingBand]}
                      </span>
                    )}
                    {reading.minValue !== undefined && reading.maxValue !== undefined && (
                      <span className="text-[11px] text-[var(--vs-text-muted)]">
                        {t.today.pollutantRangeLabel}: {reading.minValue}–{reading.maxValue}
                      </span>
                    )}
                  </div>
                )}
              </div>

              <p className="mt-2.5 text-xs leading-relaxed text-[var(--vs-text-secondary)]">
                {reading ? info.shortDesc : `${info.shortDesc} ${t.today.pollutantUnavailableNote}`}
              </p>
            </li>
          );
        })}
      </ul>
    </Card>
  );
}
