import { useMemo, useState } from "react";
import type { Language, TranslationDictionary } from "../../i18n/types";
import { buildChoicesFocusPlan, type ConciseChoiceId } from "../../lib/choices/choicesFocusPlan";
import {
  formatDistanceKm,
  formatObservedTimestamp,
  getAqiCategoryBadgeClass,
} from "../../lib/format/airFormat";
import type { AirQualitySnapshot } from "../../types/air";
import { DEFAULT_USER_AIR_PROFILE, type UserAirProfile } from "../../types/preferences";
import { Button } from "../common/Button";
import { Card } from "../common/Card";
import {
  AlertTriangleIcon,
  CheckCircleIcon,
  ChevronDownIcon,
  InfoCircleIcon,
  LeafChoiceIcon,
  LocationPinIcon,
} from "../common/Icons";
import { StatusBadge } from "../common/StatusBadge";

interface BetterChoicesViewProps {
  t: TranslationDictionary;
  language?: Language;
  snapshot?: AirQualitySnapshot | null;
  profile?: UserAirProfile;
  onNavigateToday?: () => void;
}

function renderChoiceIcon(id: ConciseChoiceId) {
  switch (id) {
    case "walk_or_cycle_calm":
    case "public_transit":
    case "carpool_shared":
    case "combine_errands":
      return <LeafChoiceIcon className="h-4 w-4 shrink-0" />;
    case "avoid_unnecessary_trips":
    case "no_burning_idling":
      return <CheckCircleIcon className="h-4 w-4 shrink-0" />;
  }
}

export function BetterChoicesView({
  t,
  language = "en",
  snapshot = null,
  profile = DEFAULT_USER_AIR_PROFILE,
  onNavigateToday,
}: BetterChoicesViewProps) {
  const [whyOpen, setWhyOpen] = useState(false);

  const plan = useMemo(() => buildChoicesFocusPlan(snapshot, profile), [snapshot, profile]);

  const focusCopy = t.choices.focus;
  const activeSnapshot = snapshot;
  const primaryCopy = focusCopy.items[plan.primaryChoice.id];

  return (
    <div className="space-y-5">
      {/* 1. 10-Second Hero: Clear Summary + Emissions vs. Exposure Boundary */}
      <Card as="section" aria-labelledby="choices-title" className="space-y-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--vs-primary-soft-border)] bg-[var(--vs-primary-soft)] px-2.5 py-0.5 text-xs font-semibold text-[var(--vs-primary)]">
                <LeafChoiceIcon className="h-3.5 w-3.5 shrink-0" />
                {focusCopy.heroEyebrow}
              </span>
              <span className="inline-flex items-center gap-1 rounded-full border border-[var(--vs-neutral-border)] bg-[var(--vs-neutral-bg)] px-2.5 py-0.5 text-xs font-medium text-[var(--vs-text-secondary)]">
                <InfoCircleIcon className="h-3 w-3 shrink-0" />
                {focusCopy.exposureVsEmissionPill}
              </span>
            </div>

            <h1
              id="choices-title"
              className="text-xl font-bold tracking-tight text-[var(--vs-text)] sm:text-2xl"
            >
              {t.choices.title}
            </h1>
          </div>

          {activeSnapshot && (
            <div className="flex flex-wrap items-center gap-2">
              {activeSnapshot.officialAqi !== undefined && activeSnapshot.officialAqiCategory && (
                <span
                  className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs font-semibold ${getAqiCategoryBadgeClass(
                    activeSnapshot.officialAqiCategory
                  )}`}
                >
                  <span>AQI {Math.round(activeSnapshot.officialAqi)}</span>
                  <span>·</span>
                  <span>{t.today.aqiCategories[activeSnapshot.officialAqiCategory]}</span>
                </span>
              )}
              <StatusBadge
                tone={plan.contextTone}
                label={t.today.freshnessLabels[activeSnapshot.freshness]}
              />
            </div>
          )}
        </div>

        {/* One concise takeaway sentence for today */}
        <p className="text-base font-medium leading-relaxed text-[var(--vs-text)] sm:text-lg">
          {focusCopy.headlineByBand[plan.contextBand]}
        </p>

        {/* Explicit safeguard note whenever open outdoor exertion is NOT advised */}
        {!plan.openExerciseAdvisable && (
          <div className="flex items-start gap-2 rounded-lg border border-[var(--vs-amber-border)] bg-[var(--vs-amber-bg)] p-3 text-xs leading-relaxed text-[var(--vs-amber-text)]">
            <AlertTriangleIcon className="mt-0.5 h-4 w-4 shrink-0" />
            <span>{focusCopy.outdoorCautionBanner}</span>
          </div>
        )}

        {/* Compact location metadata OR quick action to set location */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--vs-border)] pt-3 text-xs text-[var(--vs-text-secondary)]">
          {activeSnapshot ? (
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
              <span className="inline-flex items-center gap-1 font-medium text-[var(--vs-text)]">
                <LocationPinIcon className="h-3.5 w-3.5 text-[var(--vs-primary)]" />
                {activeSnapshot.station.name}
              </span>
              <span>· {formatDistanceKm(activeSnapshot.station.distanceKm, language)}</span>
              <span>· {formatObservedTimestamp(activeSnapshot.observedAt, language)}</span>
            </div>
          ) : (
            <span className="inline-flex items-center gap-1.5">
              <InfoCircleIcon className="h-3.5 w-3.5 shrink-0" />
              {focusCopy.exposureVsEmissionPill}
            </span>
          )}

          {onNavigateToday && (
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={onNavigateToday}
              className="px-2.5 py-1 text-xs"
            >
              {focusCopy.selectLocationCta}
            </Button>
          )}
        </div>
      </Card>

      {/* 2. Primary Recommended Choice for Today */}
      <section aria-labelledby="choices-primary-heading" className="space-y-3">
        <h2
          id="choices-primary-heading"
          className="text-base font-semibold text-[var(--vs-text)] sm:text-lg"
        >
          {focusCopy.primaryHeading}
        </h2>

        <Card
          as="article"
          className="space-y-3 border-[var(--vs-primary-soft-border)] bg-[var(--vs-surface)]"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <span
                aria-hidden="true"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[var(--vs-primary-soft)] text-[var(--vs-primary)]"
              >
                {renderChoiceIcon(plan.primaryChoice.id)}
              </span>
              <h3 className="text-base font-bold leading-snug text-[var(--vs-text)] sm:text-lg">
                {primaryCopy.title}
              </h3>
            </div>
            <StatusBadge tone={plan.primaryChoice.tone} label={focusCopy.primaryBadge} />
          </div>

          <p className="text-sm leading-relaxed text-[var(--vs-text)]">
            {primaryCopy.byBand[plan.primaryChoice.band]}
          </p>

          <p className="border-t border-[var(--vs-border)] pt-2.5 text-xs text-[var(--vs-text-secondary)]">
            <strong className="font-semibold text-[var(--vs-text)]">
              {focusCopy.exposureNoteLabel}:{" "}
            </strong>
            {primaryCopy.exposureTip}
          </p>
        </Card>
      </section>

      {/* 3. Maximum 2 Practical Alternatives */}
      <section aria-labelledby="choices-alternatives-heading" className="space-y-3">
        <h2
          id="choices-alternatives-heading"
          className="text-sm font-semibold text-[var(--vs-text-secondary)] sm:text-base"
        >
          {focusCopy.alternativesHeading}
        </h2>

        <div className="grid gap-3 sm:grid-cols-2">
          {plan.alternatives.map((alt) => {
            const copy = focusCopy.items[alt.id];
            return (
              <Card key={alt.id} as="article" className="flex flex-col justify-between gap-3">
                <div className="space-y-2">
                  <div className="flex items-start justify-between gap-2">
                    <span
                      aria-hidden="true"
                      className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[var(--vs-surface-subtle)] text-[var(--vs-primary)]"
                    >
                      {renderChoiceIcon(alt.id)}
                    </span>
                    <StatusBadge tone="neutral" label={focusCopy.alternativeBadge} />
                  </div>

                  <h3 className="text-sm font-semibold leading-snug text-[var(--vs-text)] sm:text-base">
                    {copy.title}
                  </h3>

                  <p className="text-xs leading-relaxed text-[var(--vs-text-secondary)] sm:text-sm">
                    {copy.byBand[alt.band]}
                  </p>
                </div>

                <p className="border-t border-[var(--vs-border)] pt-2 text-[11px] leading-relaxed text-[var(--vs-text-muted)]">
                  <strong className="font-semibold text-[var(--vs-text-secondary)]">
                    {focusCopy.exposureNoteLabel}:{" "}
                  </strong>
                  {copy.exposureTip}
                </p>
              </Card>
            );
          })}
        </div>
      </section>

      {/* 4. Optional Progressive Disclosure: "Why this choice?" (Collapsed by Default) */}
      <section aria-label={focusCopy.whyChoiceTitle}>
        <div className="rounded-xl border border-[var(--vs-border)] bg-[var(--vs-surface)]">
          <button
            type="button"
            aria-expanded={whyOpen}
            onClick={() => setWhyOpen((prev) => !prev)}
            className="flex min-h-[48px] w-full cursor-pointer items-center justify-between gap-3 px-4 py-3 text-left text-sm font-semibold text-[var(--vs-text)] hover:bg-[var(--vs-surface-subtle)]/60"
          >
            <span>{focusCopy.whyChoiceTitle}</span>
            <ChevronDownIcon
              className={`h-4 w-4 shrink-0 transition-transform ${whyOpen ? "rotate-180" : ""}`}
            />
          </button>

          {whyOpen && (
            <div className="space-y-3 border-t border-[var(--vs-border)] p-4 text-xs leading-relaxed text-[var(--vs-text-secondary)] sm:text-sm">
              <p className="text-[var(--vs-text)]">
                {focusCopy.whyChoiceSummaryByBand[plan.contextBand]}
              </p>
              <p>{focusCopy.distinctionSummary}</p>
              {plan.hasParticulateDominance && (
                <p className="rounded-lg border border-[var(--vs-amber-border)] bg-[var(--vs-amber-bg)] p-2.5 text-xs text-[var(--vs-amber-text)]">
                  {t.choices.particulateAlert}
                </p>
              )}
              <div className="border-t border-[var(--vs-border)] pt-3">
                <h3 className="mb-1.5 text-xs font-semibold text-[var(--vs-text)]">
                  {focusCopy.dailyHabitsHeading}
                </h3>
                <ul className="list-disc space-y-1 pl-4 text-xs">
                  {focusCopy.dailyHabits.map((habit) => (
                    <li key={habit}>{habit}</li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
