import type { Language, NavSection, TranslationDictionary } from "../../i18n/types";
import {
  BookOpenIcon,
  BrandMarkIcon,
  HomeAirIcon,
  InfoCircleIcon,
  LeafChoiceIcon,
  MoonIcon,
  SunIcon,
  TodayNavIcon,
} from "../common/Icons";

interface SiteHeaderProps {
  t: TranslationDictionary;
  activeSection: NavSection;
  onSelectSection: (section: NavSection) => void;
  language: Language;
  onChangeLanguage: (lang: Language) => void;
  theme: "light" | "dark";
  onToggleTheme: () => void;
  onOpenAbout: () => void;
}

const navOrder: NavSection[] = ["today", "indoor", "choices", "learn"];

function renderNavIcon(section: NavSection) {
  switch (section) {
    case "today":
      return <TodayNavIcon className="h-4 w-4 shrink-0" />;
    case "indoor":
      return <HomeAirIcon className="h-4 w-4 shrink-0" />;
    case "choices":
      return <LeafChoiceIcon className="h-4 w-4 shrink-0" />;
    case "learn":
      return <BookOpenIcon className="h-4 w-4 shrink-0" />;
  }
}

export function SiteHeader({
  t,
  activeSection,
  onSelectSection,
  language,
  onChangeLanguage,
  theme,
  onToggleTheme,
  onOpenAbout,
}: SiteHeaderProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-[var(--vs-border)] bg-[var(--vs-surface)]/95 backdrop-blur-xs">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-2 px-3 py-2.5 sm:px-6">
        {/* Brand identity */}
        <a
          href="#main-content"
          onClick={(e) => {
            e.preventDefault();
            onSelectSection("today");
          }}
          className="flex min-w-0 items-center gap-2.5 rounded-lg py-0.5 text-left"
        >
          <span
            aria-hidden="true"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[var(--vs-primary)] text-[var(--vs-on-primary)] shadow-xs"
          >
            <BrandMarkIcon className="h-5 w-5" />
          </span>
          <span className="min-w-0">
            <span className="block truncate text-sm font-semibold tracking-tight text-[var(--vs-text)] sm:text-base">
              {t.brand.name}{" "}
              <span className="font-normal text-[var(--vs-text-muted)]">
                ({t.brand.nativeName})
              </span>
            </span>
            <span className="hidden text-xs text-[var(--vs-text-muted)] sm:block">
              {t.brand.tagline}
            </span>
          </span>
        </a>

        {/* Desktop inline navigation (1024px+) */}
        <nav aria-label={t.a11y.primaryNavLabel} className="hidden items-center gap-1 lg:flex">
          {navOrder.map((section) => {
            const isActive = activeSection === section;
            return (
              <button
                key={section}
                type="button"
                aria-current={isActive ? "page" : undefined}
                onClick={() => onSelectSection(section)}
                className={`inline-flex min-h-[40px] cursor-pointer items-center gap-2 rounded-lg px-3 py-1.5 text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-[var(--vs-primary-soft)] text-[var(--vs-primary)]"
                    : "text-[var(--vs-text-secondary)] hover:bg-[var(--vs-surface-subtle)] hover:text-[var(--vs-text)]"
                }`}
              >
                {renderNavIcon(section)}
                <span>{t.nav[section].label}</span>
              </button>
            );
          })}
        </nav>

        {/* Global utility controls */}
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <div
            role="group"
            aria-label={t.a11y.languageGroupLabel}
            className="inline-flex rounded-lg border border-[var(--vs-border-strong)] bg-[var(--vs-surface-subtle)] p-0.5"
          >
            <button
              type="button"
              aria-pressed={language === "en"}
              onClick={() => onChangeLanguage("en")}
              className={`min-h-[44px] cursor-pointer rounded-md px-2.5 text-xs font-semibold transition-colors sm:min-h-[38px] ${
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
              className={`min-h-[44px] cursor-pointer rounded-md px-2.5 text-xs font-semibold transition-colors sm:min-h-[38px] ${
                language === "hi"
                  ? "bg-[var(--vs-primary)] text-[var(--vs-on-primary)]"
                  : "text-[var(--vs-text-secondary)] hover:text-[var(--vs-text)]"
              }`}
            >
              हिन्दी
            </button>
          </div>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={t.a11y.themeToggleLabel}
            aria-pressed={theme === "dark"}
            className="inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center gap-1.5 rounded-lg border border-[var(--vs-border-strong)] bg-[var(--vs-surface)] px-2.5 text-xs font-medium text-[var(--vs-text)] hover:bg-[var(--vs-surface-subtle)] sm:min-h-[40px]"
          >
            {theme === "dark" ? (
              <SunIcon className="h-4 w-4 shrink-0" />
            ) : (
              <MoonIcon className="h-4 w-4 shrink-0" />
            )}
            <span className="hidden sm:inline">
              {theme === "dark" ? t.controls.themeLight : t.controls.themeDark}
            </span>
          </button>

          <button
            type="button"
            onClick={onOpenAbout}
            aria-label={t.a11y.openAboutDialog}
            className="hidden min-h-[40px] cursor-pointer items-center gap-1.5 rounded-lg border border-[var(--vs-border)] bg-[var(--vs-surface-subtle)] px-3 text-xs font-medium text-[var(--vs-text-secondary)] hover:text-[var(--vs-text)] sm:inline-flex"
          >
            <InfoCircleIcon className="h-4 w-4 shrink-0" />
            <span>{t.controls.aboutData}</span>
          </button>
        </div>
      </div>

      {/* Tablet navigation strip (768px - 1023px) */}
      <nav
        aria-label={`${t.a11y.primaryNavLabel} (tablet)`}
        className="hidden border-t border-[var(--vs-border)] bg-[var(--vs-surface)] px-6 py-1.5 md:flex lg:hidden"
      >
        <div className="mx-auto flex w-full max-w-6xl items-center gap-2">
          {navOrder.map((section) => {
            const isActive = activeSection === section;
            return (
              <button
                key={section}
                type="button"
                aria-current={isActive ? "page" : undefined}
                onClick={() => onSelectSection(section)}
                className={`inline-flex min-h-[40px] flex-1 cursor-pointer items-center justify-center gap-2 rounded-lg px-3 py-1.5 text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-[var(--vs-primary-soft)] text-[var(--vs-primary)]"
                    : "text-[var(--vs-text-secondary)] hover:bg-[var(--vs-surface-subtle)] hover:text-[var(--vs-text)]"
                }`}
              >
                {renderNavIcon(section)}
                <span>{t.nav[section].label}</span>
              </button>
            );
          })}
        </div>
      </nav>
    </header>
  );
}
