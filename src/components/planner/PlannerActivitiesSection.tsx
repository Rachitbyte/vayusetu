import type { TranslationDictionary } from "../../i18n/types";
import type { PlannerActivityId, PlannerActivityRecommendation } from "../../types/planner";
import { StatusBadge } from "../common/StatusBadge";

interface PlannerActivitiesSectionProps {
  t: TranslationDictionary;
  activities: PlannerActivityRecommendation[];
  isStale: boolean;
}

const DOMINANT_NOTE_ACTIVITIES = new Set<PlannerActivityId>([
  "morning_walk",
  "outdoor_exercise",
  "children_play",
  "commute",
  "ventilation",
]);

export function PlannerActivitiesSection({
  t,
  activities,
  isStale,
}: PlannerActivitiesSectionProps) {
  return (
    <section aria-labelledby="planner-activities-heading" className="space-y-3">
      <div>
        <h3 id="planner-activities-heading" className="text-sm font-semibold text-[var(--vs-text)]">
          {t.today.planner.activitiesTitle}
        </h3>
        <p className="mt-0.5 text-xs text-[var(--vs-text-secondary)]">
          {t.today.planner.activitiesSubtitle}
        </p>
      </div>

      <ul className="space-y-2.5">
        {activities.map((item) => {
          const textEntry = t.today.planner.activities[item.id];
          const copy = textEntry.variants[item.variant];
          const showDominantNote =
            !isStale &&
            item.dominantModifier !== undefined &&
            item.status !== "recommended" &&
            DOMINANT_NOTE_ACTIVITIES.has(item.id);

          return (
            <li
              key={item.id}
              className="rounded-xl border border-[var(--vs-border)] bg-[var(--vs-surface-subtle)]/60 p-3.5"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h4 className="text-sm font-semibold text-[var(--vs-text)]">{textEntry.title}</h4>
                <StatusBadge tone={item.tone} label={t.today.planner.statuses[item.status]} />
              </div>

              <div className="mt-2 space-y-1.5 text-xs leading-relaxed">
                <p className="text-[var(--vs-text-secondary)]">
                  <strong className="text-[var(--vs-text)]">{t.today.planner.reasonLabel}:</strong>{" "}
                  {copy.reason}
                </p>
                <p className="text-[var(--vs-text-secondary)]">
                  <strong className="text-[var(--vs-text)]">
                    {t.today.planner.alternativeLabel}:
                  </strong>{" "}
                  {copy.alternative}
                </p>
                {showDominantNote && item.dominantModifier && (
                  <p className="rounded-md bg-[var(--vs-surface)] px-2.5 py-1.5 text-[11px] font-medium text-[var(--vs-text-secondary)]">
                    {t.today.planner.dominantNotes[item.dominantModifier]}
                  </p>
                )}
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
