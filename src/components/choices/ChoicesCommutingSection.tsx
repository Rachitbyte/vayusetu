import type { TranslationDictionary } from "../../i18n/types";
import type { CommuteChoiceRecommendation } from "../../types/choices";
import { Card } from "../common/Card";
import { LeafChoiceIcon } from "../common/Icons";
import { StatusBadge } from "../common/StatusBadge";

interface ChoicesCommutingSectionProps {
  t: TranslationDictionary;
  commutingChoices: CommuteChoiceRecommendation[];
}

export function ChoicesCommutingSection({ t, commutingChoices }: ChoicesCommutingSectionProps) {
  const labels = t.choices.commuteLabels;

  return (
    <section aria-labelledby="choices-commuting-heading" className="space-y-3">
      <div>
        <h2 id="choices-commuting-heading" className="text-lg font-semibold text-[var(--vs-text)]">
          {t.choices.commutingTitle}
        </h2>
        <p className="mt-0.5 text-sm text-[var(--vs-text-secondary)]">
          {t.choices.commutingSubtitle}
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {commutingChoices.map((choice) => {
          const copy = t.choices.commuting[choice.id];
          return (
            <Card key={choice.id} as="article" className="space-y-3">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div className="flex min-w-0 items-center gap-2.5">
                  <span
                    aria-hidden="true"
                    className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[var(--vs-primary-soft)] text-[var(--vs-primary)]"
                  >
                    <LeafChoiceIcon className="h-4 w-4" />
                  </span>
                  <h3 className="text-sm font-semibold text-[var(--vs-text)] sm:text-base">
                    {copy.title}
                  </h3>
                </div>
                <StatusBadge
                  tone={choice.tone}
                  label={t.choices.commuteStatuses[choice.exposureStatus]}
                />
              </div>

              <dl className="space-y-1.5 text-xs leading-relaxed text-[var(--vs-text-secondary)]">
                <div>
                  <dt className="inline font-semibold text-[var(--vs-text)]">
                    {labels.whatItIs}:{" "}
                  </dt>
                  <dd className="inline">{copy.whatItIs}</dd>
                </div>
                <div>
                  <dt className="inline font-semibold text-[var(--vs-text)]">
                    {labels.whenItMakesSense}:{" "}
                  </dt>
                  <dd className="inline">{copy.whenItMakesSense}</dd>
                </div>
                <div>
                  <dt className="inline font-semibold text-[var(--vs-primary)]">
                    {labels.practicalBenefit}:{" "}
                  </dt>
                  <dd className="inline">{copy.practicalBenefit}</dd>
                </div>
                <div>
                  <dt className="inline font-semibold text-[var(--vs-text)]">
                    {labels.safetyLimitation}:{" "}
                  </dt>
                  <dd className="inline">{copy.safetyLimitation}</dd>
                </div>
              </dl>

              <p className="rounded-lg border border-[var(--vs-border)] bg-[var(--vs-surface-subtle)] px-3 py-2 text-xs text-[var(--vs-text-secondary)]">
                <strong className="text-[var(--vs-text)]">{labels.currentExposureNote}:</strong>{" "}
                {copy.byBand[choice.contextBand]}
              </p>
            </Card>
          );
        })}
      </div>
    </section>
  );
}
