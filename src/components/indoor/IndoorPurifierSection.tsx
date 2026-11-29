import type { TranslationDictionary } from "../../i18n/types";
import type { IndoorPurifierTopicId } from "../../types/indoor";
import { Card } from "../common/Card";
import { AlertTriangleIcon, CheckCircleIcon, InfoCircleIcon } from "../common/Icons";

interface IndoorPurifierSectionProps {
  t: TranslationDictionary;
  topics: IndoorPurifierTopicId[];
}

export function IndoorPurifierSection({ t, topics }: IndoorPurifierSectionProps) {
  const { coach } = t.indoor;

  return (
    <section aria-labelledby="indoor-purifier-heading" className="space-y-3">
      <div>
        <h2 id="indoor-purifier-heading" className="text-lg font-semibold text-[var(--vs-text)]">
          {coach.purifierTitle}
        </h2>
        <p className="mt-0.5 text-sm text-[var(--vs-text-secondary)]">{coach.purifierSubtitle}</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {topics.map((topicId) => {
          const item = coach.purifiers[topicId];
          const isSafetyWarning = topicId === "ozone_avoidance" || topicId === "houseplant_reality";

          return (
            <Card key={topicId} as="article" subtle={isSafetyWarning}>
              <div className="flex items-start gap-3">
                {isSafetyWarning ? (
                  <AlertTriangleIcon className="mt-0.5 h-5 w-5 shrink-0 text-[var(--vs-amber-text)]" />
                ) : (
                  <CheckCircleIcon className="mt-0.5 h-5 w-5 shrink-0 text-[var(--vs-primary)]" />
                )}
                <div className="min-w-0 space-y-1.5">
                  <h3 className="text-sm font-semibold text-[var(--vs-text)] sm:text-base">
                    {item.title}
                  </h3>
                  <p className="text-xs leading-relaxed text-[var(--vs-text-secondary)] sm:text-sm">
                    {item.detail}
                  </p>
                  <p className="pt-1 text-xs font-medium leading-relaxed text-[var(--vs-text-muted)]">
                    {item.caveat}
                  </p>
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      <p className="flex items-start gap-1.5 text-xs text-[var(--vs-text-muted)]">
        <InfoCircleIcon className="mt-0.5 h-3.5 w-3.5 shrink-0" />
        <span>{coach.purifierMedicalNote}</span>
      </p>
    </section>
  );
}
