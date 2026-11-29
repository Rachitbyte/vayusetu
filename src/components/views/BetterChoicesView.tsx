import { useMemo } from "react";
import type { Language, TranslationDictionary } from "../../i18n/types";
import { buildBetterChoicesPlan } from "../../lib/choices/choicesEngine";
import type { AirQualitySnapshot } from "../../types/air";
import { ChoicesCommutingSection } from "../choices/ChoicesCommutingSection";
import { ChoicesEverydayPlanSection } from "../choices/ChoicesEverydayPlanSection";
import { ChoicesHabitsHouseholdSection } from "../choices/ChoicesHabitsHouseholdSection";
import { ChoicesPersonalContextSection } from "../choices/ChoicesPersonalContextSection";

interface BetterChoicesViewProps {
  t: TranslationDictionary;
  language?: Language;
  snapshot?: AirQualitySnapshot | null;
  onNavigateToday?: () => void;
}

export function BetterChoicesView({
  t,
  language = "en",
  snapshot = null,
  onNavigateToday,
}: BetterChoicesViewProps) {
  const plan = useMemo(() => buildBetterChoicesPlan(snapshot), [snapshot]);

  return (
    <div className="space-y-6">
      <ChoicesPersonalContextSection
        t={t}
        language={language}
        plan={plan}
        onNavigateToday={onNavigateToday}
      />

      <ChoicesEverydayPlanSection t={t} steps={plan.everydayPlan} />

      <ChoicesCommutingSection t={t} commutingChoices={plan.commutingChoices} />

      <ChoicesHabitsHouseholdSection
        t={t}
        habits={plan.sustainableHabits}
        household={plan.householdChoices}
        consumption={plan.responsibleConsumption}
      />
    </div>
  );
}
