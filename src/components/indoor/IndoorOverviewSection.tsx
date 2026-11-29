import type { Language, TranslationDictionary } from "../../i18n/types";
import {
  formatDistanceKm,
  formatObservedTimestamp,
  formatPollutantCode,
  getAqiCategoryBadgeClass,
} from "../../lib/format/airFormat";
import type { IndoorCoachPlan } from "../../types/indoor";
import { Button } from "../common/Button";
import { Card } from "../common/Card";
import { AlertTriangleIcon, HomeAirIcon, InfoCircleIcon } from "../common/Icons";
import { StatusBadge } from "../common/StatusBadge";

interface IndoorOverviewSectionProps {
  t: TranslationDictionary;
  language: Language;
  plan: IndoorCoachPlan;
  onNavigateToday?: () => void;
}

export function IndoorOverviewSection({
  t,
  language,
  plan,
  onNavigateToday,
}: IndoorOverviewSectionProps) {
  const { coach } = t.indoor;
  const ctxCopy = coach.contextStates[plan.outdoorContextState];
  const { outdoorSummary } = plan;

  return (
    <Card ariaLabelledBy="indoor-heading" className="space-y-5">
      <div>
        <div className="flex flex-wrap items-center gap-2">
          <StatusBadge tone="info" label={t.nav.indoor.label} />
          <StatusBadge tone={plan.contextTone} label={ctxCopy.badge} />
        </div>
        <h1
          id="indoor-heading"
          className="mt-2.5 text-xl font-semibold tracking-tight text-[var(--vs-text)] sm:text-2xl"
        >
          {t.indoor.title}
        </h1>
        <p className="mt-1.5 max-w-3xl text-sm text-[var(--vs-text-secondary)]">
          {t.indoor.subtitle}
        </p>
      </div>

      {/* Explicit outdoor vs indoor measurement boundary */}
      <div className="flex items-start gap-2.5 rounded-xl border border-[var(--vs-amber-border)] bg-[var(--vs-amber-bg)] p-3.5 text-sm text-[var(--vs-amber-text)]">
        <AlertTriangleIcon className="mt-0.5 h-4 w-4 shrink-0" />
        <p>{t.indoor.disclaimer}</p>
      </div>

      <div className="grid gap-4 lg:grid-cols-12">
        {/* Difference between outdoor AQI and indoor air */}
        <section
          aria-labelledby="indoor-vs-outdoor-heading"
          className="rounded-xl border border-[var(--vs-border)] bg-[var(--vs-surface-subtle)]/70 p-4 lg:col-span-7"
        >
          <div className="flex items-start gap-2.5">
            <HomeAirIcon className="mt-0.5 h-5 w-5 shrink-0 text-[var(--vs-primary)]" />
            <div className="space-y-2">
              <h2
                id="indoor-vs-outdoor-heading"
                className="text-sm font-semibold text-[var(--vs-text)] sm:text-base"
              >
                {coach.outdoorVsIndoorTitle}
              </h2>
              <ul className="space-y-2 text-xs leading-relaxed text-[var(--vs-text-secondary)] sm:text-sm">
                {coach.outdoorVsIndoorPoints.map((point) => (
                  <li key={point} className="flex items-start gap-2">
                    <InfoCircleIcon className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--vs-primary)]" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Contextual outdoor station status (or honest unavailable/stale disclosure) */}
        <section
          aria-labelledby="indoor-outdoor-context-heading"
          className="flex flex-col justify-between rounded-xl border border-[var(--vs-border)] bg-[var(--vs-surface-subtle)]/70 p-4 lg:col-span-5"
        >
          <div className="space-y-2.5">
            <h2
              id="indoor-outdoor-context-heading"
              className="text-xs font-semibold uppercase tracking-wide text-[var(--vs-text-muted)]"
            >
              {coach.outdoorContextLabel}
            </h2>
            <p className="text-sm font-semibold text-[var(--vs-text)]">{ctxCopy.headline}</p>
            <p className="text-xs leading-relaxed text-[var(--vs-text-secondary)]">
              {ctxCopy.detail}
            </p>

            {outdoorSummary && (
              <div className="space-y-2 rounded-lg border border-[var(--vs-border)] bg-[var(--vs-surface)] p-3 text-xs">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div className="min-w-0">
                    <p className="font-semibold text-[var(--vs-text)] break-words">
                      {outdoorSummary.stationName}
                    </p>
                    {(outdoorSummary.city || outdoorSummary.distanceKm !== undefined) && (
                      <p className="text-[11px] text-[var(--vs-text-secondary)]">
                        {[
                          outdoorSummary.city,
                          outdoorSummary.distanceKm !== undefined
                            ? formatDistanceKm(outdoorSummary.distanceKm, language)
                            : undefined,
                        ]
                          .filter(Boolean)
                          .join(" • ")}
                      </p>
                    )}
                  </div>
                  {outdoorSummary.officialAqi !== undefined &&
                  outdoorSummary.officialAqiCategory ? (
                    <div className="flex items-center gap-1.5">
                      <span className="text-base font-bold text-[var(--vs-text)]">
                        {outdoorSummary.officialAqi}
                      </span>
                      <span
                        className={`inline-flex items-center rounded-full border px-2 py-0.5 text-[11px] font-semibold ${getAqiCategoryBadgeClass(
                          outdoorSummary.officialAqiCategory
                        )}`}
                      >
                        {t.today.aqiCategories[outdoorSummary.officialAqiCategory]}
                      </span>
                    </div>
                  ) : (
                    <StatusBadge tone="neutral" label={t.today.confidenceLabels.limited_data} />
                  )}
                </div>

                <div className="flex flex-wrap gap-x-4 gap-y-1 text-[11px] text-[var(--vs-text-muted)]">
                  <span>
                    {t.today.freshnessLabel}: {t.today.freshnessLabels[outdoorSummary.freshness]}
                  </span>
                  <span>
                    {t.today.observedLabel}:{" "}
                    {formatObservedTimestamp(outdoorSummary.observedAt, language)}
                  </span>
                  {outdoorSummary.dominantPollutant && (
                    <span>
                      {t.today.dominantPollutantLabel}:{" "}
                      {formatPollutantCode(outdoorSummary.dominantPollutant)}
                    </span>
                  )}
                </div>
              </div>
            )}
          </div>

          {onNavigateToday && (
            <div className="mt-3 pt-1">
              <Button variant="outline" size="sm" onClick={onNavigateToday}>
                {coach.selectLocationCta}
              </Button>
            </div>
          )}
        </section>
      </div>
    </Card>
  );
}
