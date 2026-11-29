import type { Language, TranslationDictionary } from "../../i18n/types";
import {
  formatDistanceKm,
  formatObservedTimestamp,
  formatPollutantCode,
  getAqiCategoryBadgeClass,
} from "../../lib/format/airFormat";
import type { AirQualitySnapshot, Freshness } from "../../types/air";
import { Button } from "../common/Button";
import { Card } from "../common/Card";
import { StatusBadge, type StatusTone } from "../common/StatusBadge";

interface StationComparisonListProps {
  t: TranslationDictionary;
  language: Language;
  stations: AirQualitySnapshot[];
  activeStationId: string;
  onSelectStation: (stationId: string) => void;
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

export function StationComparisonList({
  t,
  language,
  stations,
  activeStationId,
  onSelectStation,
}: StationComparisonListProps) {
  if (stations.length <= 1) return null;

  return (
    <Card ariaLabelledBy="nearby-alternatives-heading">
      <div className="space-y-1">
        <h2
          id="nearby-alternatives-heading"
          className="text-base font-semibold text-[var(--vs-text)] sm:text-lg"
        >
          {t.today.alternativesTitle} ({stations.length})
        </h2>
        <p className="text-xs text-[var(--vs-text-secondary)] sm:text-sm">
          {t.today.alternativesSubtitle}
        </p>
      </div>

      {/* Mobile stacked cards (< md) */}
      <ul className="mt-4 space-y-3 md:hidden">
        {stations.map((snap) => {
          const isSelected = snap.station.id === activeStationId;
          const catLabel = snap.officialAqiCategory
            ? t.today.aqiCategories[snap.officialAqiCategory]
            : null;
          return (
            <li
              key={snap.station.id}
              className={`rounded-lg border p-3.5 ${
                isSelected
                  ? "border-[var(--vs-primary)] bg-[var(--vs-primary-soft)]/35"
                  : "border-[var(--vs-border)] bg-[var(--vs-surface-subtle)]/60"
              }`}
            >
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-[var(--vs-text)] break-words">
                    {snap.station.name}
                  </p>
                  <p className="mt-0.5 text-xs text-[var(--vs-text-muted)]">
                    {formatDistanceKm(snap.station.distanceKm, language)} ·{" "}
                    {formatObservedTimestamp(snap.observedAt, language)}
                  </p>
                </div>
                <StatusBadge
                  tone={freshnessToTone(snap.freshness)}
                  label={t.today.freshnessLabels[snap.freshness]}
                />
              </div>

              <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  {snap.officialAqi !== undefined && catLabel ? (
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-semibold ${getAqiCategoryBadgeClass(
                        snap.officialAqiCategory
                      )}`}
                    >
                      <span>AQI {snap.officialAqi}</span>
                      <span>· {catLabel}</span>
                    </span>
                  ) : (
                    <span className="text-xs text-[var(--vs-text-muted)]">
                      {t.today.confidenceLabels.limited_data}
                    </span>
                  )}
                  {snap.dominantPollutant && (
                    <span className="text-xs text-[var(--vs-text-secondary)]">
                      {formatPollutantCode(snap.dominantPollutant)}
                    </span>
                  )}
                </div>

                <Button
                  size="sm"
                  variant={isSelected ? "secondary" : "outline"}
                  disabled={isSelected}
                  onClick={() => onSelectStation(snap.station.id)}
                >
                  {isSelected ? t.controls.selectedStation : t.controls.selectStation}
                </Button>
              </div>
            </li>
          );
        })}
      </ul>

      {/* Tablet & Desktop table (md+) */}
      <div className="mt-4 hidden overflow-x-auto md:block">
        <table className="w-full border-collapse text-left text-xs sm:text-sm">
          <thead>
            <tr className="border-b border-[var(--vs-border-strong)] text-xs font-semibold uppercase tracking-wide text-[var(--vs-text-muted)]">
              <th className="py-2 pr-3">{t.today.stationLabel}</th>
              <th className="py-2 pr-3">{t.today.distanceLabel}</th>
              <th className="py-2 pr-3">AQI</th>
              <th className="py-2 pr-3">{t.today.freshnessLabel}</th>
              <th className="py-2 pr-3">{t.today.observedLabel}</th>
              <th className="py-2 text-right">
                <span className="sr-only">{t.controls.selectStation}</span>
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--vs-border)]">
            {stations.map((snap) => {
              const isSelected = snap.station.id === activeStationId;
              const catLabel = snap.officialAqiCategory
                ? t.today.aqiCategories[snap.officialAqiCategory]
                : null;
              return (
                <tr
                  key={snap.station.id}
                  className={isSelected ? "bg-[var(--vs-primary-soft)]/30" : ""}
                >
                  <td className="py-2.5 pr-3 font-medium text-[var(--vs-text)]">
                    <span className="block">{snap.station.name}</span>
                    <span className="text-[11px] text-[var(--vs-text-muted)]">
                      {snap.sourceLabel}
                    </span>
                  </td>
                  <td className="py-2.5 pr-3 whitespace-nowrap text-[var(--vs-text-secondary)]">
                    {formatDistanceKm(snap.station.distanceKm, language)}
                  </td>
                  <td className="py-2.5 pr-3 whitespace-nowrap">
                    {snap.officialAqi !== undefined && catLabel ? (
                      <span
                        className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-xs font-semibold ${getAqiCategoryBadgeClass(
                          snap.officialAqiCategory
                        )}`}
                      >
                        {snap.officialAqi} · {catLabel}
                      </span>
                    ) : (
                      <span className="text-xs text-[var(--vs-text-muted)]">—</span>
                    )}
                  </td>
                  <td className="py-2.5 pr-3 whitespace-nowrap">
                    <StatusBadge
                      tone={freshnessToTone(snap.freshness)}
                      label={t.today.freshnessLabels[snap.freshness]}
                    />
                  </td>
                  <td className="py-2.5 pr-3 whitespace-nowrap text-xs text-[var(--vs-text-secondary)]">
                    {formatObservedTimestamp(snap.observedAt, language)}
                  </td>
                  <td className="py-2.5 text-right whitespace-nowrap">
                    <Button
                      size="sm"
                      variant={isSelected ? "secondary" : "outline"}
                      disabled={isSelected}
                      onClick={() => onSelectStation(snap.station.id)}
                    >
                      {isSelected ? t.controls.selectedStation : t.controls.selectStation}
                    </Button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </Card>
  );
}
