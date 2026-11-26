import type { TranslationDictionary } from "../../i18n/types";
import { Card } from "../common/Card";
import { InfoCircleIcon, LeafChoiceIcon } from "../common/Icons";
import { StatusBadge } from "../common/StatusBadge";

interface BetterChoicesViewProps {
  t: TranslationDictionary;
}

export function BetterChoicesView({ t }: BetterChoicesViewProps) {
  return (
    <div className="space-y-6">
      <Card ariaLabelledBy="choices-heading">
        <div className="flex flex-wrap items-center gap-2">
          <StatusBadge tone="ok" label={t.nav.choices.label} />
        </div>
        <h1
          id="choices-heading"
          className="mt-2 text-xl font-semibold tracking-tight text-[var(--vs-text)] sm:text-2xl"
        >
          {t.choices.title}
        </h1>
        <p className="mt-2 max-w-3xl text-sm text-[var(--vs-text-secondary)]">
          {t.choices.subtitle}
        </p>

        <div className="mt-4 rounded-lg border border-[var(--vs-primary-soft-border)] bg-[var(--vs-primary-soft)] p-4">
          <div className="flex items-start gap-2.5">
            <InfoCircleIcon className="mt-0.5 h-5 w-5 shrink-0 text-[var(--vs-primary)]" />
            <div className="space-y-1">
              <h2 className="text-sm font-semibold text-[var(--vs-text)]">
                {t.choices.distinctionTitle}
              </h2>
              <p className="text-sm text-[var(--vs-text-secondary)]">{t.choices.distinctionBody}</p>
            </div>
          </div>
        </div>
      </Card>

      <section aria-labelledby="choices-options-heading" className="space-y-3">
        <h2 id="choices-options-heading" className="text-lg font-semibold text-[var(--vs-text)]">
          {t.choices.optionsTitle}
        </h2>
        <div className="grid gap-4 md:grid-cols-2">
          {t.choices.options.map((option) => (
            <Card key={option.id} as="article">
              <div className="flex items-start gap-3">
                <span
                  aria-hidden="true"
                  className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[var(--vs-primary-soft)] text-[var(--vs-primary)]"
                >
                  <LeafChoiceIcon className="h-4 w-4" />
                </span>
                <div className="min-w-0 space-y-1.5">
                  <h3 className="text-base font-semibold text-[var(--vs-text)]">{option.title}</h3>
                  <p className="text-sm text-[var(--vs-text-secondary)]">{option.detail}</p>
                  {option.caveat && (
                    <p className="pt-1 text-xs font-medium text-[var(--vs-text-muted)]">
                      {option.caveat}
                    </p>
                  )}
                </div>
              </div>
            </Card>
          ))}
        </div>
      </section>

      <Card subtle ariaLabelledBy="action-log-heading">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 id="action-log-heading" className="text-base font-semibold text-[var(--vs-text)]">
            {t.choices.actionLogTitle}
          </h2>
          <StatusBadge tone="neutral" label="Phase 8" />
        </div>
        <p className="mt-2 text-sm text-[var(--vs-text-secondary)]">{t.choices.actionLogEmpty}</p>
        <p className="mt-2 text-xs text-[var(--vs-text-muted)]">{t.choices.actionLogPrivacy}</p>
      </Card>
    </div>
  );
}
