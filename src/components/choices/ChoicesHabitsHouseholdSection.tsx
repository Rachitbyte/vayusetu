import type { TranslationDictionary } from "../../i18n/types";
import type {
  HouseholdChoiceId,
  ResponsibleConsumptionId,
  SustainableHabitId,
} from "../../types/choices";
import { Card } from "../common/Card";
import { CheckCircleIcon, HomeAirIcon, LeafChoiceIcon } from "../common/Icons";

interface ChoicesHabitsHouseholdSectionProps {
  t: TranslationDictionary;
  habits: SustainableHabitId[];
  household: HouseholdChoiceId[];
  consumption: ResponsibleConsumptionId[];
}

export function ChoicesHabitsHouseholdSection({
  t,
  habits,
  household,
  consumption,
}: ChoicesHabitsHouseholdSectionProps) {
  return (
    <div className="space-y-6">
      {/* Section B: Sustainable Daily Habits */}
      <section aria-labelledby="choices-habits-heading" className="space-y-3">
        <div>
          <h2 id="choices-habits-heading" className="text-lg font-semibold text-[var(--vs-text)]">
            {t.choices.habitsTitle}
          </h2>
          <p className="mt-0.5 text-sm text-[var(--vs-text-secondary)]">
            {t.choices.habitsSubtitle}
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {habits.map((habitId) => {
            const item = t.choices.habits[habitId];
            return (
              <Card key={habitId} as="article" className="space-y-2">
                <div className="flex items-start gap-2.5">
                  <CheckCircleIcon className="mt-0.5 h-4 w-4 shrink-0 text-[var(--vs-primary)]" />
                  <h3 className="text-sm font-semibold text-[var(--vs-text)]">{item.title}</h3>
                </div>
                <p className="text-xs leading-relaxed text-[var(--vs-text-secondary)]">
                  {item.detail}
                </p>
                <p className="rounded-md bg-[var(--vs-surface-subtle)] px-2.5 py-1.5 text-[11px] font-medium text-[var(--vs-text-muted)]">
                  {item.practicalStep}
                </p>
              </Card>
            );
          })}
        </div>
      </section>

      {/* Section C: Cleaner Household Choices */}
      <section aria-labelledby="choices-household-heading" className="space-y-3">
        <div>
          <h2
            id="choices-household-heading"
            className="text-lg font-semibold text-[var(--vs-text)]"
          >
            {t.choices.householdTitle}
          </h2>
          <p className="mt-0.5 text-sm text-[var(--vs-text-secondary)]">
            {t.choices.householdSubtitle}
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {household.map((choiceId) => {
            const item = t.choices.household[choiceId];
            return (
              <Card key={choiceId} as="article" className="space-y-2">
                <div className="flex items-start gap-2.5">
                  <HomeAirIcon className="mt-0.5 h-4 w-4 shrink-0 text-[var(--vs-primary)]" />
                  <h3 className="text-sm font-semibold text-[var(--vs-text)] sm:text-base">
                    {item.title}
                  </h3>
                </div>
                <p className="text-xs leading-relaxed text-[var(--vs-text-secondary)] sm:text-sm">
                  {item.detail}
                </p>
                <p className="text-xs font-medium text-[var(--vs-text-muted)]">{item.caveat}</p>
              </Card>
            );
          })}
        </div>
      </section>

      {/* Section D: Responsible Consumption */}
      <section aria-labelledby="choices-consumption-heading" className="space-y-3">
        <div>
          <h2
            id="choices-consumption-heading"
            className="text-lg font-semibold text-[var(--vs-text)]"
          >
            {t.choices.consumptionTitle}
          </h2>
          <p className="mt-0.5 text-sm text-[var(--vs-text-secondary)]">
            {t.choices.consumptionSubtitle}
          </p>
        </div>

        <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
          {consumption.map((itemId) => {
            const item = t.choices.consumption[itemId];
            return (
              <Card key={itemId} as="article" subtle className="space-y-1.5">
                <div className="flex items-start gap-2">
                  <LeafChoiceIcon className="mt-0.5 h-4 w-4 shrink-0 text-[var(--vs-primary)]" />
                  <h3 className="text-sm font-semibold text-[var(--vs-text)]">{item.title}</h3>
                </div>
                <p className="text-xs leading-relaxed text-[var(--vs-text-secondary)]">
                  {item.detail}
                </p>
              </Card>
            );
          })}
        </div>
      </section>
    </div>
  );
}
