import { useEffect, useRef, useState } from "react";
import type { useAirLocation } from "../../features/air-data/useAirLocation";
import type { Language, TranslationDictionary } from "../../i18n/types";
import type {
  FocusInterestId,
  HomeEquipmentId,
  HouseholdGroupId,
  UserAirProfile,
} from "../../types/preferences";
import { LocationControl } from "../air-quality/LocationControl";
import { Button } from "../common/Button";
import { Card } from "../common/Card";
import {
  BookOpenIcon,
  CheckCircleIcon,
  HomeAirIcon,
  LeafChoiceIcon,
  LocationPinIcon,
  TodayNavIcon,
} from "../common/Icons";
import { StatusBadge } from "../common/StatusBadge";

interface OnboardingFlowProps {
  mode: "first_run" | "edit";
  t: TranslationDictionary;
  language: Language;
  onChangeLanguage: (lang: Language) => void;
  initialProfile: UserAirProfile;
  airLocation: ReturnType<typeof useAirLocation>;
  onComplete: (profile: UserAirProfile) => void;
  onSkipAll: (profile: UserAirProfile) => void;
}

const INTEREST_OPTIONS: readonly FocusInterestId[] = [
  "indoor_home",
  "outdoor_exercise",
  "daily_commute",
  "family_children",
  "outdoor_work",
  "local_awareness",
];

const HOUSEHOLD_OPTIONS: readonly HouseholdGroupId[] = [
  "just_me",
  "family_and_me",
  "children",
  "older_adults",
  "everyone",
];

const EQUIPMENT_OPTIONS: readonly HomeEquipmentId[] = [
  "ac",
  "purifier",
  "kitchen_exhaust",
  "none",
  "not_sure",
];

function renderInterestIcon(id: FocusInterestId) {
  switch (id) {
    case "indoor_home":
    case "family_children":
      return <HomeAirIcon className="h-4 w-4 shrink-0" />;
    case "outdoor_exercise":
    case "outdoor_work":
      return <TodayNavIcon className="h-4 w-4 shrink-0" />;
    case "daily_commute":
      return <LeafChoiceIcon className="h-4 w-4 shrink-0" />;
    case "local_awareness":
      return <BookOpenIcon className="h-4 w-4 shrink-0" />;
  }
}

export function OnboardingFlow({
  mode,
  t,
  language,
  onChangeLanguage,
  initialProfile,
  airLocation,
  onComplete,
  onSkipAll,
}: OnboardingFlowProps) {
  const totalSteps = mode === "edit" ? 3 : 4;
  const [step, setStep] = useState<number>(1);
  const [interests, setInterests] = useState<FocusInterestId[]>(initialProfile.interests);
  const [household, setHousehold] = useState<HouseholdGroupId>(initialProfile.household);
  const [homeEquipment, setHomeEquipment] = useState<HomeEquipmentId[]>(
    initialProfile.homeEquipment
  );
  const searchInputRef = useRef<HTMLInputElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    headingRef.current?.focus();
  }, [step]);

  const toggleInterest = (id: FocusInterestId) => {
    setInterests((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const toggleEquipment = (id: HomeEquipmentId) => {
    setHomeEquipment((prev) => {
      if (prev.includes(id)) {
        return prev.filter((item) => item !== id);
      }
      if (id === "none" || id === "not_sure") {
        return [id];
      }
      return [...prev.filter((item) => item !== "none" && item !== "not_sure"), id];
    });
  };

  const buildDraftProfile = (): UserAirProfile => ({
    completed: true,
    interests,
    household,
    homeEquipment,
  });

  const handleNext = () => {
    if (step < totalSteps) {
      setStep((s) => s + 1);
    } else {
      onComplete(buildDraftProfile());
    }
  };

  const handleBack = () => {
    if (step > 1) {
      setStep((s) => s - 1);
    }
  };

  const hasLocationLoaded = Boolean(airLocation.activeSnapshot || airLocation.nearbyData);

  return (
    <div className="mx-auto w-full max-w-2xl py-2 sm:py-6">
      <Card ariaLabelledBy="onboarding-step-heading" className="space-y-6">
        {/* Top bar: progress, language switcher, skip */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <StatusBadge
              tone="info"
              label={`${t.onboarding.stepLabel} ${step} ${t.onboarding.ofLabel} ${totalSteps}`}
            />
            {mode === "edit" && (
              <span className="text-xs font-medium text-[var(--vs-text-muted)]">
                {t.onboarding.editTitle}
              </span>
            )}
          </div>

          <div className="flex items-center gap-2">
            <div
              role="group"
              aria-label={t.a11y.languageGroupLabel}
              className="inline-flex rounded-lg border border-[var(--vs-border-strong)] bg-[var(--vs-surface-subtle)] p-0.5"
            >
              <button
                type="button"
                aria-pressed={language === "en"}
                onClick={() => onChangeLanguage("en")}
                className={`min-h-[36px] cursor-pointer rounded-md px-2 text-xs font-semibold transition-colors ${
                  language === "en"
                    ? "bg-[var(--vs-primary)] text-[var(--vs-on-primary)]"
                    : "text-[var(--vs-text-secondary)] hover:text-[var(--vs-text)]"
                }`}
              >
                EN
              </button>
              <button
                type="button"
                aria-pressed={language === "hi"}
                onClick={() => onChangeLanguage("hi")}
                className={`min-h-[36px] cursor-pointer rounded-md px-2 text-xs font-semibold transition-colors ${
                  language === "hi"
                    ? "bg-[var(--vs-primary)] text-[var(--vs-on-primary)]"
                    : "text-[var(--vs-text-secondary)] hover:text-[var(--vs-text)]"
                }`}
              >
                हिन्दी
              </button>
            </div>

            <Button size="sm" variant="ghost" onClick={() => onSkipAll(buildDraftProfile())}>
              {t.onboarding.skipToDashboard}
            </Button>
          </div>
        </div>

        {/* Visual step progress bar */}
        <div
          aria-hidden="true"
          className="grid gap-1.5"
          style={{ gridTemplateColumns: `repeat(${totalSteps}, minmax(0, 1fr))` }}
        >
          {Array.from({ length: totalSteps }, (_, idx) => (
            <span
              key={idx}
              className={`h-1.5 rounded-full transition-colors ${
                idx + 1 <= step ? "bg-[var(--vs-primary)]" : "bg-[var(--vs-border)]"
              }`}
            />
          ))}
        </div>

        {/* Screen 1: What matters to you? (Multi-select) */}
        {step === 1 && (
          <section className="space-y-4">
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <h1
                  ref={headingRef}
                  tabIndex={-1}
                  id="onboarding-step-heading"
                  className="text-xl font-semibold tracking-tight text-[var(--vs-text)] focus:outline-none sm:text-2xl"
                >
                  {t.onboarding.interestsTitle}
                </h1>
                <span className="rounded-full border border-[var(--vs-border)] bg-[var(--vs-surface-subtle)] px-2.5 py-0.5 text-[11px] font-medium text-[var(--vs-text-muted)]">
                  {t.onboarding.optionalBadge}
                </span>
              </div>
              <p className="text-sm text-[var(--vs-text-secondary)]">
                {t.onboarding.interestsSubtitle}
              </p>
            </div>

            <div className="grid gap-2.5 sm:grid-cols-2">
              {INTEREST_OPTIONS.map((id) => {
                const selected = interests.includes(id);
                const copy = t.onboarding.interests[id];
                return (
                  <button
                    key={id}
                    type="button"
                    role="checkbox"
                    aria-checked={selected}
                    onClick={() => toggleInterest(id)}
                    className={`flex min-h-[60px] cursor-pointer items-start gap-3 rounded-xl border p-3.5 text-left transition-colors ${
                      selected
                        ? "border-[var(--vs-primary)] bg-[var(--vs-primary-soft)]/70"
                        : "border-[var(--vs-border)] bg-[var(--vs-surface-subtle)]/55 hover:border-[var(--vs-border-strong)]"
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${
                        selected
                          ? "bg-[var(--vs-primary)] text-[var(--vs-on-primary)]"
                          : "bg-[var(--vs-surface)] text-[var(--vs-primary)]"
                      }`}
                    >
                      {selected ? <CheckCircleIcon className="h-4 w-4" /> : renderInterestIcon(id)}
                    </span>
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-[var(--vs-text)]">{copy.title}</p>
                      <p className="mt-0.5 text-xs text-[var(--vs-text-secondary)]">{copy.hint}</p>
                    </div>
                  </button>
                );
              })}
            </div>
          </section>
        )}

        {/* Screen 2: Who should we consider? (Single-select) */}
        {step === 2 && (
          <section className="space-y-4">
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <h1
                  ref={headingRef}
                  tabIndex={-1}
                  id="onboarding-step-heading"
                  className="text-xl font-semibold tracking-tight text-[var(--vs-text)] focus:outline-none sm:text-2xl"
                >
                  {t.onboarding.householdTitle}
                </h1>
                <span className="rounded-full border border-[var(--vs-border)] bg-[var(--vs-surface-subtle)] px-2.5 py-0.5 text-[11px] font-medium text-[var(--vs-text-muted)]">
                  {t.onboarding.optionalBadge}
                </span>
              </div>
              <p className="text-sm text-[var(--vs-text-secondary)]">
                {t.onboarding.householdSubtitle}
              </p>
            </div>

            <div
              role="radiogroup"
              aria-labelledby="onboarding-step-heading"
              className="space-y-2.5"
            >
              {HOUSEHOLD_OPTIONS.map((id) => {
                const selected = household === id;
                const copy = t.onboarding.householdOptions[id];
                return (
                  <button
                    key={id}
                    type="button"
                    role="radio"
                    aria-checked={selected}
                    onClick={() => setHousehold(id)}
                    className={`flex min-h-[56px] w-full cursor-pointer items-center justify-between gap-3 rounded-xl border p-3.5 text-left transition-colors ${
                      selected
                        ? "border-[var(--vs-primary)] bg-[var(--vs-primary-soft)]/70"
                        : "border-[var(--vs-border)] bg-[var(--vs-surface-subtle)]/55 hover:border-[var(--vs-border-strong)]"
                    }`}
                  >
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-[var(--vs-text)]">{copy.title}</p>
                      <p className="mt-0.5 text-xs text-[var(--vs-text-secondary)]">{copy.hint}</p>
                    </div>
                    <span
                      aria-hidden="true"
                      className={`inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 ${
                        selected
                          ? "border-[var(--vs-primary)] bg-[var(--vs-primary)]"
                          : "border-[var(--vs-border-strong)] bg-[var(--vs-surface)]"
                      }`}
                    >
                      {selected && <span className="h-2 w-2 rounded-full bg-white" />}
                    </span>
                  </button>
                );
              })}
            </div>
          </section>
        )}

        {/* Screen 3: What do you have at home? (Multi-select) */}
        {step === 3 && (
          <section className="space-y-4">
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <h1
                  ref={headingRef}
                  tabIndex={-1}
                  id="onboarding-step-heading"
                  className="text-xl font-semibold tracking-tight text-[var(--vs-text)] focus:outline-none sm:text-2xl"
                >
                  {t.onboarding.equipmentTitle}
                </h1>
                <span className="rounded-full border border-[var(--vs-border)] bg-[var(--vs-surface-subtle)] px-2.5 py-0.5 text-[11px] font-medium text-[var(--vs-text-muted)]">
                  {t.onboarding.optionalBadge}
                </span>
              </div>
              <p className="text-sm text-[var(--vs-text-secondary)]">
                {t.onboarding.equipmentSubtitle}
              </p>
            </div>

            <div className="grid gap-2.5 sm:grid-cols-2">
              {EQUIPMENT_OPTIONS.map((id) => {
                const selected = homeEquipment.includes(id);
                const copy = t.onboarding.equipmentOptions[id];
                return (
                  <button
                    key={id}
                    type="button"
                    role="checkbox"
                    aria-checked={selected}
                    onClick={() => toggleEquipment(id)}
                    className={`flex min-h-[60px] cursor-pointer items-start gap-3 rounded-xl border p-3.5 text-left transition-colors ${
                      selected
                        ? "border-[var(--vs-primary)] bg-[var(--vs-primary-soft)]/70"
                        : "border-[var(--vs-border)] bg-[var(--vs-surface-subtle)]/55 hover:border-[var(--vs-border-strong)]"
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-md border ${
                        selected
                          ? "border-[var(--vs-primary)] bg-[var(--vs-primary)] text-[var(--vs-on-primary)]"
                          : "border-[var(--vs-border-strong)] bg-[var(--vs-surface)] text-transparent"
                      }`}
                    >
                      <CheckCircleIcon className="h-3.5 w-3.5" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-[var(--vs-text)]">{copy.title}</p>
                      <p className="mt-0.5 text-xs text-[var(--vs-text-secondary)]">{copy.hint}</p>
                    </div>
                  </button>
                );
              })}
            </div>
          </section>
        )}

        {/* Screen 4: Location (Explicit GPS permission or manual city/area search) */}
        {step === 4 && (
          <section className="space-y-4">
            <div className="flex items-start gap-2.5">
              <LocationPinIcon className="mt-1 h-5 w-5 shrink-0 text-[var(--vs-primary)]" />
              <div className="space-y-1">
                <h1
                  ref={headingRef}
                  tabIndex={-1}
                  id="onboarding-step-heading"
                  className="text-xl font-semibold tracking-tight text-[var(--vs-text)] focus:outline-none sm:text-2xl"
                >
                  {t.onboarding.locationTitle}
                </h1>
                <p className="text-sm text-[var(--vs-text-secondary)]">
                  {t.onboarding.locationSubtitle}
                </p>
              </div>
            </div>

            <LocationControl
              compact
              t={t}
              language={language}
              selectedArea={airLocation.selectedArea}
              isLocating={airLocation.isLocating}
              isLoadingNearby={airLocation.isLoadingNearby}
              isSearching={airLocation.isSearching}
              searchResults={airLocation.searchResults}
              lastSearchQuery={airLocation.lastSearchQuery}
              uiError={airLocation.uiError}
              canRetryError={airLocation.canRetryError}
              onRetryError={airLocation.retryLastAction}
              searchInputRef={searchInputRef}
              onUseMyLocation={() => airLocation.requestMyLocation(t.locationCard.gpsLabel)}
              onSubmitSearch={(q) => void airLocation.submitManualSearch(q)}
              onSelectSearchResult={airLocation.selectSearchResult}
              onClearSearchResults={airLocation.clearSearchResults}
            />

            {hasLocationLoaded && (
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[var(--vs-primary-soft-border)] bg-[var(--vs-primary-soft)] p-3.5">
                <p className="text-xs font-medium text-[var(--vs-text)] sm:text-sm">
                  {t.onboarding.locationReadyNote}
                </p>
                <Button size="sm" onClick={() => onComplete(buildDraftProfile())}>
                  {t.onboarding.locationSelectedCta}
                </Button>
              </div>
            )}
          </section>
        )}

        {/* Footer actions */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--vs-border)] pt-4">
          <div>
            {step > 1 && (
              <Button variant="outline" onClick={handleBack}>
                {t.onboarding.backButton}
              </Button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {step < totalSteps && (
              <Button variant="ghost" onClick={handleNext}>
                {t.onboarding.skipButton}
              </Button>
            )}
            <Button variant="primary" onClick={handleNext}>
              {step < totalSteps
                ? t.onboarding.nextButton
                : mode === "edit"
                  ? t.onboarding.saveAndClose
                  : t.onboarding.finishButton}
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
}
