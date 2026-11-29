import type { TranslationDictionary } from "../../i18n/types";
import type { IndoorSourceId } from "../../types/indoor";
import { Card } from "../common/Card";
import { HomeAirIcon, InfoCircleIcon } from "../common/Icons";

interface IndoorSourcesSectionProps {
  t: TranslationDictionary;
  sources: IndoorSourceId[];
  hasParticulateDominance: boolean;
}

export function IndoorSourcesSection({
  t,
  sources,
  hasParticulateDominance,
}: IndoorSourcesSectionProps) {
  const { coach } = t.indoor;

  return (
    <section aria-labelledby="indoor-sources-heading" className="space-y-3">
      <div>
        <h2 id="indoor-sources-heading" className="text-lg font-semibold text-[var(--vs-text)]">
          {coach.sourcesTitle}
        </h2>
        <p className="mt-0.5 text-sm text-[var(--vs-text-secondary)]">{coach.sourcesSubtitle}</p>
      </div>

      {hasParticulateDominance && (
        <div className="flex items-start gap-2 rounded-lg border border-[var(--vs-amber-border)] bg-[var(--vs-amber-bg)] p-3 text-xs text-[var(--vs-amber-text)] sm:text-sm">
          <InfoCircleIcon className="mt-0.5 h-4 w-4 shrink-0" />
          <p>{coach.particulateContextNote}</p>
        </div>
      )}

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {sources.map((sourceId) => {
          const item = coach.sources[sourceId];
          return (
            <Card key={sourceId} as="article">
              <div className="flex items-start gap-3">
                <span
                  aria-hidden="true"
                  className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[var(--vs-primary-soft)] text-[var(--vs-primary)]"
                >
                  <HomeAirIcon className="h-4 w-4" />
                </span>
                <div className="min-w-0 space-y-2">
                  <h3 className="text-sm font-semibold text-[var(--vs-text)] sm:text-base">
                    {item.title}
                  </h3>
                  <p className="text-xs leading-relaxed text-[var(--vs-text-secondary)]">
                    <strong className="text-[var(--vs-text)]">{coach.sourceImpactLabel}:</strong>{" "}
                    {item.impact}
                  </p>
                  <p className="text-xs leading-relaxed text-[var(--vs-text-secondary)]">
                    <strong className="text-[var(--vs-primary)]">{coach.sourceActionLabel}:</strong>{" "}
                    {item.action}
                  </p>
                </div>
              </div>
            </Card>
          );
        })}
      </div>
    </section>
  );
}
