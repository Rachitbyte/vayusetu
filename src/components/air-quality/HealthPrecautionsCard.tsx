import type { TranslationDictionary } from "../../i18n/types";
import { getAqiCategoryBadgeClass } from "../../lib/format/airFormat";
import type { Freshness, IndianAqiCategory } from "../../types/air";
import { Card } from "../common/Card";
import { AlertTriangleIcon, CheckCircleIcon, InfoCircleIcon } from "../common/Icons";

interface HealthPrecautionsCardProps {
  t: TranslationDictionary;
  aqi?: number;
  category?: IndianAqiCategory;
  freshness: Freshness;
}

export function HealthPrecautionsCard({ t, aqi, category, freshness }: HealthPrecautionsCardProps) {
  const guidance = aqi !== undefined && category ? t.today.precautions.byCategory[category] : null;

  return (
    <Card ariaLabelledBy="health-precautions-heading">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <h3
            id="health-precautions-heading"
            className="text-base font-semibold text-[var(--vs-text)]"
          >
            {t.today.precautions.title}
          </h3>
          <p className="mt-0.5 text-xs text-[var(--vs-text-secondary)]">
            {t.today.precautions.subtitle}
          </p>
        </div>

        {category && aqi !== undefined && (
          <span
            className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold ${getAqiCategoryBadgeClass(
              category
            )}`}
          >
            {t.today.aqiCategories[category]} ({aqi})
          </span>
        )}
      </div>

      {freshness === "stale" && (
        <div
          role="alert"
          className="mt-3 flex items-start gap-2 rounded-lg border border-[var(--vs-red-border)] bg-[var(--vs-red-bg)] p-3 text-xs text-[var(--vs-red-text)]"
        >
          <AlertTriangleIcon className="mt-0.5 h-4 w-4 shrink-0" />
          <p>{t.today.precautions.staleNote}</p>
        </div>
      )}

      {guidance ? (
        <div className="mt-3 space-y-2.5">
          <p className="text-sm font-semibold text-[var(--vs-text)]">{guidance.headline}</p>
          <ul className="space-y-2">
            {guidance.steps.map((step) => (
              <li
                key={step}
                className="flex items-start gap-2 text-xs leading-relaxed text-[var(--vs-text-secondary)] sm:text-sm"
              >
                <CheckCircleIcon className="mt-0.5 h-4 w-4 shrink-0 text-[var(--vs-primary)]" />
                <span>{step}</span>
              </li>
            ))}
          </ul>
        </div>
      ) : (
        <div className="mt-3 rounded-lg border border-[var(--vs-amber-border)] bg-[var(--vs-amber-bg)] p-3.5 text-[var(--vs-amber-text)]">
          <div className="flex items-start gap-2">
            <AlertTriangleIcon className="mt-0.5 h-4 w-4 shrink-0" />
            <div className="space-y-1">
              <p className="text-xs font-semibold sm:text-sm">
                {t.today.precautions.unavailableTitle}
              </p>
              <p className="text-xs leading-relaxed">{t.today.precautions.unavailableBody}</p>
            </div>
          </div>
        </div>
      )}

      <div className="mt-4 space-y-1.5 border-t border-[var(--vs-border)] pt-3 text-[11px] leading-relaxed text-[var(--vs-text-muted)]">
        <p className="flex items-start gap-1.5">
          <InfoCircleIcon className="mt-0.5 h-3.5 w-3.5 shrink-0" />
          <span>{t.today.precautions.nonMedicalNote}</span>
        </p>
        <p className="flex items-start gap-1.5">
          <InfoCircleIcon className="mt-0.5 h-3.5 w-3.5 shrink-0" />
          <span>{t.today.precautions.limitationNote}</span>
        </p>
      </div>
    </Card>
  );
}
