import { useMemo, useState } from "react";
import type { Language, TranslationDictionary } from "../../i18n/types";
import {
  formatDistanceKm,
  formatObservedTimestamp,
  getAqiCategoryBadgeClass,
} from "../../lib/format/airFormat";
import { buildIndoorFocusPlan, type IndoorActionCardId } from "../../lib/indoor/indoorFocusPlan";
import type { AirQualitySnapshot } from "../../types/air";
import { DEFAULT_USER_AIR_PROFILE, type UserAirProfile } from "../../types/preferences";
import { Button } from "../common/Button";
import { Card } from "../common/Card";
import {
  AlertTriangleIcon,
  CheckCircleIcon,
  ChevronDownIcon,
  HomeAirIcon,
  InfoCircleIcon,
  LocationPinIcon,
} from "../common/Icons";
import { StatusBadge } from "../common/StatusBadge";

interface IndoorAirViewProps {
  t: TranslationDictionary;
  language?: Language;
  snapshot?: AirQualitySnapshot | null;
  profile?: UserAirProfile;
  onNavigateToday?: () => void;
}

type IndoorDisclosureKey = "why" | "learn";

function renderIndoorActionIcon(id: IndoorActionCardId) {
  switch (id) {
    case "ventilation_windows":
    case "kitchen_exhaust":
    case "hepa_purifier":
    case "ac_recirculation":
      return <HomeAirIcon className="h-4 w-4 shrink-0" />;
    case "source_control_cleaning":
      return <CheckCircleIcon className="h-4 w-4 shrink-0" />;
  }
}

export function IndoorAirView({
  t,
  language = "en",
  snapshot = null,
  profile = DEFAULT_USER_AIR_PROFILE,
  onNavigateToday,
}: IndoorAirViewProps) {
  const [openPanels, setOpenPanels] = useState<Record<IndoorDisclosureKey, boolean>>({
    why: false,
    learn: false,
  });

  const plan = useMemo(() => buildIndoorFocusPlan(snapshot, profile), [snapshot, profile]);

  const focusCopy = t.indoor.focus;
  const activeSnapshot = snapshot;

  const summarySentence = plan.isOutdoorStaleOrMissing
    ? focusCopy.staleOutdoorReminder
    : focusCopy.summaryByMode[plan.ventilationMode];

  const togglePanel = (key: IndoorDisclosureKey) => {
    setOpenPanels((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="space-y-5">
      {/* 1. 10-Second Hero: One Simple Sentence + Explicit Outdoor Boundary */}
      <Card as="section" aria-labelledby="indoor-coach-title" className="space-y-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--vs-primary-soft-border)] bg-[var(--vs-primary-soft)] px-2.5 py-0.5 text-xs font-semibold text-[var(--vs-primary)]">
                <HomeAirIcon className="h-3.5 w-3.5 shrink-0" />
                {focusCopy.heroEyebrow}
              </span>
              <span className="inline-flex items-center gap-1 rounded-full border border-[var(--vs-neutral-border)] bg-[var(--vs-neutral-bg)] px-2.5 py-0.5 text-xs font-medium text-[var(--vs-text-secondary)]">
                <InfoCircleIcon className="h-3 w-3 shrink-0" />
                {focusCopy.outdoorBoundaryBadge}
              </span>
            </div>

            <h1
              id="indoor-coach-title"
              className="text-xl font-bold tracking-tight text-[var(--vs-text)] sm:text-2xl"
            >
              {t.indoor.title}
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

        {/* One clear, actionable sentence for right now */}
        <p className="text-base font-medium leading-relaxed text-[var(--vs-text)] sm:text-lg">
          {summarySentence}
        </p>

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
              <AlertTriangleIcon className="h-3.5 w-3.5 shrink-0 text-[var(--vs-amber-text)]" />
              {focusCopy.equipmentHint}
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

      {/* 2. Maximum 3 Priority Actions (Short Title + One-Line Explanation) */}
      <section aria-labelledby="indoor-actions-heading" className="space-y-3">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2
            id="indoor-actions-heading"
            className="text-base font-semibold text-[var(--vs-text)] sm:text-lg"
          >
            {focusCopy.actionsHeading}
          </h2>
          <span className="text-xs text-[var(--vs-text-secondary)]">{focusCopy.equipmentHint}</span>
        </div>

        <div className="grid gap-3 md:grid-cols-3">
          {plan.actions.map((action) => {
            const copy = focusCopy.actions[action.id];
            return (
              <Card key={action.id} as="article" className="flex flex-col justify-between gap-3">
                <div className="space-y-2.5">
                  <div className="flex items-start justify-between gap-2">
                    <span
                      aria-hidden="true"
                      className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[var(--vs-primary-soft)] text-[var(--vs-primary)]"
                    >
                      {renderIndoorActionIcon(action.id)}
                    </span>
                    <StatusBadge
                      tone={action.tone}
                      label={focusCopy.statusLabels[action.statusKey]}
                    />
                  </div>

                  <h3 className="text-sm font-semibold leading-snug text-[var(--vs-text)] sm:text-base">
                    {copy.title}
                  </h3>

                  <p className="text-xs leading-relaxed text-[var(--vs-text-secondary)] sm:text-sm">
                    {copy.byMode[action.mode]}
                  </p>
                </div>

                <p className="border-t border-[var(--vs-border)] pt-2 text-[11px] font-medium text-[var(--vs-text-muted)]">
                  {focusCopy.reasonLabels[action.reasonKey]}
                </p>
              </Card>
            );
          })}
        </div>
      </section>

      {/* 3. Progressive Disclosure: "Why this matters" & "Learn more" (Collapsed by Default) */}
      <section aria-labelledby="indoor-details-heading" className="space-y-2.5">
        <h2
          id="indoor-details-heading"
          className="text-sm font-semibold text-[var(--vs-text-secondary)]"
        >
          {focusCopy.detailsHeading}
        </h2>

        {/* Expandable: Why this matters */}
        <div className="rounded-xl border border-[var(--vs-border)] bg-[var(--vs-surface)]">
          <button
            type="button"
            aria-expanded={openPanels.why}
            onClick={() => togglePanel("why")}
            className="flex min-h-[48px] w-full cursor-pointer items-center justify-between gap-3 px-4 py-3 text-left text-sm font-semibold text-[var(--vs-text)] hover:bg-[var(--vs-surface-subtle)]/60"
          >
            <span>{focusCopy.whyMattersTitle}</span>
            <ChevronDownIcon
              className={`h-4 w-4 shrink-0 transition-transform ${
                openPanels.why ? "rotate-180" : ""
              }`}
            />
          </button>

          {openPanels.why && (
            <div className="space-y-2.5 border-t border-[var(--vs-border)] p-4 text-xs leading-relaxed text-[var(--vs-text-secondary)] sm:text-sm">
              {plan.hasParticulateDominance && (
                <div className="rounded-lg border border-[var(--vs-amber-border)] bg-[var(--vs-amber-bg)] p-3 text-xs font-medium text-[var(--vs-amber-text)]">
                  {focusCopy.particulateNote}
                </div>
              )}
              <ul className="list-disc space-y-1.5 pl-4">
                {focusCopy.whyMattersPoints.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Expandable: Learn more */}
        <div className="rounded-xl border border-[var(--vs-border)] bg-[var(--vs-surface)]">
          <button
            type="button"
            aria-expanded={openPanels.learn}
            onClick={() => togglePanel("learn")}
            className="flex min-h-[48px] w-full cursor-pointer items-center justify-between gap-3 px-4 py-3 text-left text-sm font-semibold text-[var(--vs-text)] hover:bg-[var(--vs-surface-subtle)]/60"
          >
            <span>{focusCopy.learnMoreTitle}</span>
            <ChevronDownIcon
              className={`h-4 w-4 shrink-0 transition-transform ${
                openPanels.learn ? "rotate-180" : ""
              }`}
            />
          </button>

          {openPanels.learn && (
            <div className="grid gap-3 border-t border-[var(--vs-border)] p-4 sm:grid-cols-2">
              {focusCopy.learnMorePoints.map((item) => (
                <div
                  key={item.title}
                  className="rounded-lg border border-[var(--vs-border)] bg-[var(--vs-surface-subtle)]/50 p-3"
                >
                  <h3 className="text-xs font-semibold text-[var(--vs-text)] sm:text-sm">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[var(--vs-text-secondary)]">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
