import { useState, type FormEvent, type RefObject } from "react";
import type {
  LocationUiError,
  SelectedLocationLabel,
} from "../../features/air-data/useAirLocation";
import type { Language, TranslationDictionary } from "../../i18n/types";
import type { Freshness, LocationSearchItem } from "../../types/air";
import { Button } from "../common/Button";
import { Card } from "../common/Card";
import { AlertTriangleIcon, InfoCircleIcon, LocationPinIcon, SearchIcon } from "../common/Icons";
import { StatusBadge, type StatusTone } from "../common/StatusBadge";

interface LocationControlProps {
  t: TranslationDictionary;
  language: Language;
  selectedArea: SelectedLocationLabel | null;
  isLocating: boolean;
  isLoadingNearby: boolean;
  isSearching: boolean;
  searchResults: LocationSearchItem[] | null;
  lastSearchQuery: string;
  uiError: LocationUiError;
  canRetryError?: boolean;
  onRetryError?: () => void;
  compact?: boolean;
  searchInputRef?: RefObject<HTMLInputElement | null>;
  onUseMyLocation: () => void;
  onSubmitSearch: (query: string) => void;
  onSelectSearchResult: (item: LocationSearchItem) => void;
  onClearSearchResults: () => void;
}

function freshnessToTone(freshness?: Freshness): StatusTone {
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

export function LocationControl({
  t,
  selectedArea,
  isLocating,
  isLoadingNearby,
  isSearching,
  searchResults,
  lastSearchQuery,
  uiError,
  canRetryError = false,
  onRetryError,
  compact = false,
  searchInputRef,
  onUseMyLocation,
  onSubmitSearch,
  onSelectSearchResult,
  onClearSearchResults,
}: LocationControlProps) {
  const [searchQuery, setSearchQuery] = useState("");

  const handleSearchSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onSubmitSearch(searchQuery);
  };

  let errorBanner: { title: string; body: string } | null = null;
  if (uiError.kind === "geo") {
    errorBanner = t.locationCard.geoErrors[uiError.reason];
  } else if (uiError.kind === "api") {
    errorBanner = t.locationCard.apiErrors[uiError.code];
  } else if (uiError.kind === "search_short") {
    errorBanner = {
      title: t.controls.searchLabel,
      body: t.locationCard.searchShortWarning,
    };
  }

  const controlsContent = (
    <>
      {compact ? (
        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-[var(--vs-border)] bg-[var(--vs-surface-subtle)] px-3 py-2 text-xs">
            <span className="font-medium text-[var(--vs-text-muted)]">
              {t.locationCard.currentSelectionLabel}:
            </span>
            <span className="font-medium text-[var(--vs-text)] break-words">
              {selectedArea ? selectedArea.label : t.locationCard.notSelectedYet}
            </span>
          </div>

          <div className="flex flex-col gap-2.5 sm:flex-row">
            <Button
              variant="primary"
              onClick={onUseMyLocation}
              disabled={isLocating || isLoadingNearby}
              icon={<LocationPinIcon className="h-4 w-4 shrink-0" />}
              className="shrink-0 sm:w-auto"
            >
              {isLocating ? t.controls.locating : t.controls.useMyLocation}
            </Button>

            <form onSubmit={handleSearchSubmit} className="flex flex-1 flex-col gap-2 sm:flex-row">
              <label htmlFor="city-area-search" className="sr-only">
                {t.controls.searchLabel}
              </label>
              <div className="relative min-w-0 flex-1">
                <SearchIcon className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[var(--vs-text-muted)]" />
                <input
                  ref={searchInputRef}
                  id="city-area-search"
                  type="search"
                  enterKeyHint="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={t.controls.searchPlaceholder}
                  className="min-h-[44px] w-full rounded-lg border border-[var(--vs-border-strong)] bg-[var(--vs-surface)] py-2 pr-3 pl-9 text-sm text-[var(--vs-text)] placeholder:text-[var(--vs-text-muted)]"
                />
              </div>
              <Button
                type="submit"
                variant="outline"
                disabled={isSearching || isLoadingNearby}
                className="shrink-0 sm:w-auto"
              >
                {isSearching ? t.controls.searching : t.controls.searchButton}
              </Button>
            </form>
          </div>

          <p className="text-xs text-[var(--vs-text-muted)]">{t.locationCard.privacyNote}</p>
        </div>
      ) : (
        <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between lg:gap-8">
          <div className="min-w-0 flex-1 space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <StatusBadge tone="info" label={t.locationCard.eyebrow} />
            </div>
            <h2
              id="location-heading"
              className="text-lg font-semibold tracking-tight text-[var(--vs-text)] sm:text-xl"
            >
              {t.locationCard.title}
            </h2>
            <p className="max-w-2xl text-sm text-[var(--vs-text-secondary)]">
              {t.locationCard.subtitle}
            </p>
            <p className="text-xs text-[var(--vs-text-muted)]">{t.locationCard.privacyNote}</p>
          </div>

          <div className="w-full shrink-0 space-y-3 lg:w-[410px]">
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-[var(--vs-border)] bg-[var(--vs-surface-subtle)] px-3 py-2 text-xs">
              <span className="font-medium text-[var(--vs-text-muted)]">
                {t.locationCard.currentSelectionLabel}:
              </span>
              <span className="font-medium text-[var(--vs-text)] break-words">
                {selectedArea ? selectedArea.label : t.locationCard.notSelectedYet}
              </span>
            </div>

            <div className="flex flex-col gap-2.5">
              <Button
                variant="primary"
                onClick={onUseMyLocation}
                disabled={isLocating || isLoadingNearby}
                icon={<LocationPinIcon className="h-4 w-4 shrink-0" />}
                className="w-full"
              >
                {isLocating ? t.controls.locating : t.controls.useMyLocation}
              </Button>

              <form onSubmit={handleSearchSubmit} className="flex flex-col gap-2 sm:flex-row">
                <label htmlFor="city-area-search" className="sr-only">
                  {t.controls.searchLabel}
                </label>
                <div className="relative min-w-0 flex-1">
                  <SearchIcon className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[var(--vs-text-muted)]" />
                  <input
                    ref={searchInputRef}
                    id="city-area-search"
                    type="search"
                    enterKeyHint="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder={t.controls.searchPlaceholder}
                    className="min-h-[44px] w-full rounded-lg border border-[var(--vs-border-strong)] bg-[var(--vs-surface)] py-2 pr-3 pl-9 text-sm text-[var(--vs-text)] placeholder:text-[var(--vs-text-muted)]"
                  />
                </div>
                <Button
                  type="submit"
                  variant="outline"
                  disabled={isSearching || isLoadingNearby}
                  className="shrink-0 sm:w-auto"
                >
                  {isSearching ? t.controls.searching : t.controls.searchButton}
                </Button>
              </form>
            </div>
          </div>
        </div>
      )}

      {errorBanner && (
        <div
          role="alert"
          className="mt-4 flex flex-wrap items-start justify-between gap-3 rounded-lg border border-[var(--vs-amber-border)] bg-[var(--vs-amber-bg)] p-3 text-sm text-[var(--vs-amber-text)]"
        >
          <div className="flex min-w-0 flex-1 items-start gap-2.5">
            <AlertTriangleIcon className="mt-0.5 h-4 w-4 shrink-0" />
            <div className="min-w-0 space-y-0.5">
              <p className="font-semibold">{errorBanner.title}</p>
              <p>{errorBanner.body}</p>
            </div>
          </div>
          {canRetryError && onRetryError && (
            <Button
              size="sm"
              variant="outline"
              onClick={onRetryError}
              disabled={isLocating || isLoadingNearby || isSearching}
              className="shrink-0"
            >
              {t.controls.retry}
            </Button>
          )}
        </div>
      )}

      {searchResults !== null && (
        <div
          aria-live="polite"
          className="mt-4 rounded-xl border border-[var(--vs-border-strong)] bg-[var(--vs-surface-subtle)] p-3.5 sm:p-4"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-xs font-semibold uppercase tracking-wide text-[var(--vs-text-muted)]">
              {searchResults.length > 0
                ? `${t.locationCard.searchResultsTitle} (${searchResults.length})`
                : `${t.locationCard.searchNoResultsTitle}: "${lastSearchQuery}"`}
            </p>
            <button
              type="button"
              onClick={onClearSearchResults}
              className="min-h-[44px] cursor-pointer rounded-md px-3 text-xs font-medium text-[var(--vs-text-secondary)] hover:bg-[var(--vs-surface)] hover:text-[var(--vs-text)] sm:min-h-[36px] sm:px-2"
            >
              {t.a11y.closeDialog}
            </button>
          </div>

          {searchResults.length === 0 ? (
            <div className="mt-2 flex items-start gap-2 text-sm text-[var(--vs-text-secondary)]">
              <InfoCircleIcon className="mt-0.5 h-4 w-4 shrink-0 text-[var(--vs-primary)]" />
              <p>{t.locationCard.searchNoResultsBody}</p>
            </div>
          ) : (
            <ul className="mt-3 grid gap-2 sm:grid-cols-2">
              {searchResults.map((item) => {
                const subLocation = [item.city, item.state].filter(Boolean).join(", ");
                const freshnessLabel = item.freshness
                  ? t.today.freshnessLabels[item.freshness]
                  : t.today.freshnessLabels.unknown;
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => onSelectSearchResult(item)}
                      className="flex min-h-[48px] w-full cursor-pointer items-start justify-between gap-3 rounded-lg border border-[var(--vs-border)] bg-[var(--vs-surface)] p-3 text-left transition-colors hover:border-[var(--vs-primary)] hover:bg-[var(--vs-primary-soft)]/35"
                    >
                      <div className="min-w-0 space-y-0.5">
                        <p className="text-sm font-semibold text-[var(--vs-text)] break-words">
                          {item.stationName}
                        </p>
                        {subLocation && (
                          <p className="text-xs text-[var(--vs-text-secondary)]">{subLocation}</p>
                        )}
                        <p className="text-[11px] text-[var(--vs-text-muted)]">
                          {item.sourceLabel}
                        </p>
                      </div>
                      <StatusBadge
                        tone={freshnessToTone(item.freshness)}
                        label={freshnessLabel}
                        className="shrink-0"
                      />
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      )}
    </>
  );

  if (compact) {
    return <div>{controlsContent}</div>;
  }

  return <Card ariaLabelledBy="location-heading">{controlsContent}</Card>;
}
