import type { TranslationDictionary } from "../../i18n/types";
import { Card } from "../common/Card";
import { AlertTriangleIcon, HomeAirIcon } from "../common/Icons";
import { StatusBadge } from "../common/StatusBadge";

interface IndoorAirViewProps {
  t: TranslationDictionary;
}

export function IndoorAirView({ t }: IndoorAirViewProps) {
  return (
    <div className="space-y-6">
      <Card ariaLabelledBy="indoor-heading">
        <div className="flex flex-wrap items-center gap-2">
          <StatusBadge tone="info" label={t.nav.indoor.label} />
        </div>
        <h1
          id="indoor-heading"
          className="mt-2 text-xl font-semibold tracking-tight text-[var(--vs-text)] sm:text-2xl"
        >
          {t.indoor.title}
        </h1>
        <p className="mt-2 max-w-3xl text-sm text-[var(--vs-text-secondary)]">
          {t.indoor.subtitle}
        </p>

        <div className="mt-4 flex items-start gap-2.5 rounded-lg border border-[var(--vs-amber-border)] bg-[var(--vs-amber-bg)] p-3.5 text-sm text-[var(--vs-amber-text)]">
          <AlertTriangleIcon className="mt-0.5 h-4 w-4 shrink-0" />
          <p>{t.indoor.disclaimer}</p>
        </div>
      </Card>

      <section aria-labelledby="indoor-actions-heading" className="space-y-3">
        <h2 id="indoor-actions-heading" className="text-lg font-semibold text-[var(--vs-text)]">
          {t.indoor.coreActionsTitle}
        </h2>
        <div className="grid gap-4 md:grid-cols-2">
          {t.indoor.actions.map((action) => (
            <Card key={action.id} as="article">
              <div className="flex items-start gap-3">
                <span
                  aria-hidden="true"
                  className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[var(--vs-primary-soft)] text-[var(--vs-primary)]"
                >
                  <HomeAirIcon className="h-4 w-4" />
                </span>
                <div className="min-w-0 space-y-1.5">
                  <h3 className="text-base font-semibold text-[var(--vs-text)]">{action.title}</h3>
                  <p className="text-sm text-[var(--vs-text-secondary)]">{action.detail}</p>
                  {action.caveat && (
                    <p className="pt-1 text-xs font-medium text-[var(--vs-text-muted)]">
                      {action.caveat}
                    </p>
                  )}
                </div>
              </div>
            </Card>
          ))}
        </div>
      </section>

      <section aria-labelledby="indoor-myths-heading" className="space-y-3">
        <h2 id="indoor-myths-heading" className="text-lg font-semibold text-[var(--vs-text)]">
          {t.indoor.mythsTitle}
        </h2>
        <div className="grid gap-4 md:grid-cols-2">
          {t.indoor.myths.map((myth) => (
            <Card key={myth.id} as="article" subtle>
              <div className="flex items-start gap-3">
                <AlertTriangleIcon className="mt-0.5 h-5 w-5 shrink-0 text-[var(--vs-amber-text)]" />
                <div className="min-w-0 space-y-1">
                  <h3 className="text-base font-semibold text-[var(--vs-text)]">{myth.title}</h3>
                  <p className="text-sm text-[var(--vs-text-secondary)]">{myth.detail}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}
