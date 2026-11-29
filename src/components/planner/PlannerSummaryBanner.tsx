import type { Language, TranslationDictionary } from "../../i18n/types";
import {
  formatDistanceKm,
  formatObservedTimestamp,
  formatPollutantCode,
  getAqiCategoryBadgeClass,
} from "../../lib/format/airFormat";
import type { DailyPlannerPlan } from "../../types/planner";
import { AlertTriangleIcon, CheckCircleIcon, InfoCircleIcon } from "../common/Icons";
import { StatusBadge, type StatusTone } from "../common/StatusBadge";

interface PlannerSummaryBannerProps {
  t: TranslationDictionary;
  language: Language;
  plan: DailyPlannerPlan;
}

const priorityContainerStyles: Record<StatusTone, string> = {
  ok: "border-[var(--vs-primary-soft-border)] bg-[var(--vs-primary-soft)]/70 text-[var(--vs-text)]",
  caution: "border-[var(--vs-amber-border)] bg-[var(--vs-amber-bg)] text-[var(--vs-amber-text)]",
  danger: "border-[var(--vs-red-border)] bg-[var(--vs-red-bg)] text-[var(--vs-red-text)]",
  neutral:
    "border-[var(--vs-neutral-border)] bg-[var(--vs-neutral-bg)] text-[var(--vs-neutral-text)]",
  info: "border-[var(--vs-primary-soft-border)] bg-[var(--vs-primary-soft)]/70 text-[var(--vs-text)]",
};

function renderPriorityIcon(tone: StatusTone) {
  switch (tone) {
    case "ok":
      return <CheckCircleIcon className="mt-0.5 h-5 w-5 shrink-0 text-[var(--vs-primary)]" />;
    case "caution":
    case "danger":
      return <AlertTriangleIcon className="mt-0.5 h-5 w-5 shrink-0" />;
    default:
      return <InfoCircleIcon className="mt-0.5 h-5 w-5 shrink-0 text-[var(--vs-primary)]" />;
  }
}

export function PlannerSummaryBanner({ t, language, plan }: PlannerSummaryBannerProps) {
  const priority = t.today.planner.priorities[plan.priorityKey];
  const { summary } = plan;

  return (
    <div className="space-y-3">
      {/* Top Priority Recommendation Visible First */}
      <div
        role={plan.priorityTone === "danger" ? "alert" : "status"}
        className={`rounded-xl border p-3.5 ${priorityContainerStyles[plan.priorityTone]}`}
      >
        <div className="flex items-start gap-2.5">
          {renderPriorityIcon(plan.priorityTone)}
          <div className="min-w-0 space-y-1">
            <p className="text-sm font-semibold leading-snug">{priority.headline}</p>
            <p className="text-xs leading-relaxed opacity-95">{priority.summary}</p>
          </div>
        </div>
      </div>

      {/* Section A: Today's Air-Quality Summary */}
      <section
        aria-labelledby="planner-summary-heading"
        className="rounded-xl border border-[var(--vs-border)] bg-[var(--vs-surface-subtle)]/75 p-3.5"
      >
        <h3
          id="planner-summary-heading"
          className="text-xs font-semibold uppercase tracking-wide text-[var(--vs-text-muted)]"
        >
          {t.today.planner.summaryTitle}
        </h3>

        {!summary ? (
          <div className="mt-2 space-y-1">
            <p className="text-sm font-semibold text-[var(--vs-text)]">
              {t.today.planner.noStationTitle}
            </p>
            <p className="text-xs leading-relaxed text-[var(--vs-text-secondary)]">
              {t.today.planner.noStationBody}
            </p>
          </div>
        ) : (
          <div className="mt-2.5 space-y-3">
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div className="min-w-0">
                <p className="text-sm font-semibold text-[var(--vs-text)] break-words">
                  {summary.stationName}
                </p>
                {(summary.city || summary.distanceKm !== undefined) && (
                  <p className="text-xs text-[var(--vs-text-secondary)]">
                    {[
                      summary.city,
                      summary.distanceKm !== undefined
                        ? formatDistanceKm(summary.distanceKm, language)
                        : undefined,
                    ]
                      .filter(Boolean)
                      .join(" • ")}
                  </p>
                )}
              </div>

              {summary.officialAqi !== undefined && summary.officialAqiCategory ? (
                <div className="flex items-center gap-2">
                  <span className="text-xl font-bold text-[var(--vs-text)]">
                    {summary.officialAqi}
                  </span>
                  <span
                    className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${getAqiCategoryBadgeClass(
                      summary.officialAqiCategory
                    )}`}
                  >
                    {t.today.aqiCategories[summary.officialAqiCategory]}
                  </span>
                </div>
              ) : (
                <StatusBadge tone="neutral" label={t.today.confidenceLabels.limited_data} />
              )}
            </div>

            <dl className="grid grid-cols-1 gap-2 text-xs sm:grid-cols-2">
              <div className="rounded-lg border border-[var(--vs-border)] bg-[var(--vs-surface)] px-2.5 py-2">
                <dt className="text-[11px] text-[var(--vs-text-muted)]">
                  {t.today.freshnessLabel}
                </dt>
                <dd className="mt-0.5 font-medium text-[var(--vs-text)]">
                  {t.today.freshnessLabels[summary.freshness]}
                </dd>
              </div>
              <div className="rounded-lg border border-[var(--vs-border)] bg-[var(--vs-surface)] px-2.5 py-2">
                <dt className="text-[11px] text-[var(--vs-text-muted)]">{t.today.observedLabel}</dt>
                <dd className="mt-0.5 font-medium text-[var(--vs-text)]">
                  {formatObservedTimestamp(summary.observedAt, language)}
                </dd>
              </div>
            </dl>

            {summary.dominantPollutant && (
              <p className="text-xs text-[var(--vs-text-secondary)]">
                <strong className="text-[var(--vs-text)]">{t.today.dominantPollutantLabel}:</strong>{" "}
                {formatPollutantCode(summary.dominantPollutant)}
              </p>
            )}

            {plan.isStale && (
              <p className="rounded-lg border border-[var(--vs-red-border)] bg-[var(--vs-red-bg)] px-3 py-2 text-xs text-[var(--vs-red-text)]">
                {t.today.planner.staleAlert}
              </p>
            )}

            {!plan.isStale && plan.isDelayed && (
              <p className="rounded-lg border border-[var(--vs-amber-border)] bg-[var(--vs-amber-bg)] px-3 py-2 text-xs text-[var(--vs-amber-text)]">
                {t.today.planner.delayedAlert}
              </p>
            )}

            {summary.officialAqi === undefined && (
              <p className="rounded-lg border border-[var(--vs-amber-border)] bg-[var(--vs-amber-bg)] px-3 py-2 text-xs text-[var(--vs-amber-text)]">
                {t.today.planner.unavailableAqiAlert}
              </p>
            )}

            {summary.officialAqi !== undefined && plan.missingCorePollutants && (
              <p className="text-[11px] text-[var(--vs-text-muted)]">
                {t.today.planner.missingCorePollutantsNote}
              </p>
            )}

            {summary.officialAqi !== undefined &&
              !plan.missingCorePollutants &&
              plan.partialPollutantReport && (
                <p className="text-[11px] text-[var(--vs-text-muted)]">
                  {t.today.planner.partialPollutantsNote}
                </p>
              )}
          </div>
        )}
      </section>
    </div>
  );
}
