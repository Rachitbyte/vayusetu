import type { NavSection, TranslationDictionary } from "../../i18n/types";
import { BookOpenIcon, HomeAirIcon, LeafChoiceIcon, TodayNavIcon } from "../common/Icons";

interface MobileBottomNavProps {
  t: TranslationDictionary;
  activeSection: NavSection;
  onSelectSection: (section: NavSection) => void;
}

const navOrder: NavSection[] = ["today", "indoor", "choices", "learn"];

function renderMobileIcon(section: NavSection) {
  switch (section) {
    case "today":
      return <TodayNavIcon className="h-5 w-5 shrink-0" />;
    case "indoor":
      return <HomeAirIcon className="h-5 w-5 shrink-0" />;
    case "choices":
      return <LeafChoiceIcon className="h-5 w-5 shrink-0" />;
    case "learn":
      return <BookOpenIcon className="h-5 w-5 shrink-0" />;
  }
}

export function MobileBottomNav({ t, activeSection, onSelectSection }: MobileBottomNavProps) {
  return (
    <nav
      aria-label={t.a11y.mobileNavLabel}
      className="fixed inset-x-0 bottom-0 z-30 border-t border-[var(--vs-border-strong)] bg-[var(--vs-surface)]/95 backdrop-blur-xs md:hidden"
    >
      <div className="grid grid-cols-4">
        {navOrder.map((section) => {
          const isActive = activeSection === section;
          return (
            <button
              key={section}
              type="button"
              aria-current={isActive ? "page" : undefined}
              onClick={() => onSelectSection(section)}
              className={`relative flex min-h-[56px] cursor-pointer flex-col items-center justify-center gap-0.5 px-1 py-1.5 text-[11px] font-medium transition-colors ${
                isActive
                  ? "bg-[var(--vs-primary-soft)]/60 text-[var(--vs-primary)]"
                  : "text-[var(--vs-text-secondary)] hover:bg-[var(--vs-surface-subtle)]"
              }`}
            >
              {isActive && (
                <span
                  aria-hidden="true"
                  className="absolute inset-x-3 top-0 h-0.5 rounded-b-full bg-[var(--vs-primary)]"
                />
              )}
              {renderMobileIcon(section)}
              <span className="max-w-full truncate">{t.nav[section].shortLabel}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
