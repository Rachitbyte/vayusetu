import { useEffect, useState } from "react";
import { AboutDataDialog, type HealthState } from "../components/common/AboutDataDialog";
import { MobileBottomNav } from "../components/layout/MobileBottomNav";
import { SiteFooter } from "../components/layout/SiteFooter";
import { SiteHeader } from "../components/layout/SiteHeader";
import { BetterChoicesView } from "../components/views/BetterChoicesView";
import { IndoorAirView } from "../components/views/IndoorAirView";
import { LearnView } from "../components/views/LearnView";
import { TodayView } from "../components/views/TodayView";
import { useAirLocation } from "../features/air-data/useAirLocation";
import { usePreferences } from "../features/preferences/usePreferences";
import { enDictionary } from "../i18n/en";
import { hiDictionary } from "../i18n/hi";
import type { NavSection } from "../i18n/types";
import type { HealthResponse } from "../types/air";

export function App() {
  const { language, setLanguage, theme, toggleTheme } = usePreferences();
  const airLocation = useAirLocation();
  const [activeSection, setActiveSection] = useState<NavSection>("today");
  const [aboutOpen, setAboutOpen] = useState(false);
  const [health, setHealth] = useState<HealthState>({ status: "loading" });

  const t = language === "hi" ? hiDictionary : enDictionary;

  useEffect(() => {
    const controller = new AbortController();

    async function checkHealth() {
      try {
        const response = await fetch("/api/health", { signal: controller.signal });
        if (!response.ok) {
          setHealth({ status: "error" });
          return;
        }
        const data = (await response.json()) as HealthResponse;
        setHealth({ status: "ready", data });
      } catch (err) {
        if (err instanceof Error && err.name === "AbortError") {
          return;
        }
        setHealth({ status: "error" });
      }
    }

    void checkHealth();
    return () => controller.abort();
  }, []);

  const handleSelectSection = (section: NavSection) => {
    setActiveSection(section);
    window.scrollTo({ top: 0 });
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
        {activeSection === "today" && (
          <TodayView
            t={t}
            language={language}
            airLocation={airLocation}
            onNavigate={handleSelectSection}
          />
        )}
        {activeSection === "indoor" && (
          <IndoorAirView
            t={t}
            language={language}
            snapshot={airLocation.activeSnapshot}
            onNavigateToday={() => handleSelectSection("today")}
          />
        )}
        {activeSection === "choices" && (
          <BetterChoicesView
            t={t}
            language={language}
            snapshot={airLocation.activeSnapshot}
            onNavigateToday={() => handleSelectSection("today")}
          />
        )}
        {activeSection === "learn" && <LearnView t={t} />}
      </main>

      <SiteFooter t={t} health={health} onOpenAbout={() => setAboutOpen(true)} />

      <MobileBottomNav t={t} activeSection={activeSection} onSelectSection={handleSelectSection} />

      <AboutDataDialog open={aboutOpen} onClose={() => setAboutOpen(false)} t={t} health={health} />
    </div>
  );
}
