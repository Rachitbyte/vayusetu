import { useState, type FormEvent } from "react";
import type { TranslationDictionary } from "../../i18n/types";
import { Button } from "../common/Button";
import { Card } from "../common/Card";
import { InfoCircleIcon, LocationPinIcon, SearchIcon } from "../common/Icons";
import { StatusBadge } from "../common/StatusBadge";

interface LocationControlProps {
  t: TranslationDictionary;
}

type InteractionNotice =
  | { type: "none" }
  | { type: "location_pending" }
  | { type: "search_pending"; query: string }
  | { type: "search_empty" };

export function LocationControl({ t }: LocationControlProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [notice, setNotice] = useState<InteractionNotice>({ type: "none" });

  const handleUseLocation = () => {
    // Phase 1 intentionally avoids requesting live geolocation or returning mock stations.
    setNotice({ type: "location_pending" });
  };

  const handleSearchSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = searchQuery.trim();
    if (!trimmed) {
      setNotice({ type: "search_empty" });
      return;
    }
    setNotice({ type: "search_pending", query: trimmed });
  };

  return (
    <Card ariaLabelledBy="location-heading">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between lg:gap-8">
        <div className="min-w-0 flex-1 space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            <StatusBadge tone="info" label={t.locationCard.eyebrow} />
          </div>
          <h1
            id="location-heading"
            className="text-xl font-semibold tracking-tight text-[var(--vs-text)] sm:text-2xl"
          >
            {t.locationCard.title}
          </h1>
          <p className="max-w-2xl text-sm text-[var(--vs-text-secondary)]">
            {t.locationCard.subtitle}
          </p>
          <p className="text-xs text-[var(--vs-text-muted)]">{t.locationCard.privacyNote}</p>
        </div>

        <div className="w-full shrink-0 space-y-3 lg:w-[400px]">
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-[var(--vs-border)] bg-[var(--vs-surface-subtle)] px-3 py-2 text-xs">
            <span className="font-medium text-[var(--vs-text-muted)]">
              {t.locationCard.currentSelectionLabel}:
            </span>
            <span className="text-[var(--vs-text-secondary)]">{t.locationCard.notSelectedYet}</span>
          </div>

          <div className="flex flex-col gap-2.5">
            <Button
              variant="primary"
              onClick={handleUseLocation}
              icon={<LocationPinIcon className="h-4 w-4 shrink-0" />}
              className="w-full"
            >
              {t.controls.useMyLocation}
            </Button>

            <form onSubmit={handleSearchSubmit} className="flex flex-col gap-2 sm:flex-row">
              <label htmlFor="city-area-search" className="sr-only">
                {t.controls.searchLabel}
              </label>
              <div className="relative min-w-0 flex-1">
                <SearchIcon className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[var(--vs-text-muted)]" />
                <input
                  id="city-area-search"
                  type="search"
                  enterKeyHint="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={t.controls.searchPlaceholder}
                  className="min-h-[44px] w-full rounded-lg border border-[var(--vs-border-strong)] bg-[var(--vs-surface)] py-2 pr-3 pl-9 text-sm text-[var(--vs-text)] placeholder:text-[var(--vs-text-muted)]"
                />
              </div>
              <Button type="submit" variant="outline" className="shrink-0 sm:w-auto">
                {t.controls.searchButton}
              </Button>
            </form>
          </div>
        </div>
      </div>

      {notice.type !== "none" && (
        <div
          role="status"
          aria-live="polite"
          className="mt-4 flex items-start gap-2.5 rounded-lg border border-[var(--vs-amber-border)] bg-[var(--vs-amber-bg)] p-3 text-sm text-[var(--vs-amber-text)]"
        >
          <InfoCircleIcon className="mt-0.5 h-4 w-4 shrink-0" />
          <div className="min-w-0 space-y-0.5">
            <p className="font-semibold">{t.locationCard.pendingTitle}</p>
            {notice.type === "location_pending" && <p>{t.locationCard.pendingLocationClick}</p>}
            {notice.type === "search_pending" && (
              <p>
                {t.locationCard.pendingSearchSubmit} ({notice.query})
              </p>
            )}
            {notice.type === "search_empty" && <p>{t.locationCard.emptySearchWarning}</p>}
          </div>
        </div>
      )}
    </Card>
  );
}
