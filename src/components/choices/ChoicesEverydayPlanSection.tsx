import { useEffect, useState } from "react";
import type { TranslationDictionary } from "../../i18n/types";
import type { EverydayActionItem, EverydayStepId } from "../../types/choices";
import { Button } from "../common/Button";
import { Card } from "../common/Card";
import { CheckCircleIcon, TodayNavIcon } from "../common/Icons";

interface ChoicesEverydayPlanSectionProps {
  t: TranslationDictionary;
  steps: EverydayActionItem[];
}

const DAILY_ACTIONS_KEY = "vayusetu_daily_actions_v1";

function getLocalDateKey(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function readTodayCompletedSteps(): EverydayStepId[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(DAILY_ACTIONS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as { date?: unknown; completed?: unknown };
    if (parsed.date !== getLocalDateKey() || !Array.isArray(parsed.completed)) {
      return [];
    }
    return parsed.completed.filter(
      (item): item is EverydayStepId =>
        item === "morning" ||
        item === "commuting" ||
        item === "work_school" ||
        item === "home" ||
        item === "evening"
    );
  } catch {
    return [];
  }
}

export function ChoicesEverydayPlanSection({ t, steps }: ChoicesEverydayPlanSectionProps) {
  const [completed, setCompleted] = useState<EverydayStepId[]>(readTodayCompletedSteps);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        DAILY_ACTIONS_KEY,
        JSON.stringify({ date: getLocalDateKey(), completed })
      );
    } catch {
      // Ignore storage quota errors cleanly.
    }
  }, [completed]);

  const toggleStep = (stepId: EverydayStepId) => {
    setCompleted((prev) =>
      prev.includes(stepId) ? prev.filter((item) => item !== stepId) : [...prev, stepId]
    );
  };

  return (
    <Card ariaLabelledBy="choices-everyday-heading" className="space-y-4">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="flex items-start gap-2.5">
          <TodayNavIcon className="mt-0.5 h-5 w-5 shrink-0 text-[var(--vs-primary)]" />
          <div>
            <h2
              id="choices-everyday-heading"
              className="text-lg font-semibold text-[var(--vs-text)]"
            >
              {t.choices.everydayTitle}
            </h2>
            <p className="mt-0.5 text-sm text-[var(--vs-text-secondary)]">
              {t.choices.everydaySubtitle}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-full border border-[var(--vs-border)] bg-[var(--vs-surface-subtle)] px-3 py-1 text-xs font-semibold text-[var(--vs-text)]">
            {completed.length}/{steps.length} {t.choices.everydayProgressLabel}
          </span>
          {completed.length > 0 && (
            <Button size="sm" variant="ghost" onClick={() => setCompleted([])}>
              {t.choices.everydayResetLabel}
            </Button>
          )}
        </div>
      </div>

      <ol className="space-y-2.5">
        {steps.map((step) => {
          const copy = t.choices.everyday[step.id];
          const isDone = completed.includes(step.id);

          return (
            <li
              key={step.id}
              className={`rounded-xl border transition-colors ${
                isDone
                  ? "border-[var(--vs-primary)] bg-[var(--vs-primary-soft)]/45"
                  : "border-[var(--vs-border)] bg-[var(--vs-surface-subtle)]/60"
              }`}
            >
              <button
                type="button"
                aria-pressed={isDone}
                onClick={() => toggleStep(step.id)}
                className="flex min-h-[44px] w-full items-start gap-3 p-3.5 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--vs-primary)]"
              >
                <span
                  aria-hidden="true"
                  className={`mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-md border ${
                    isDone
                      ? "border-[var(--vs-primary)] bg-[var(--vs-primary)] text-[var(--vs-on-primary)]"
                      : "border-[var(--vs-border-strong)] bg-[var(--vs-surface)] text-transparent"
                  }`}
                >
                  <CheckCircleIcon className="h-3.5 w-3.5" />
                </span>

                <div className="min-w-0 space-y-1">
                  <div className="flex flex-wrap items-baseline gap-2">
                    <span className="text-[11px] font-bold uppercase tracking-wide text-[var(--vs-primary)]">
                      {copy.timeLabel}
                    </span>
                    <span
                      className={`text-sm font-semibold ${
                        isDone ? "line-through opacity-80" : ""
                      } text-[var(--vs-text)]`}
                    >
                      {copy.actionTitle}
                    </span>
                  </div>
                  <p className="text-xs leading-relaxed text-[var(--vs-text-secondary)]">
                    {copy.detail}
                  </p>
                  <p className="text-[11px] font-medium text-[var(--vs-text-muted)]">
                    {copy.byExposureMode[step.exposureMode]}
                  </p>
                </div>
              </button>
            </li>
          );
        })}
      </ol>

      <p className="text-xs text-[var(--vs-text-muted)]">{t.choices.everydayPrivacyNote}</p>
    </Card>
  );
}
