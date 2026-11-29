import { useMemo, useRef, useState } from "react";
import type { useAirLocation } from "../../features/air-data/useAirLocation";
import type { Language, NavSection, TranslationDictionary } from "../../i18n/types";
import { getPreferredScrollBehavior } from "../../lib/a11y/motion";
import {
  formatDistanceKm,
  formatObservedTimestamp,
  formatPollutantCode,
  getAqiCategoryBadgeClass,
} from "../../lib/format/airFormat";
import {
  buildConciseDashboardPlan,
  type PersonalizedActionId,
} from "../../lib/planner/personalizedActions";
import type { Confidence, Freshness } from "../../types/air";
import type { UserAirProfile } from "../../types/preferences";
import { AqiScaleBar } from "../air-quality/AqiScaleBar";
import { HealthPrecautionsCard } from "../air-quality/HealthPrecautionsCard";
import { LocationControl } from "../air-quality/LocationControl";
import { PollutantBreakdown } from "../air-quality/PollutantBreakdown";
import { StationComparisonList } from "../air-quality/StationComparisonList";
import { Button } from "../common/Button";
import { Card } from "../common/Card";
import {
  AlertTriangleIcon,
  BookOpenIcon,
  ChevronDownIcon,
  HomeAirIcon,
  InfoCircleIcon,
  LeafChoiceIcon,
  LocationPinIcon,
  TodayNavIcon,
} from "../common/Icons";
import { Skeleton } from "../common/Skeleton";
import { StatusBadge, type StatusTone } from "../common/StatusBadge";
import { SmartAirPlanner } from "../planner/SmartAirPlanner";

interface TodayViewProps {
  t: TranslationDictionary;
  language: Language;
  airLocation: ReturnType<typeof useAirLocation>;
  profile: UserAirProfile;
  onOpenOnboarding: () => void;
  onNavigate: (section: NavSection) => void;
}

type DisclosureKey = "pollutants" | "station" | "why";

function freshnessToTone(freshness: Freshness): StatusTone {
  switch (freshness) {
    case "fresh":
      return "ok";
    case "delayed":
      return "caution";
    case "stale":
      return "danger";
    default:
      return "neutral";
  }
}

function confidenceToTone(confidence: Confidence): StatusTone {
  switch (confidence) {
    case "good_local_match":
      return "ok";
    case "use_with_caution":
    case "limited_data":
      return "caution";
    default:
      return "neutral";
  }
}

function renderActionIcon(id: PersonalizedActionId) {
  switch (id) {
    case "home_ac":
    case "home_purifier":
    case "home_ventilation":
    case "children_care":
      return <HomeAirIcon className="h-4 w-4 shrink-0" />;
    case "outdoor_exercise":
      return <TodayNavIcon className="h-4 w-4 shrink-0" />;
    case "commute_travel":
      return <LeafChoiceIcon className="h-4 w-4 shrink-0" />;
    case "local_pollutant_focus":
      return <BookOpenIcon className="h-4 w-4 shrink-0" />;
  }
}

export function TodayView({
  t,
  language,
  airLocation,
  profile,
  onOpenOnboarding,
  onNavigate,
}: TodayViewProps) {
  const searchInputRef = useRef<HTMLInputElement>(null);
  const [locationPickerOpen, setLocationPickerOpen] = useState(false);
  const [openPanels, setOpenPanels] = useState<Record<DisclosureKey, boolean>>({
    pollutants: false,
    station: false,
    why: false,
  });

  const {
    selectedArea,
    nearbyData,
    activeSnapshot,
    isLocating,
    isLoadingNearby,
    isSearching,
    searchResults,
    lastSearchQuery,
    uiError,
    cooldownActive,
    canRetryError,
    requestMyLocation,
    submitManualSearch,
    selectSearchResult,
    refreshCurrentLocation,
    selectAlternativeStation,
    clearSearchResults,
    retryLastAction,
  } = airLocation;

  const isLoading = isLocating || isLoadingNearby;
  const concisePlan = useMemo(
    () => buildConciseDashboardPlan(activeSnapshot, profile),
    [activeSnapshot, profile]
  );

  const focusSearchControl = () => {
    setLocationPickerOpen(true);
    globalThis.setTimeout(() => {
      searchInputRef.current?.focus();
      searchInputRef.current?.scrollIntoView({
        behavior: getPreferredScrollBehavior(),
        block: "center",
      });
    }, 30);
  };

  const togglePanel = (key: DisclosureKey) => {
    setOpenPanels((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const showLocationEditor = locationPickerOpen || (!activeSnapshot && !nearbyData && !isLoading);

  const areaHeading =
    activeSnapshot?.station.name ?? selectedArea?.label ?? t.locationCard.notSelectedYet;

  return (
    <div className="space-y-5">
      {/* 1. Compact Location & Preferences Strip */}
      <Card ariaLabelledBy="today-location-summary" className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex min-w-0 items-start gap-2.5">
            <LocationPinIcon className="mt-0.5 h-5 w-5 shrink-0 text-[var(--vs-primary)]" />
            <div className="min-w-0">
              <p
                id="today-location-summary"
                className="text-xs font-medium uppercase tracking-wide text-[var(--vs-text-muted)]"
              >
                {t.locationCard.currentSelectionLabel}
              </p>
              <p className="text-sm font-semibold text-[var(--vs-text)] break-words sm:text-base">
                {areaHeading}
              </p>
              {activeSnapshot && (
                <p className="text-xs text-[var(--vs-text-secondary)]">
                  {[
                    activeSnapshot.station.city,
                    formatDistanceKm(activeSnapshot.station.distanceKm, language),
                    formatObservedTimestamp(activeSnapshot.observedAt, language),
                  ]
                    .filter(Boolean)
                    .join(" · ")}
                </p>
              )}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {selectedArea && (
              <Button
                size="sm"
                variant="outline"
                disabled={cooldownActive || isLoadingNearby}
                onClick={refreshCurrentLocation}
              >
                {t.controls.refresh}
              </Button>
            )}
            <Button
              size="sm"
              variant={showLocationEditor ? "secondary" : "outline"}
              onClick={() => setLocationPickerOpen((open) => !open)}
            >
              {t.controls.changeLocation}
            </Button>
            <Button size="sm" variant="ghost" onClick={onOpenOnboarding}>
              {t.controls.editPreferences}
            </Button>
          </div>
        </div>

        {showLocationEditor && (
          <div className="border-t border-[var(--vs-border)] pt-3">
            <LocationControl
              compact
              t={t}
              language={language}
              selectedArea={selectedArea}
              isLocating={isLocating}
              isLoadingNearby={isLoadingNearby}
              isSearching={isSearching}
              searchResults={searchResults}
              lastSearchQuery={lastSearchQuery}
              uiError={uiError}
              canRetryError={canRetryError}
              onRetryError={retryLastAction}
              searchInputRef={searchInputRef}
              onUseMyLocation={() => requestMyLocation(t.locationCard.gpsLabel)}
              onSubmitSearch={(q) => void submitManualSearch(q)}
              onSelectSearchResult={(item) => {
                selectSearchResult(item);
                setLocationPickerOpen(false);
              }}
              onClearSearchResults={clearSearchResults}
            />
          </div>
        )}
      </Card>

      {/* 2. Hero Air-Quality Status + One Short Explanation + Freshness/Reliability */}
      <Card ariaLabelledBy="today-hero-heading" className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h1
            id="today-hero-heading"
            className="text-lg font-semibold text-[var(--vs-text)] sm:text-xl"
          >
            {t.today.statusCardTitle}
          </h1>

          {isLoading ? (
            <StatusBadge tone="info" label={t.today.loadingHeading} />
          ) : activeSnapshot ? (
            <div className="flex flex-wrap items-center gap-2">
              <StatusBadge
                tone={freshnessToTone(activeSnapshot.freshness)}
                label={t.today.freshnessLabels[activeSnapshot.freshness]}
              />
              <StatusBadge
                tone={confidenceToTone(activeSnapshot.confidence)}
                label={t.today.confidenceLabels[activeSnapshot.confidence]}
              />
            </div>
          ) : (
            <StatusBadge tone="neutral" label={t.today.promptSelectBadge} />
          )}
        </div>

        {isLoading && (
          <div className="space-y-3" aria-live="polite">
            <p className="text-sm text-[var(--vs-text-secondary)]">{t.today.loadingBody}</p>
            <Skeleton className="h-24 w-full rounded-xl" />
          </div>
        )}

        {/* API error when no snapshot */}
        {!isLoading && !activeSnapshot && uiError.kind === "api" && (
          <div className="space-y-3 rounded-xl border border-[var(--vs-red-border)] bg-[var(--vs-red-bg)] p-4 text-[var(--vs-red-text)]">
            <div className="flex items-start gap-3">
              <AlertTriangleIcon className="mt-0.5 h-5 w-5 shrink-0" />
              <div className="min-w-0 space-y-1">
                <p className="text-sm font-semibold">
                  {t.locationCard.apiErrors[uiError.code].title}
                </p>
                <p className="text-xs sm:text-sm">{t.locationCard.apiErrors[uiError.code].body}</p>
              </div>
            </div>
            {canRetryError && (
              <Button size="sm" variant="outline" onClick={retryLastAction}>
                {t.controls.retry}
              </Button>
            )}
          </div>
        )}

        {/* No suitable nearby station within 25 km */}
        {!isLoading && !activeSnapshot && nearbyData && (
          <div className="space-y-3 rounded-xl border border-[var(--vs-amber-border)] bg-[var(--vs-amber-bg)] p-4 text-[var(--vs-amber-text)]">
            <div className="flex items-start gap-3">
              <AlertTriangleIcon className="mt-0.5 h-5 w-5 shrink-0" />
              <div className="min-w-0 space-y-1">
                <p className="text-base font-semibold">{t.today.noNearbyTitle}</p>
                <p className="text-sm">{t.today.noNearbyBody}</p>
                <p className="text-xs opacity-90">{nearbyData.selectionReason}</p>
              </div>
            </div>
            <Button size="sm" variant="outline" onClick={focusSearchControl}>
              {t.controls.changeLocation}
            </Button>
          </div>
        )}

        {/* Idle pre-selection state */}
        {!isLoading && !activeSnapshot && !nearbyData && uiError.kind !== "api" && (
          <div className="rounded-xl border border-dashed border-[var(--vs-border-strong)] bg-[var(--vs-surface-subtle)] p-4">
            <p className="text-sm text-[var(--vs-text-secondary)]">
              {t.today.concise.meanings.no_station}
            </p>
          </div>
        )}

        {/* Active Station 10-Second Hero */}
        {!isLoading && activeSnapshot && (
          <div className="space-y-3">
            {activeSnapshot.freshness === "stale" && (
              <div
                role="alert"
                className="flex items-start gap-2 rounded-lg border border-[var(--vs-red-border)] bg-[var(--vs-red-bg)] px-3.5 py-2.5 text-xs text-[var(--vs-red-text)] sm:text-sm"
              >
                <AlertTriangleIcon className="mt-0.5 h-4 w-4 shrink-0" />
                <p>{t.today.staleWarningBody}</p>
              </div>
            )}

            {activeSnapshot.freshness === "delayed" && (
              <div className="flex items-start gap-2 rounded-lg border border-[var(--vs-amber-border)] bg-[var(--vs-amber-bg)] px-3.5 py-2.5 text-xs text-[var(--vs-amber-text)] sm:text-sm">
                <InfoCircleIcon className="mt-0.5 h-4 w-4 shrink-0" />
                <p>{t.today.delayedWarningBody}</p>
              </div>
            )}

            <div className="flex flex-col gap-4 rounded-xl border border-[var(--vs-border-strong)] bg-[var(--vs-surface-subtle)] p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
              <div className="min-w-0 flex-1 space-y-2">
                {activeSnapshot.officialAqi !== undefined && activeSnapshot.officialAqiCategory ? (
                  <div className="flex flex-wrap items-baseline gap-3">
                    <span className="text-4xl font-bold tracking-tight text-[var(--vs-text)] sm:text-5xl">
                      {activeSnapshot.officialAqi}
                    </span>
                    <span
                      className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold sm:text-sm ${getAqiCategoryBadgeClass(
                        activeSnapshot.officialAqiCategory
                      )}`}
                    >
                      {t.today.aqiCategories[activeSnapshot.officialAqiCategory]}
                    </span>
                  </div>
                ) : (
                  <p className="text-base font-semibold text-[var(--vs-text)]">
                    {t.today.confidenceLabels.limited_data}
                  </p>
                )}

                <p className="text-sm leading-relaxed text-[var(--vs-text)] sm:text-base">
                  {t.today.concise.meanings[concisePlan.meaningKey]}
                </p>
              </div>

              {concisePlan.mainPollutant && (
                <div className="shrink-0 rounded-xl border border-[var(--vs-border)] bg-[var(--vs-surface)] px-3.5 py-2.5 sm:max-w-[220px]">
                  <p className="text-[11px] font-semibold uppercase tracking-wide text-[var(--vs-text-muted)]">
                    {t.today.concise.mainPollutantChip}
                  </p>
                  <p className="mt-0.5 text-base font-bold text-[var(--vs-primary)]">
                    {formatPollutantCode(concisePlan.mainPollutant)}
                  </p>
                  <p className="mt-0.5 text-xs text-[var(--vs-text-secondary)]">
                    {t.today.pollutantInfo[concisePlan.mainPollutant].name}
                  </p>
                </div>
              )}
            </div>
          </div>
        )}
      </Card>

      {/* 3. Your 2-3 Personalized Actions (Visible Immediately Within 10 Seconds) */}
      <section aria-labelledby="today-actions-heading" className="space-y-3">
        <h2
          id="today-actions-heading"
          className="text-base font-semibold text-[var(--vs-text)] sm:text-lg"
        >
          {t.today.concise.actionsHeading}
        </h2>

        <div className="grid gap-3 md:grid-cols-3">
          {concisePlan.actions.map((action) => {
            const copy = t.today.concise.actions[action.id];
            return (
              <Card key={action.id} as="article" className="flex flex-col justify-between gap-3">
                <div className="space-y-2.5">
                  <div className="flex items-start justify-between gap-2">
                    <span
                      aria-hidden="true"
                      className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[var(--vs-primary-soft)] text-[var(--vs-primary)]"
                    >
                      {renderActionIcon(action.id)}
                    </span>
                    <StatusBadge
                      tone={action.tone}
                      label={t.today.concise.actionStatuses[action.statusKey]}
                    />
                  </div>
                  <h3 className="text-sm font-semibold leading-snug text-[var(--vs-text)] sm:text-base">
                    {copy.title}
                  </h3>
                  <p className="text-xs leading-relaxed text-[var(--vs-text-secondary)] sm:text-sm">
                    {copy.byBand[action.band]}
                  </p>
                </div>
              </Card>
            );
          })}
        </div>
      </section>

      {/* 4. Progressive Disclosure: Detailed & Technical Breakdowns Collapsed by Default */}
      <section aria-labelledby="today-details-heading" className="space-y-2.5">
        <div>
          <h2 id="today-details-heading" className="text-base font-semibold text-[var(--vs-text)]">
            {t.today.concise.detailsHeading}
          </h2>
          <p className="text-xs text-[var(--vs-text-secondary)]">
            {t.today.concise.detailsSubtitle}
          </p>
        </div>

        {/* Disclosure A: Pollutant breakdown & CPCB scale */}
        {activeSnapshot && (
          <div className="rounded-xl border border-[var(--vs-border)] bg-[var(--vs-surface)]">
            <button
              type="button"
              aria-expanded={openPanels.pollutants}
              onClick={() => togglePanel("pollutants")}
              className="flex min-h-[48px] w-full cursor-pointer items-center justify-between gap-3 px-4 py-3 text-left text-sm font-semibold text-[var(--vs-text)] hover:bg-[var(--vs-surface-subtle)]/60"
            >
              <span>{t.today.concise.pollutantsSectionTitle}</span>
              <ChevronDownIcon
                className={`h-4 w-4 shrink-0 transition-transform ${
                  openPanels.pollutants ? "rotate-180" : ""
                }`}
              />
            </button>
            {openPanels.pollutants && (
              <div className="space-y-4 border-t border-[var(--vs-border)] p-4">
                <AqiScaleBar t={t} activeCategory={activeSnapshot.officialAqiCategory} />
                <PollutantBreakdown t={t} snapshot={activeSnapshot} />
                <HealthPrecautionsCard
                  t={t}
                  aqi={activeSnapshot.officialAqi}
                  category={activeSnapshot.officialAqiCategory}
                  freshness={activeSnapshot.freshness}
                />
              </div>
            )}
          </div>
        )}

        {/* Disclosure B: Station, distance, timestamp, source & nearby stations */}
        {activeSnapshot && (
          <div className="rounded-xl border border-[var(--vs-border)] bg-[var(--vs-surface)]">
            <button
              type="button"
              aria-expanded={openPanels.station}
              onClick={() => togglePanel("station")}
              className="flex min-h-[48px] w-full cursor-pointer items-center justify-between gap-3 px-4 py-3 text-left text-sm font-semibold text-[var(--vs-text)] hover:bg-[var(--vs-surface-subtle)]/60"
            >
              <span>{t.today.concise.stationSectionTitle}</span>
              <ChevronDownIcon
                className={`h-4 w-4 shrink-0 transition-transform ${
                  openPanels.station ? "rotate-180" : ""
                }`}
              />
            </button>
            {openPanels.station && (
              <div className="space-y-4 border-t border-[var(--vs-border)] p-4">
                <dl className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div className="rounded-lg border border-[var(--vs-border)] bg-[var(--vs-surface-subtle)]/70 px-3.5 py-2.5">
                    <dt className="text-xs font-medium text-[var(--vs-text-muted)]">
                      {t.today.stationLabel}
                    </dt>
                    <dd className="mt-0.5 text-sm font-medium text-[var(--vs-text)] break-words">
                      {activeSnapshot.station.name}
                    </dd>
                  </div>

                  <div className="rounded-lg border border-[var(--vs-border)] bg-[var(--vs-surface-subtle)]/70 px-3.5 py-2.5">
                    <dt className="text-xs font-medium text-[var(--vs-text-muted)]">
                      {t.today.distanceLabel}
                    </dt>
                    <dd className="mt-0.5 text-sm font-medium text-[var(--vs-text)]">
                      {formatDistanceKm(activeSnapshot.station.distanceKm, language)}
                    </dd>
                  </div>

                  <div className="rounded-lg border border-[var(--vs-border)] bg-[var(--vs-surface-subtle)]/70 px-3.5 py-2.5">
                    <dt className="text-xs font-medium text-[var(--vs-text-muted)]">
                      {t.today.observedLabel}
                    </dt>
                    <dd className="mt-0.5 text-sm font-medium text-[var(--vs-text)]">
                      {formatObservedTimestamp(activeSnapshot.observedAt, language)}
                    </dd>
                  </div>

                  <div className="rounded-lg border border-[var(--vs-border)] bg-[var(--vs-surface-subtle)]/70 px-3.5 py-2.5">
                    <dt className="text-xs font-medium text-[var(--vs-text-muted)]">
                      {t.today.sourceLabel}
                    </dt>
                    <dd className="mt-0.5 text-sm font-medium text-[var(--vs-text)] break-words">
                      <span>{activeSnapshot.sourceLabel}</span>
                      <a
                        href={activeSnapshot.sourceUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-0.5 block text-xs font-medium text-[var(--vs-primary)] hover:underline"
                      >
                        {t.controls.viewSource} ↗
                      </a>
                    </dd>
                  </div>
                </dl>

                {nearbyData && (
                  <p className="text-xs text-[var(--vs-text-secondary)]">
                    <strong className="text-[var(--vs-text)]">
                      {t.today.selectionReasonLabel}:
                    </strong>{" "}
                    {nearbyData.selectionReason}
                  </p>
                )}

                {activeSnapshot.warnings.length > 0 && (
                  <ul className="space-y-1 text-xs text-[var(--vs-text-muted)]">
                    {activeSnapshot.warnings.map((w) => (
                      <li key={w} className="flex items-start gap-1.5">
                        <InfoCircleIcon className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                        <span>{w}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {nearbyData && nearbyData.nearbyStations.length > 1 && (
                  <StationComparisonList
                    t={t}
                    language={language}
                    stations={nearbyData.nearbyStations}
                    activeStationId={activeSnapshot.station.id}
                    onSelectStation={selectAlternativeStation}
                  />
                )}
              </div>
            )}
          </div>
        )}

        {/* Disclosure C: Why these recommendations + Full Smart Air Day Planner */}
        <div className="rounded-xl border border-[var(--vs-border)] bg-[var(--vs-surface)]">
          <button
            type="button"
            aria-expanded={openPanels.why}
            onClick={() => togglePanel("why")}
            className="flex min-h-[48px] w-full cursor-pointer items-center justify-between gap-3 px-4 py-3 text-left text-sm font-semibold text-[var(--vs-text)] hover:bg-[var(--vs-surface-subtle)]/60"
          >
            <span>{t.today.concise.whySectionTitle}</span>
            <ChevronDownIcon
              className={`h-4 w-4 shrink-0 transition-transform ${
                openPanels.why ? "rotate-180" : ""
              }`}
            />
          </button>
          {openPanels.why && (
            <div className="space-y-4 border-t border-[var(--vs-border)] p-4">
              <div className="rounded-lg border border-[var(--vs-border)] bg-[var(--vs-surface-subtle)] p-3 text-xs">
                <p className="font-semibold text-[var(--vs-text)]">
                  {t.today.concise.whyIntroLabel}
                </p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {concisePlan.actions.map((action) => (
                    <span
                      key={action.id}
                      className="rounded-full border border-[var(--vs-border)] bg-[var(--vs-surface)] px-2.5 py-0.5 text-[11px] font-medium text-[var(--vs-text-secondary)]"
                    >
                      {t.today.concise.actions[action.id].title}:{" "}
                      <strong className="text-[var(--vs-text)]">
                        {t.today.concise.reasonBadges[action.matchedReasonKey]}
                      </strong>
                    </span>
                  ))}
                </div>
              </div>

              <SmartAirPlanner t={t} language={language} snapshot={activeSnapshot} />
            </div>
          )}
        </div>
      </section>

      {/* 5. Supporting Destinations (Accessible without competing with top-10s view) */}
      <Card subtle ariaLabelledBy="quick-links-heading">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 id="quick-links-heading" className="text-sm font-semibold text-[var(--vs-text)]">
            {t.today.concise.supportingHeading}
          </h2>
          <div className="flex flex-wrap gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => onNavigate("indoor")}
              icon={<HomeAirIcon className="h-4 w-4 shrink-0" />}
            >
              {t.nav.indoor.label}
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => onNavigate("choices")}
              icon={<LeafChoiceIcon className="h-4 w-4 shrink-0" />}
            >
              {t.nav.choices.label}
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => onNavigate("learn")}
              icon={<BookOpenIcon className="h-4 w-4 shrink-0" />}
            >
              {t.nav.learn.label}
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
}
