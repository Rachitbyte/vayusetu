import type { NavSection, TranslationDictionary } from "../../i18n/types";
import { LocationControl } from "../air-quality/LocationControl";
import { Button } from "../common/Button";
import { Card } from "../common/Card";
import { BookOpenIcon, HomeAirIcon, InfoCircleIcon, LeafChoiceIcon } from "../common/Icons";
import { StatusBadge } from "../common/StatusBadge";

interface TodayViewProps {
  t: TranslationDictionary;
  onNavigate: (section: NavSection) => void;
}

export function TodayView({ t, onNavigate }: TodayViewProps) {
  const metadataRows = [
    { label: t.today.stationLabel, value: t.today.notConnectedValue },
    { label: t.today.distanceLabel, value: "—" },
    { label: t.today.sourceLabel, value: "data.gov.in (CPCB) / OpenAQ v3" },
    { label: t.today.observedLabel, value: "—" },
    { label: t.today.freshnessLabel, value: t.today.unavailableBadge },
    { label: t.today.confidenceLabel, value: t.today.unavailableBadge },
  ];

  return (
    <div className="space-y-6">
      <LocationControl t={t} />

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Primary Air-Quality Snapshot (Honest Pre-Integration State) */}
        <div className="space-y-6 lg:col-span-7">
          <Card ariaLabelledBy="snapshot-heading">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 id="snapshot-heading" className="text-lg font-semibold text-[var(--vs-text)]">
                {t.today.statusCardTitle}
              </h2>
              <StatusBadge tone="neutral" label={t.today.unavailableBadge} />
            </div>

            <div className="mt-4 rounded-xl border border-dashed border-[var(--vs-border-strong)] bg-[var(--vs-surface-subtle)] p-4 sm:p-5">
              <div className="flex items-start gap-3">
                <InfoCircleIcon className="mt-0.5 h-5 w-5 shrink-0 text-[var(--vs-primary)]" />
                <div className="min-w-0 space-y-1.5">
                  <h3 className="text-base font-semibold text-[var(--vs-text)]">
                    {t.today.noReadingsHeading}
                  </h3>
                  <p className="text-sm text-[var(--vs-text-secondary)]">
                    {t.today.noReadingsBody}
                  </p>
                </div>
              </div>
            </div>

            <dl className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {metadataRows.map((row) => (
                <div
                  key={row.label}
                  className="rounded-lg border border-[var(--vs-border)] bg-[var(--vs-surface-subtle)]/70 px-3.5 py-2.5"
                >
                  <dt className="text-xs font-medium text-[var(--vs-text-muted)]">{row.label}</dt>
                  <dd className="mt-0.5 text-sm font-medium text-[var(--vs-text)] break-words">
                    {row.value}
                  </dd>
                </div>
              ))}
            </dl>
          </Card>

          <Card subtle ariaLabelledBy="quick-links-heading">
            <h2 id="quick-links-heading" className="text-sm font-semibold text-[var(--vs-text)]">
              {t.today.quickLinksTitle}
            </h2>
            <div className="mt-3 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap">
              <Button
                variant="secondary"
                size="sm"
                onClick={() => onNavigate("indoor")}
                icon={<HomeAirIcon className="h-4 w-4 shrink-0" />}
              >
                {t.today.goToIndoor}
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => onNavigate("choices")}
                icon={<LeafChoiceIcon className="h-4 w-4 shrink-0" />}
              >
                {t.today.goToChoices}
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => onNavigate("learn")}
                icon={<BookOpenIcon className="h-4 w-4 shrink-0" />}
              >
                {t.today.goToLearn}
              </Button>
            </div>
          </Card>
        </div>

        {/* Smart Air Day Planner Shell */}
        <div className="lg:col-span-5">
          <Card ariaLabelledBy="planner-heading" className="h-full">
            <div className="space-y-1.5">
              <h2 id="planner-heading" className="text-lg font-semibold text-[var(--vs-text)]">
                {t.today.plannerTitle}
              </h2>
              <p className="text-sm text-[var(--vs-text-secondary)]">{t.today.plannerSubtitle}</p>
            </div>

            <div className="mt-3 rounded-lg border border-[var(--vs-amber-border)] bg-[var(--vs-amber-bg)] p-3 text-xs text-[var(--vs-amber-text)]">
              {t.today.plannerNotice}
            </div>

            <ul className="mt-4 space-y-3">
              {t.today.plannerCategories.map((item) => (
                <li
                  key={item.id}
                  className="rounded-lg border border-[var(--vs-border)] bg-[var(--vs-surface-subtle)]/60 p-3.5"
                >
                  <h3 className="text-sm font-semibold text-[var(--vs-text)]">{item.title}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-[var(--vs-text-secondary)]">
                    {item.detail}
                  </p>
                  {item.caveat && (
                    <p className="mt-2 text-[11px] font-medium text-[var(--vs-text-muted)]">
                      {item.caveat}
                    </p>
                  )}
                </li>
              ))}
            </ul>
          </Card>
        </div>
      </div>
    </div>
  );
}
