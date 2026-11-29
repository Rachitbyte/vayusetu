import type { TranslationDictionary } from "../../i18n/types";
import type {
  IndoorRoomId,
  IndoorRoutinePeriodId,
  IndoorVentilationMode,
} from "../../types/indoor";
import { Card } from "../common/Card";
import { InfoCircleIcon, TodayNavIcon } from "../common/Icons";

interface IndoorRoomsRoutineSectionProps {
  t: TranslationDictionary;
  rooms: IndoorRoomId[];
  routinePeriods: IndoorRoutinePeriodId[];
  ventilationMode: IndoorVentilationMode;
}

export function IndoorRoomsRoutineSection({
  t,
  rooms,
  routinePeriods,
  ventilationMode,
}: IndoorRoomsRoutineSectionProps) {
  const { coach } = t.indoor;

  return (
    <div className="space-y-6">
      {/* Section E: Room-by-Room Practical Tips */}
      <section aria-labelledby="indoor-rooms-heading" className="space-y-3">
        <div>
          <h2 id="indoor-rooms-heading" className="text-lg font-semibold text-[var(--vs-text)]">
            {coach.roomsTitle}
          </h2>
          <p className="mt-0.5 text-sm text-[var(--vs-text-secondary)]">{coach.roomsSubtitle}</p>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {rooms.map((roomId) => {
            const room = coach.rooms[roomId];
            return (
              <Card key={roomId} as="article" className="space-y-2.5">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-base font-semibold text-[var(--vs-text)]">{room.title}</h3>
                  <span className="text-xs font-medium text-[var(--vs-primary)]">{room.focus}</span>
                </div>

                <ul className="space-y-1.5 text-xs leading-relaxed text-[var(--vs-text-secondary)] sm:text-sm">
                  {room.tips.map((tip) => (
                    <li key={tip} className="flex items-start gap-2">
                      <span
                        aria-hidden="true"
                        className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--vs-primary)]"
                      />
                      <span>{tip}</span>
                    </li>
                  ))}
                </ul>

                <p className="rounded-lg border border-[var(--vs-border)] bg-[var(--vs-surface-subtle)] px-3 py-2 text-xs text-[var(--vs-text-secondary)]">
                  {room.modeNote[ventilationMode]}
                </p>
              </Card>
            );
          })}
        </div>
      </section>

      {/* Section F: Daily Indoor Routine */}
      <Card ariaLabelledBy="indoor-routine-heading" className="space-y-4">
        <div className="flex items-start gap-2.5">
          <TodayNavIcon className="mt-0.5 h-5 w-5 shrink-0 text-[var(--vs-primary)]" />
          <div>
            <h2 id="indoor-routine-heading" className="text-lg font-semibold text-[var(--vs-text)]">
              {coach.routineTitle}
            </h2>
            <p className="mt-0.5 text-sm text-[var(--vs-text-secondary)]">
              {coach.routineSubtitle}
            </p>
          </div>
        </div>

        <div className="flex items-start gap-2 rounded-lg border border-[var(--vs-border)] bg-[var(--vs-surface-subtle)] px-3.5 py-2.5 text-xs text-[var(--vs-text-secondary)]">
          <InfoCircleIcon className="mt-0.5 h-4 w-4 shrink-0 text-[var(--vs-primary)]" />
          <p>{coach.routineHonestyNote}</p>
        </div>

        <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {routinePeriods.map((periodId) => {
            const period = coach.routine[periodId];
            return (
              <li
                key={periodId}
                className="rounded-xl border border-[var(--vs-border)] bg-[var(--vs-surface-subtle)]/60 p-3.5"
              >
                <p className="text-xs font-bold uppercase tracking-wide text-[var(--vs-text)]">
                  {period.label}
                </p>
                <p className="mt-0.5 text-[11px] font-medium text-[var(--vs-primary)]">
                  {period.windowHint}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-[var(--vs-text-secondary)]">
                  {period.practice}
                </p>
              </li>
            );
          })}
        </ol>
      </Card>
    </div>
  );
}
