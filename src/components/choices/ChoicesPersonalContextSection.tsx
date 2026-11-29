import type { Language, TranslationDictionary } from "../../i18n/types";
import {
  formatDistanceKm,
  formatObservedTimestamp,
  formatPollutantCode,
  getAqiCategoryBadgeClass,
} from "../../lib/format/airFormat";
import type { BetterChoicesPlan } from "../../types/choices";
import { Button } from "../common/Button";
import { Card } from "../common/Card";
import { AlertTriangleIcon, InfoCircleIcon, LeafChoiceIcon } from "../common/Icons";
import { StatusBadge } from "../common/StatusBadge";

interface ChoicesPersonalContextSectionProps {
  t: TranslationDictionary;
  language: Language;
  plan: BetterChoicesPlan;
  onNavigateToday?: () => void;
}

export function ChoicesPersonalContextSection({
  t,
  language,
  plan,
  onNavigateToday,
}: ChoicesPersonalContextSectionProps) {
  const focusCopy = t.choices.focusByKey[plan.personalizedFocus];
  const plannerHeadline = t.today.planner.priorities[plan.plannerPriorityKey].headline;
  const { outdoorSummary } = plan;

  return (
    <Card ariaLabelledBy="choices-heading" className="space-y-5">
      <div>
        <div className="flex flex-wrap items-center gap-2">
          <StatusBadge tone="ok" label={t.nav.choices.label} />
          <StatusBadge tone={plan.contextTone} label={focusCopy.badge} />
        </div>
        <h1
          id="choices-heading"
          className="mt-2.5 text-xl font-semibold tracking-tight text-[var(--vs-text)] sm:text-2xl"
        >
          {t.choices.title}
        </h1>
        <p className="mt-1.5 max-w-3xl text-sm text-[var(--vs-text-secondary)]">
          {t.choices.subtitle}
        </p>
      </div>

      {/* Mandatory distinction: community emission reduction vs personal exposure */}
      <div className="rounded-xl border border-[var(--vs-primary-soft-border)] bg-[var(--vs-primary-soft)] p-4">
        <div className="flex items-start gap-2.5">
          <InfoCircleIcon className="mt-0.5 h-5 w-5 shrink-0 text-[var(--vs-primary)]" />
          <div className="space-y-1">
            <h2 className="text-sm font-semibold text-[var(--vs-text)]">
              {t.choices.distinctionTitle}
            </h2>
            <p className="text-xs leading-relaxed text-[var(--vs-text-secondary)] sm:text-sm">
              {t.choices.distinctionBody}
            </p>
          </div>
        </div>
      </div>

      {/* Section E: Personalized Recommendations aligned with AQI & Smart Air Day Planner */}
      <section
        aria-labelledby="choices-personalized-heading"
        className="space-y-3 rounded-xl border border-[var(--vs-border)] bg-[var(--vs-surface-subtle)]/70 p-4"
      >
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div>
            <h2
              id="choices-personalized-heading"
              className="text-base font-semibold text-[var(--vs-text)]"
            >
              {t.choices.personalizedTitle}
            </h2>
            <p className="mt-0.5 text-xs text-[var(--vs-text-secondary)]">
              {t.choices.personalizedSubtitle}
            </p>
          </div>
          {onNavigateToday && (
            <Button variant="outline" size="sm" onClick={onNavigateToday}>
              {t.choices.selectLocationCta}
            </Button>
          )}
        </div>

        <div className="grid gap-3 lg:grid-cols-12">
          <div className="space-y-2 rounded-lg border border-[var(--vs-border)] bg-[var(--vs-surface)] p-3.5 lg:col-span-7">
            <p className="text-sm font-semibold text-[var(--vs-text)]">{focusCopy.headline}</p>
            <p className="text-xs leading-relaxed text-[var(--vs-text-secondary)] sm:text-sm">
              {focusCopy.body}
            </p>
            <div className="flex items-start gap-2 rounded-md bg-[var(--vs-surface-subtle)] px-3 py-2 text-xs">
              <LeafChoiceIcon className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--vs-primary)]" />
              <p className="text-[var(--vs-text-secondary)]">
                <strong className="text-[var(--vs-text)]">
                  {t.choices.plannerAlignmentLabel}:
                </strong>{" "}
                {plannerHeadline}
              </p>
            </div>
          </div>

          <div className="rounded-lg border border-[var(--vs-border)] bg-[var(--vs-surface)] p-3.5 text-xs lg:col-span-5">
            {outdoorSummary ? (
              <div className="space-y-2">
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

                <div className="space-y-1 text-[11px] text-[var(--vs-text-muted)]">
                  <p>
                    {t.today.freshnessLabel}: {t.today.freshnessLabels[outdoorSummary.freshness]}
                  </p>
                  <p>
                    {t.today.observedLabel}:{" "}
                    {formatObservedTimestamp(outdoorSummary.observedAt, language)}
                  </p>
                  {outdoorSummary.dominantPollutant && (
                    <p>
                      {t.today.dominantPollutantLabel}:{" "}
                      {formatPollutantCode(outdoorSummary.dominantPollutant)}
                    </p>
                  )}
                </div>
              </div>
            ) : (
              <p className="leading-relaxed text-[var(--vs-text-secondary)]">
                {t.today.planner.noStationBody}
              </p>
            )}
          </div>
        </div>

        {plan.hasParticulateDominance && (
          <div className="flex items-start gap-2 rounded-lg border border-[var(--vs-amber-border)] bg-[var(--vs-amber-bg)] p-3 text-xs text-[var(--vs-amber-text)] sm:text-sm">
            <AlertTriangleIcon className="mt-0.5 h-4 w-4 shrink-0" />
            <p>{t.choices.particulateAlert}</p>
          </div>
        )}
      </section>
    </Card>
  );
}
