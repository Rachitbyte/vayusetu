export type Language = "en" | "hi";

export type ThemePreference = "light" | "dark" | "system";

export type NavSection = "today" | "indoor" | "choices" | "learn";

export interface AqiBandInfo {
  id: "good" | "satisfactory" | "moderate" | "poor" | "very_poor" | "severe";
  range: string;
  label: string;
  summary: string;
  swatchHex: string;
  badgeClass: string;
}

export interface PollutantGlossaryItem {
  code: string;
  name: string;
  unit: string;
  description: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface GuidanceItem {
  id: string;
  title: string;
  detail: string;
  caveat?: string;
}

export interface TranslationDictionary {
  brand: {
    name: string;
    nativeName: string;
    tagline: string;
    shortBadge: string;
  };
  a11y: {
    skipToContent: string;
    primaryNavLabel: string;
    mobileNavLabel: string;
    languageGroupLabel: string;
    themeToggleLabel: string;
    openAboutDialog: string;
    closeDialog: string;
    backToTop: string;
  };
  nav: Record<NavSection, { label: string; shortLabel: string; description: string }>;
  controls: {
    langEn: string;
    langHi: string;
    themeLight: string;
    themeDark: string;
    aboutData: string;
    useMyLocation: string;
    changeLocation: string;
    searchLabel: string;
    searchPlaceholder: string;
    searchButton: string;
    refresh: string;
  };
  locationCard: {
    eyebrow: string;
    title: string;
    subtitle: string;
    privacyNote: string;
    pendingTitle: string;
    pendingLocationClick: string;
    pendingSearchSubmit: string;
    emptySearchWarning: string;
    currentSelectionLabel: string;
    notSelectedYet: string;
  };
  today: {
    statusCardTitle: string;
    unavailableBadge: string;
    noReadingsHeading: string;
    noReadingsBody: string;
    stationLabel: string;
    distanceLabel: string;
    sourceLabel: string;
    observedLabel: string;
    freshnessLabel: string;
    confidenceLabel: string;
    notConnectedValue: string;
    plannerTitle: string;
    plannerSubtitle: string;
    plannerNotice: string;
    plannerCategories: GuidanceItem[];
    quickLinksTitle: string;
    goToIndoor: string;
    goToChoices: string;
    goToLearn: string;
  };
  indoor: {
    title: string;
    subtitle: string;
    disclaimer: string;
    coreActionsTitle: string;
    actions: GuidanceItem[];
    mythsTitle: string;
    myths: GuidanceItem[];
  };
  choices: {
    title: string;
    subtitle: string;
    distinctionTitle: string;
    distinctionBody: string;
    optionsTitle: string;
    options: GuidanceItem[];
    actionLogTitle: string;
    actionLogEmpty: string;
    actionLogPrivacy: string;
  };
  learn: {
    title: string;
    subtitle: string;
    bandsTitle: string;
    bandsNote: string;
    rangeCol: string;
    categoryCol: string;
    contextCol: string;
    bands: AqiBandInfo[];
    pollutantsTitle: string;
    pollutants: PollutantGlossaryItem[];
    limitationsTitle: string;
    limitations: string[];
    faqTitle: string;
    faqs: FaqItem[];
    medicalDisclaimerTitle: string;
    medicalDisclaimer: string;
  };
  aboutModal: {
    title: string;
    intro: string;
    points: string[];
    healthHeading: string;
    healthLoading: string;
    healthReady: string;
    healthError: string;
  };
  footer: {
    promise: string;
    phaseLabel: string;
    serviceLabel: string;
    serviceChecking: string;
    serviceOk: string;
    serviceDown: string;
  };
}
