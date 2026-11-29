import { lazy, Suspense, useEffect, useState } from "react";
import { AboutDataDialog, type HealthState } from "../components/common/AboutDataDialog";
import { Card } from "../components/common/Card";
import { Skeleton } from "../components/common/Skeleton";
import { MobileBottomNav } from "../components/layout/MobileBottomNav";
import { SiteFooter } from "../components/layout/SiteFooter";
import { SiteHeader } from "../components/layout/SiteHeader";
import { OnboardingFlow } from "../components/onboarding/OnboardingFlow";
import { TodayView } from "../components/views/TodayView";
import { useAirLocation } from "../features/air-data/useAirLocation";
import { usePreferences } from "../features/preferences/usePreferences";
import { enDictionary } from "../i18n/en";
import type { NavSection, TranslationDictionary } from "../i18n/types";
import { getPreferredScrollBehavior } from "../lib/a11y/motion";
import type { HealthResponse } from "../types/air";
import type { UserAirProfile } from "../types/preferences";

const IndoorAirView = lazy(() =>
  import("../components/views/IndoorAirView").then((m) => ({ default: m.IndoorAirView }))
);
const BetterChoicesView = lazy(() =>
  import("../components/views/BetterChoicesView").then((m) => ({ default: m.BetterChoicesView }))
);
const LearnView = lazy(() =>
  import("../components/views/LearnView").then((m) => ({ default: m.LearnView }))
);

const HEALTH_TIMEOUT_MS = 10_000;

function SectionLoadingFallback({ label }: { label: string }) {
  return (
    <Card ariaLabelledBy="section-loading-label">
      <div className="space-y-4" aria-live="polite">
        <p
          id="section-loading-label"
          className="text-sm font-medium text-[var(--vs-text-secondary)]"
        >
          {label}
        </p>
        <Skeleton className="h-24 w-full rounded-xl" />
        <div className="grid gap-4 md:grid-cols-2">
          <Skeleton className="h-32 w-full rounded-xl" />
          <Skeleton className="h-32 w-full rounded-xl" />
        </div>
      </div>
    </Card>
  );
}

export function App() {
  const { language, setLanguage, theme, toggleTheme, profile, saveProfile } = usePreferences();
  const airLocation = useAirLocation();
  const [activeSection, setActiveSection] = useState<NavSection>("today");
  const [aboutOpen, setAboutOpen] = useState(false);
  const [onboardingMode, setOnboardingMode] = useState<"closed" | "first_run" | "edit">(() =>
    profile.completed ? "closed" : "first_run"
  );
  const [health, setHealth] = useState<HealthState>({ status: "loading" });
  const [healthAttempt, setHealthAttempt] = useState(0);
  const [hiDict, setHiDict] = useState<TranslationDictionary | null>(null);

  useEffect(() => {
    if (language !== "hi" || hiDict !== null) return;
    let cancelled = false;
    void import("../i18n/hi")
      .then((mod) => {
        if (!cancelled) setHiDict(mod.hiDictionary);
      })
      .catch(() => {
        // Keep enDictionary fallback cleanly if chunk fails temporarily on poor networks.
      });
    return () => {
      cancelled = true;
    };
  }, [language, hiDict]);

  useEffect(() => {
    const controller = new AbortController();
    let timedOut = false;

    const timer = globalThis.setTimeout(() => {
      timedOut = true;
      controller.abort();
    }, HEALTH_TIMEOUT_MS);

    async function checkHealth() {
      try {
        const response = await fetch("/api/health", { signal: controller.signal });
        if (!response.ok) {
          setHealth({ status: "error" });
          return;
        }
        const data = (await response.json()) as Partial<HealthResponse>;
        if (data?.status !== "ok" || typeof data.version !== "string") {
          setHealth({ status: "error" });
          return;
        }
        setHealth({ status: "ready", data: data as HealthResponse });
      } catch (err) {
        if (err instanceof Error && err.name === "AbortError" && !timedOut) {
          return;
        }
        setHealth({ status: "error" });
      } finally {
        globalThis.clearTimeout(timer);
      }
    }

    void checkHealth();
    return () => {
      globalThis.clearTimeout(timer);
      controller.abort();
    };
  }, [healthAttempt]);

  const handleRetryHealth = () => {
    setHealth({ status: "loading" });
    setHealthAttempt((n) => n + 1);
  };

  const t = language === "hi" && hiDict ? hiDict : enDictionary;

  const handleSelectSection = (section: NavSection) => {
    setOnboardingMode("closed");
    setActiveSection(section);
    window.scrollTo({ top: 0, behavior: getPreferredScrollBehavior() });
  };

  const handleCompleteOnboarding = (nextProfile: UserAirProfile) => {
    saveProfile(nextProfile);
    setOnboardingMode("closed");
    setActiveSection("today");
    window.scrollTo({ top: 0, behavior: getPreferredScrollBehavior() });
  };

  return (
    <div className="flex min-h-screen flex-col bg-[var(--vs-bg)] text-[var(--vs-text)]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-[var(--vs-primary)] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[var(--vs-on-primary)] focus:shadow-md"
      >
        {t.a11y.skipToContent}
      </a>

      <SiteHeader
        t={t}
        activeSection={activeSection}
        onSelectSection={handleSelectSection}
        language={language}
        onChangeLanguage={setLanguage}
        theme={theme}
        onToggleTheme={toggleTheme}
        onOpenAbout={() => setAboutOpen(true)}
      />

      <main
        id="main-content"
        tabIndex={-1}
        className="mx-auto w-full max-w-6xl flex-1 px-3 py-5 sm:px-6 sm:py-7"
      >
        {onboardingMode !== "closed" ? (
          <OnboardingFlow
            mode={onboardingMode}
            t={t}
            language={language}
            onChangeLanguage={setLanguage}
            initialProfile={profile}
            airLocation={airLocation}
            onComplete={handleCompleteOnboarding}
            onSkipAll={handleCompleteOnboarding}
          />
        ) : (
          <>
            {activeSection === "today" && (
              <TodayView
                t={t}
                language={language}
                airLocation={airLocation}
                profile={profile}
                onOpenOnboarding={() => setOnboardingMode("edit")}
                onNavigate={handleSelectSection}
              />
            )}
            {activeSection !== "today" && (
              <Suspense fallback={<SectionLoadingFallback label={t.a11y.loadingView} />}>
                {activeSection === "indoor" && (
                  <IndoorAirView
                    t={t}
                    language={language}
                    snapshot={airLocation.activeSnapshot}
                    profile={profile}
                    onNavigateToday={() => handleSelectSection("today")}
                  />
                )}
                {activeSection === "choices" && (
                  <BetterChoicesView
                    t={t}
                    language={language}
                    snapshot={airLocation.activeSnapshot}
                    profile={profile}
                    onNavigateToday={() => handleSelectSection("today")}
                  />
                )}
                {activeSection === "learn" && <LearnView t={t} />}
              </Suspense>
            )}
          </>
        )}
      </main>

      <SiteFooter t={t} health={health} onOpenAbout={() => setAboutOpen(true)} />

      <MobileBottomNav t={t} activeSection={activeSection} onSelectSection={handleSelectSection} />

      <AboutDataDialog
        open={aboutOpen}
        onClose={() => setAboutOpen(false)}
        t={t}
        health={health}
        onRetryHealth={handleRetryHealth}
      />
    </div>
  );
}
