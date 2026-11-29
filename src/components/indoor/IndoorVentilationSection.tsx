import type { TranslationDictionary } from "../../i18n/types";
import type { IndoorCoachPlan } from "../../types/indoor";
import { Card } from "../common/Card";
import { CheckCircleIcon, InfoCircleIcon } from "../common/Icons";
import { StatusBadge } from "../common/StatusBadge";

interface IndoorVentilationSectionProps {
  t: TranslationDictionary;
  plan: IndoorCoachPlan;
}

export function IndoorVentilationSection({ t, plan }: IndoorVentilationSectionProps) {
  const { coach } = t.indoor;
  const activeMode = coach.ventilationModes[plan.ventilationMode];

  return (
    <Card ariaLabelledBy="indoor-ventilation-heading" className="space-y-4">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <h2
            id="indoor-ventilation-heading"
            className="text-lg font-semibold text-[var(--vs-text)]"
          >
            {coach.ventilationTitle}
          </h2>
          <p className="mt-0.5 text-sm text-[var(--vs-text-secondary)]">
            {coach.ventilationSubtitle}
          </p>
        </div>
        <StatusBadge tone={plan.ventilationTone} label={activeMode.badge} />
      </div>

      <div className="rounded-xl border border-[var(--vs-border-strong)] bg-[var(--vs-surface-subtle)] p-4">
        <p className="text-sm font-semibold text-[var(--vs-text)]">{activeMode.headline}</p>
        <p className="mt-1 text-xs leading-relaxed text-[var(--vs-text-secondary)] sm:text-sm">
          {activeMode.summary}
        </p>
      </div>

      <div className="flex items-start gap-2 rounded-lg border border-[var(--vs-border)] bg-[var(--vs-surface-subtle)]/60 px-3.5 py-2.5 text-xs text-[var(--vs-text-secondary)]">
        <InfoCircleIcon className="mt-0.5 h-4 w-4 shrink-0 text-[var(--vs-primary)]" />
        <p>{coach.ventilationHonestyNote}</p>
      </div>

      <ul className="grid gap-3 md:grid-cols-2">
        {plan.ventilationRules.map((ruleId) => {
          const rule = coach.ventilationRules[ruleId];
          return (
            <li
              key={ruleId}
              className="rounded-xl border border-[var(--vs-border)] bg-[var(--vs-surface-subtle)]/55 p-3.5"
            >
              <div className="flex items-start gap-2.5">
                <CheckCircleIcon className="mt-0.5 h-4 w-4 shrink-0 text-[var(--vs-primary)]" />
                <div className="min-w-0 space-y-1">
                  <h3 className="text-sm font-semibold text-[var(--vs-text)]">{rule.title}</h3>
                  <p className="text-xs leading-relaxed text-[var(--vs-text-secondary)] sm:text-sm">
                    {rule.byMode[plan.ventilationMode]}
                  </p>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </Card>
  );
}
