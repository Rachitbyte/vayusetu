import { useMemo } from "react";
import type { Language, TranslationDictionary } from "../../i18n/types";
import { buildDailyPlannerPlan } from "../../lib/planner/recommendationEngine";
import type { AirQualitySnapshot } from "../../types/air";
import { Card } from "../common/Card";
import { TodayNavIcon } from "../common/Icons";
import { PlannerActivitiesSection } from "./PlannerActivitiesSection";
import { PlannerMobilityIndoorSection } from "./PlannerMobilityIndoorSection";
import { PlannerSummaryBanner } from "./PlannerSummaryBanner";
import { PlannerTimelineSection } from "./PlannerTimelineSection";

interface SmartAirPlannerProps {
  t: TranslationDictionary;
  language: Language;
  snapshot: AirQualitySnapshot | null;
}

export function SmartAirPlanner({ t, language, snapshot }: SmartAirPlannerProps) {
  const plan = useMemo(() => buildDailyPlannerPlan(snapshot), [snapshot]);

  return (
    <Card ariaLabelledBy="planner-heading" className="space-y-6">
      <div className="flex items-start gap-2.5">
        <TodayNavIcon className="mt-0.5 h-5 w-5 shrink-0 text-[var(--vs-primary)]" />
        <div className="min-w-0 space-y-1">
          <h2 id="planner-heading" className="text-lg font-semibold text-[var(--vs-text)]">
            {t.today.plannerTitle}
          </h2>
          <p className="text-xs leading-relaxed text-[var(--vs-text-secondary)] sm:text-sm">
            {t.today.plannerSubtitle}
          </p>
        </div>
      </div>

      <PlannerSummaryBanner t={t} language={language} plan={plan} />

      <PlannerActivitiesSection t={t} activities={plan.activities} isStale={plan.isStale} />

      <div className="border-t border-[var(--vs-border)] pt-5">
        <PlannerTimelineSection t={t} periods={plan.timeOfDay} />
      </div>

      <div className="border-t border-[var(--vs-border)] pt-5">
        <PlannerMobilityIndoorSection
          t={t}
          travelChoices={plan.travelChoices}
          indoorRecommendations={plan.indoorRecommendations}
        />
      </div>
    </Card>
  );
}
