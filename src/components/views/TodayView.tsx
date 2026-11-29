import { useRef } from "react";
import type { useAirLocation } from "../../features/air-data/useAirLocation";
import type { Language, NavSection, TranslationDictionary } from "../../i18n/types";
import {
  CPCB_CORE_POLLUTANTS,
  formatDistanceKm,
  formatObservedTimestamp,
  formatPollutantCode,
  getAqiCategoryBadgeClass,
  type CoreCpcbPollutantCode,
} from "../../lib/format/airFormat";
import type { Confidence, Freshness } from "../../types/air";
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
  HomeAirIcon,
  InfoCircleIcon,
  LeafChoiceIcon,
} from "../common/Icons";
import { Skeleton } from "../common/Skeleton";
import { StatusBadge, type StatusTone } from "../common/StatusBadge";

interface TodayViewProps {
  t: TranslationDictionary;
  language: Language;
  airLocation: ReturnType<typeof useAirLocation>;
  onNavigate: (section: NavSection) => void;
}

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
      return "caution";
    case "limited_data":
      return "caution";
    default:
      return "neutral";
  }
}

function isCorePollutant(code: string | undefined): code is CoreCpcbPollutantCode {
  return code !== undefined && (CPCB_CORE_POLLUTANTS as readonly string[]).includes(code);
}

export function TodayView({ t, language, airLocation, onNavigate }: TodayViewProps) {
  const searchInputRef = useRef<HTMLInputElement>(null);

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
    requestMyLocation,
    submitManualSearch,
    selectSearchResult,
    refreshCurrentLocation,
    selectAlternativeStation,
    clearSearchResults,
  } = airLocation;

  const focusSearchControl = () => {
    searchInputRef.current?.focus();
    searchInputRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  const isLoading = isLocating || isLoadingNearby;

  return (
    <div className="space-y-6">
      <LocationControl
        t={t}
        language={language}
        selectedArea={selectedArea}
        isLocating={isLocating}
        isLoadingNearby={isLoadingNearby}
        isSearching={isSearching}
        searchResults={searchResults}
        lastSearchQuery={lastSearchQuery}
        uiError={uiError}
        searchInputRef={searchInputRef}
        onUseMyLocation={() => requestMyLocation(t.locationCard.gpsLabel)}
        onSubmitSearch={(q) => void submitManualSearch(q)}
        onSelectSearchResult={selectSearchResult}
        onClearSearchResults={clearSearchResults}
      />

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Primary Air-Quality Snapshot */}
        <div className="space-y-6 lg:col-span-7">
          <Card ariaLabelledBy="snapshot-heading">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 id="snapshot-heading" className="text-lg font-semibold text-[var(--vs-text)]">
                {t.today.statusCardTitle}
              </h2>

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

            {/* Loading state (structural skeletons only, never fake AQI values) */}
            {isLoading && (
              <div className="mt-4 space-y-4" aria-live="polite">
                <p className="text-sm text-[var(--vs-text-secondary)]">{t.today.loadingBody}</p>
                <Skeleton className="h-24 w-full rounded-xl" />
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <Skeleton className="h-14 w-full" />
                  <Skeleton className="h-14 w-full" />
                  <Skeleton className="h-14 w-full" />
                  <Skeleton className="h-14 w-full" />
                </div>
              </div>
            )}

            {/* Idle pre-selection state */}
            {!isLoading && !activeSnapshot && !nearbyData && uiError.kind !== "api" && (
              <div className="mt-4 rounded-xl border border-dashed border-[var(--vs-border-strong)] bg-[var(--vs-surface-subtle)] p-4 sm:p-5">
                <div className="flex items-start gap-3">
                  <InfoCircleIcon className="mt-0.5 h-5 w-5 shrink-0 text-[var(--vs-primary)]" />
                  <div className="min-w-0 space-y-1.5">
                    <h3 className="text-base font-semibold text-[var(--vs-text)]">
                      {t.today.promptSelectHeading}
                    </h3>
                    <p className="text-sm text-[var(--vs-text-secondary)]">
                      {t.today.promptSelectBody}
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* API error state with no snapshot */}
            {!isLoading && !activeSnapshot && uiError.kind === "api" && (
              <div className="mt-4 space-y-3 rounded-xl border border-[var(--vs-red-border)] bg-[var(--vs-red-bg)] p-4 text-[var(--vs-red-text)]">
                <div className="flex items-start gap-3">
                  <AlertTriangleIcon className="mt-0.5 h-5 w-5 shrink-0" />
                  <div className="min-w-0 space-y-1">
                    <h3 className="text-base font-semibold">
                      {t.locationCard.apiErrors[uiError.code].title}
                    </h3>
                    <p className="text-sm">{t.locationCard.apiErrors[uiError.code].body}</p>
                  </div>
                </div>
                {selectedArea && (
                  <Button size="sm" variant="outline" onClick={refreshCurrentLocation}>
                    {t.controls.retry}
                  </Button>
                )}
              </div>
            )}

            {/* No suitable nearby monitor within 25 km */}
            {!isLoading && !activeSnapshot && nearbyData && (
              <div className="mt-4 space-y-3 rounded-xl border border-[var(--vs-amber-border)] bg-[var(--vs-amber-bg)] p-4 text-[var(--vs-amber-text)]">
                <div className="flex items-start gap-3">
                  <AlertTriangleIcon className="mt-0.5 h-5 w-5 shrink-0" />
                  <div className="min-w-0 space-y-1">
                    <h3 className="text-base font-semibold">{t.today.noNearbyTitle}</h3>
                    <p className="text-sm">{t.today.noNearbyBody}</p>
                    <p className="pt-1 text-xs opacity-90">{nearbyData.selectionReason}</p>
                  </div>
                </div>
                <Button size="sm" variant="outline" onClick={focusSearchControl}>
                  {t.controls.changeLocation}
                </Button>
              </div>
            )}

            {/* Active live station snapshot */}
            {!isLoading && activeSnapshot && (
              <div className="mt-4 space-y-4">
                {activeSnapshot.freshness === "stale" && (
                  <div
                    role="alert"
                    className="flex items-start gap-2.5 rounded-lg border border-[var(--vs-red-border)] bg-[var(--vs-red-bg)] p-3 text-sm text-[var(--vs-red-text)]"
                  >
                    <AlertTriangleIcon className="mt-0.5 h-4 w-4 shrink-0" />
                    <div>
                      <p className="font-semibold">{t.today.staleWarningTitle}</p>
                      <p className="text-xs sm:text-sm">{t.today.staleWarningBody}</p>
                    </div>
                  </div>
                )}

                {activeSnapshot.freshness === "delayed" && (
                  <div className="flex items-start gap-2.5 rounded-lg border border-[var(--vs-amber-border)] bg-[var(--vs-amber-bg)] p-3 text-xs text-[var(--vs-amber-text)] sm:text-sm">
                    <InfoCircleIcon className="mt-0.5 h-4 w-4 shrink-0" />
                    <p>{t.today.delayedWarningBody}</p>
                  </div>
                )}

                {/* Official AQI Headline (or honest unavailable notice) */}
                <div className="rounded-xl border border-[var(--vs-border-strong)] bg-[var(--vs-surface-subtle)] p-4 sm:p-5">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div className="space-y-1">
                      <p className="text-xs font-semibold uppercase tracking-wide text-[var(--vs-text-muted)]">
                        {t.today.aqiLabel}
                      </p>
                      {activeSnapshot.officialAqi !== undefined &&
                      activeSnapshot.officialAqiCategory ? (
                        <div className="flex flex-wrap items-baseline gap-3">
                          <span className="text-4xl font-bold tracking-tight text-[var(--vs-text)]">
                            {activeSnapshot.officialAqi}
                          </span>
                          <span
                            className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold ${getAqiCategoryBadgeClass(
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
                      <p className="text-xs text-[var(--vs-text-secondary)]">
                        {activeSnapshot.officialAqi !== undefined
                          ? t.today.aqiCalculatedNote
                          : t.today.aqiUnavailableNote}
                      </p>
                    </div>

                    {activeSnapshot.dominantPollutant && (
                      <div className="rounded-lg border border-[var(--vs-border)] bg-[var(--vs-surface)] px-3 py-2 text-left sm:text-right">
                        <p className="text-[11px] font-medium text-[var(--vs-text-muted)]">
                          {t.today.dominantPollutantLabel}
                        </p>
                        <p className="text-base font-semibold text-[var(--vs-primary)]">
                          {formatPollutantCode(activeSnapshot.dominantPollutant)}
                        </p>
                      </div>
                    )}
                  </div>

                  <div className="mt-4 border-t border-[var(--vs-border)] pt-4">
                    <AqiScaleBar t={t} activeCategory={activeSnapshot.officialAqiCategory} />
                  </div>

                  <div className="mt-3 rounded-lg border border-[var(--vs-border)] bg-[var(--vs-surface)] px-3.5 py-2.5 text-xs">
                    {isCorePollutant(activeSnapshot.dominantPollutant) ? (
                      <p className="leading-relaxed text-[var(--vs-text-secondary)]">
                        <strong className="text-[var(--vs-text)]">
                          {t.today.dominantPollutantReasonTitle} (
                          {formatPollutantCode(activeSnapshot.dominantPollutant)}):
                        </strong>{" "}
                        {t.today.pollutantInfo[activeSnapshot.dominantPollutant].whyItMatters}
                      </p>
                    ) : (
                      <p className="leading-relaxed text-[var(--vs-text-muted)]">
                        {t.today.dominantPollutantUnavailableNote}
                      </p>
                    )}
                  </div>
                </div>

                {/* Mandatory Provenance Metadata */}
                <dl className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div className="rounded-lg border border-[var(--vs-border)] bg-[var(--vs-surface-subtle)]/70 px-3.5 py-2.5">
                    <dt className="text-xs font-medium text-[var(--vs-text-muted)]">
                      {t.today.stationLabel}
                    </dt>
                    <dd className="mt-0.5 text-sm font-medium text-[var(--vs-text)] break-words">
                      {activeSnapshot.station.name}
                      {(activeSnapshot.station.city || activeSnapshot.station.state) && (
                        <span className="block text-xs font-normal text-[var(--vs-text-secondary)]">
                          {[activeSnapshot.station.city, activeSnapshot.station.state]
                            .filter(Boolean)
                            .join(", ")}
                        </span>
                      )}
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

                <div className="flex flex-wrap items-center gap-2.5 pt-1">
                  <Button
                    size="sm"
                    variant="outline"
                    disabled={cooldownActive || isLoadingNearby}
                    onClick={refreshCurrentLocation}
                  >
                    {t.controls.refresh}
                  </Button>
                  <Button size="sm" variant="ghost" onClick={focusSearchControl}>
                    {t.controls.changeLocation}
                  </Button>
                </div>
              </div>
            )}
          </Card>

          {!isLoading && activeSnapshot && (
            <>
              <HealthPrecautionsCard
                t={t}
                aqi={activeSnapshot.officialAqi}
                category={activeSnapshot.officialAqiCategory}
                freshness={activeSnapshot.freshness}
              />
              <PollutantBreakdown t={t} snapshot={activeSnapshot} />
            </>
          )}

          {!isLoading && nearbyData && activeSnapshot && nearbyData.nearbyStations.length > 1 && (
            <StationComparisonList
              t={t}
              language={language}
              stations={nearbyData.nearbyStations}
              activeStationId={activeSnapshot.station.id}
              onSelectStation={selectAlternativeStation}
            />
          )}

          <Card subtle ariaLabelledBy="quick-links-heading">
            <h2 id="quick-links-heading" className="text-sm font-semibold text-[var(--vs-text)]">
              {t.today.quickLinksTitle}
            </h2>
            <div className="mt-3 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap">
              <Button
                variant="secondary"
                size="sm"
                onClick={() => onNavigate("indoor")}
                icon={<HomeAirIcon className="h-4 w-4 shrink-0" />}
              >
                {t.today.goToIndoor}
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => onNavigate("choices")}
                icon={<LeafChoiceIcon className="h-4 w-4 shrink-0" />}
              >
                {t.today.goToChoices}
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => onNavigate("learn")}
                icon={<BookOpenIcon className="h-4 w-4 shrink-0" />}
              >
                {t.today.goToLearn}
              </Button>
            </div>
          </Card>
        </div>

        {/* Smart Air Day Planner Shell (Deterministic Rules in Phase 6) */}
        <div className="lg:col-span-5">
          <Card ariaLabelledBy="planner-heading" className="h-full">
            <div className="space-y-1.5">
              <h2 id="planner-heading" className="text-lg font-semibold text-[var(--vs-text)]">
                {t.today.plannerTitle}
              </h2>
              <p className="text-sm text-[var(--vs-text-secondary)]">{t.today.plannerSubtitle}</p>
            </div>

            <div className="mt-3 rounded-lg border border-[var(--vs-amber-border)] bg-[var(--vs-amber-bg)] p-3 text-xs text-[var(--vs-amber-text)]">
              {t.today.plannerNotice}
            </div>

            <ul className="mt-4 space-y-3">
              {t.today.plannerCategories.map((item) => (
                <li
                  key={item.id}
                  className="rounded-lg border border-[var(--vs-border)] bg-[var(--vs-surface-subtle)]/60 p-3.5"
                >
                  <h3 className="text-sm font-semibold text-[var(--vs-text)]">{item.title}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-[var(--vs-text-secondary)]">
                    {item.detail}
                  </p>
                  {item.caveat && (
                    <p className="mt-2 text-[11px] font-medium text-[var(--vs-text-muted)]">
                      {item.caveat}
                    </p>
                  )}
                </li>
              ))}
            </ul>
          </Card>
        </div>
      </div>
    </div>
  );
}
