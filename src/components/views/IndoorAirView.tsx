import { useMemo } from "react";
import type { Language, TranslationDictionary } from "../../i18n/types";
import { buildIndoorCoachPlan } from "../../lib/indoor/indoorCoachEngine";
import type { AirQualitySnapshot } from "../../types/air";
import { IndoorOverviewSection } from "../indoor/IndoorOverviewSection";
import { IndoorPurifierSection } from "../indoor/IndoorPurifierSection";
import { IndoorRoomsRoutineSection } from "../indoor/IndoorRoomsRoutineSection";
import { IndoorSourcesSection } from "../indoor/IndoorSourcesSection";
import { IndoorVentilationSection } from "../indoor/IndoorVentilationSection";

interface IndoorAirViewProps {
  t: TranslationDictionary;
  language?: Language;
  snapshot?: AirQualitySnapshot | null;
  onNavigateToday?: () => void;
}

export function IndoorAirView({
  t,
  language = "en",
  snapshot = null,
  onNavigateToday,
}: IndoorAirViewProps) {
  const plan = useMemo(() => buildIndoorCoachPlan(snapshot), [snapshot]);

  return (
    <div className="space-y-6">
      <IndoorOverviewSection
        t={t}
        language={language}
        plan={plan}
        onNavigateToday={onNavigateToday}
      />

      <IndoorVentilationSection t={t} plan={plan} />

      <IndoorSourcesSection
        t={t}
        sources={plan.sources}
        hasParticulateDominance={plan.hasParticulateDominance}
      />

      <IndoorPurifierSection t={t} topics={plan.purifierTopics} />

      <IndoorRoomsRoutineSection
        t={t}
        rooms={plan.rooms}
        routinePeriods={plan.routinePeriods}
        ventilationMode={plan.ventilationMode}
      />
    </div>
  );
}
