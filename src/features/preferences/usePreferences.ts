import { useCallback, useEffect, useState } from "react";
import type { Language, ThemePreference } from "../../i18n/types";
import {
  DEFAULT_USER_AIR_PROFILE,
  type FocusInterestId,
  type HomeEquipmentId,
  type HouseholdGroupId,
  type UserAirProfile,
} from "../../types/preferences";

const STORAGE_KEY_LANG = "vayusetu_language";
const STORAGE_KEY_THEME = "vayusetu_theme";
const STORAGE_KEY_PROFILE = "vayusetu_profile_v1";

const VALID_INTERESTS = new Set<FocusInterestId>([
  "indoor_home",
  "outdoor_exercise",
  "daily_commute",
  "family_children",
  "outdoor_work",
  "local_awareness",
]);

const VALID_HOUSEHOLDS = new Set<HouseholdGroupId>([
  "just_me",
  "family_and_me",
  "children",
  "older_adults",
  "everyone",
]);

const VALID_EQUIPMENT = new Set<HomeEquipmentId>([
  "ac",
  "purifier",
  "kitchen_exhaust",
  "none",
  "not_sure",
]);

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

function readStoredProfile(): UserAirProfile {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY_PROFILE);
    if (!raw) return DEFAULT_USER_AIR_PROFILE;
    const parsed = JSON.parse(raw) as Partial<UserAirProfile>;
    if (!parsed || typeof parsed !== "object") return DEFAULT_USER_AIR_PROFILE;

    const interests = Array.isArray(parsed.interests)
      ? parsed.interests.filter((item): item is FocusInterestId =>
          VALID_INTERESTS.has(item as FocusInterestId)
        )
      : [];
    const household = VALID_HOUSEHOLDS.has(parsed.household as HouseholdGroupId)
      ? (parsed.household as HouseholdGroupId)
      : DEFAULT_USER_AIR_PROFILE.household;
    const homeEquipment = Array.isArray(parsed.homeEquipment)
      ? parsed.homeEquipment.filter((item): item is HomeEquipmentId =>
          VALID_EQUIPMENT.has(item as HomeEquipmentId)
        )
      : [];

    return {
      completed: Boolean(parsed.completed),
      interests,
      household,
      homeEquipment,
    };
  } catch {
    return DEFAULT_USER_AIR_PROFILE;
  }
}

export function usePreferences() {
  const [language, setLanguage] = useState<Language>(() => readStoredLanguage());
  const [theme, setTheme] = useState<"light" | "dark">(() => readStoredTheme());
  const [profile, setProfile] = useState<UserAirProfile>(() => readStoredProfile());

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

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY_PROFILE, JSON.stringify(profile));
    } catch {
      // Ignore storage quota/security errors.
    }
  }, [profile]);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  }, []);

  const saveProfile = useCallback((next: UserAirProfile) => {
    setProfile(next);
  }, []);

  return {
    language,
    setLanguage,
    theme,
    setTheme,
    toggleTheme,
    profile,
    saveProfile,
  };
}
