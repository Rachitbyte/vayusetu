import type { TranslationDictionary } from "../../i18n/types";
import type { IndoorRecommendation, TravelRecommendation } from "../../types/planner";
import { HomeAirIcon, LeafChoiceIcon } from "../common/Icons";

interface PlannerMobilityIndoorSectionProps {
  t: TranslationDictionary;
  travelChoices: TravelRecommendation[];
  indoorRecommendations: IndoorRecommendation[];
}

export function PlannerMobilityIndoorSection({
  t,
  travelChoices,
  indoorRecommendations,
}: PlannerMobilityIndoorSectionProps) {
  return (
    <div className="space-y-6">
      {/* Section D: Low-emission travel choices */}
      <section aria-labelledby="planner-travel-heading" className="space-y-3">
        <div className="flex items-start gap-2">
          <LeafChoiceIcon className="mt-0.5 h-4 w-4 shrink-0 text-[var(--vs-primary)]" />
          <div>
            <h3 id="planner-travel-heading" className="text-sm font-semibold text-[var(--vs-text)]">
              {t.today.planner.travelTitle}
            </h3>
            <p className="mt-0.5 text-xs text-[var(--vs-text-secondary)]">
              {t.today.planner.travelSubtitle}
            </p>
          </div>
        </div>

        <ul className="space-y-2">
          {travelChoices.map((choice) => {
            const copy = t.today.planner.travelOptions[choice.id];
            return (
              <li
                key={choice.id}
                className="rounded-lg border border-[var(--vs-border)] bg-[var(--vs-surface-subtle)]/55 p-3"
              >
                <h4 className="text-xs font-semibold text-[var(--vs-text)]">{copy.title}</h4>
                <p className="mt-1 text-xs leading-relaxed text-[var(--vs-text-secondary)]">
                  {copy.detail}
                </p>
                <p className="mt-1.5 text-[11px] font-medium text-[var(--vs-primary)]">
                  {copy.byExposure[choice.exposureBand]}
                </p>
              </li>
            );
          })}
        </ul>
      </section>

      {/* Section E: Indoor air recommendations */}
      <section aria-labelledby="planner-indoor-heading" className="space-y-3">
        <div className="flex items-start gap-2">
          <HomeAirIcon className="mt-0.5 h-4 w-4 shrink-0 text-[var(--vs-primary)]" />
          <div>
            <h3 id="planner-indoor-heading" className="text-sm font-semibold text-[var(--vs-text)]">
              {t.today.planner.indoorTitle}
            </h3>
            <p className="mt-0.5 text-xs text-[var(--vs-text-secondary)]">
              {t.today.planner.indoorSubtitle}
            </p>
          </div>
        </div>

        <ul className="space-y-2">
          {indoorRecommendations.map((item) => {
            const copy = t.today.planner.indoorItems[item.id];
            const isMythWarning = item.id === "myth_warning";
            return (
              <li
                key={item.id}
                className={`rounded-lg border p-3 ${
                  isMythWarning
                    ? "border-[var(--vs-amber-border)] bg-[var(--vs-amber-bg)]/60"
                    : "border-[var(--vs-border)] bg-[var(--vs-surface-subtle)]/55"
                }`}
              >
                <h4 className="text-xs font-semibold text-[var(--vs-text)]">{copy.title}</h4>
                <p className="mt-1 text-xs leading-relaxed text-[var(--vs-text-secondary)]">
                  {item.id === "windows_timing"
                    ? `${t.today.planner.windowsPolicyNote[item.windowPolicy]} ${copy.detail}`
                    : copy.detail}
                </p>
              </li>
            );
          })}
        </ul>
      </section>
    </div>
  );
}
