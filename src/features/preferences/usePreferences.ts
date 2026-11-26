import { useEffect, useState } from "react";
import type { Language, ThemePreference } from "../../i18n/types";

const STORAGE_KEY_LANG = "vayusetu_language";
const STORAGE_KEY_THEME = "vayusetu_theme";

function readStoredLanguage(): Language {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY_LANG);
    return saved === "hi" ? "hi" : "en";
  } catch {
    return "en";
  }
}

function readStoredTheme(): Exclude<ThemePreference, "system"> {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY_THEME);
    if (saved === "dark" || saved === "light") {
      return saved;
    }
  } catch {
    // Ignore storage access errors in restricted browsing contexts.
  }

  if (typeof window !== "undefined" && typeof window.matchMedia === "function") {
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }

  return "light";
}

export function usePreferences() {
  const [language, setLanguage] = useState<Language>(() => readStoredLanguage());
  const [theme, setTheme] = useState<"light" | "dark">(() => readStoredTheme());

  useEffect(() => {
    document.documentElement.lang = language;
    try {
      window.localStorage.setItem(STORAGE_KEY_LANG, language);
    } catch {
      // Ignore storage quota/security errors.
    }
  }, [language]);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
    try {
      window.localStorage.setItem(STORAGE_KEY_THEME, theme);
    } catch {
      // Ignore storage quota/security errors.
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };

  return {
    language,
    setLanguage,
    theme,
    setTheme,
    toggleTheme,
  };
}
