import type {
  CommuteContextBand,
  CommuteExposureStatus,
  CommuteOptionId,
  EverydayActionItem,
  EverydayStepId,
  HouseholdChoiceId,
  PersonalizedFocusKey,
  ResponsibleConsumptionId,
  SustainableHabitId,
} from "../types/choices";
import type {
  IndoorActionCardId,
  IndoorActionStatusKey,
  IndoorMatchReasonKey,
} from "../lib/indoor/indoorFocusPlan";
import type { ConciseChoiceId } from "../lib/choices/choicesFocusPlan";
import type {
  IndoorPurifierTopicId,
  IndoorRoomId,
  IndoorRoutinePeriodId,
  IndoorSourceId,
  IndoorVentilationMode,
  OutdoorContextState,
  VentilationRuleId,
} from "../types/indoor";
import type {
  ActionStatusBadgeKey,
  ConciseActionBand,
  PersonalizedActionId,
  TodayMeaningKey,
  TopActionCard,
} from "../lib/planner/personalizedActions";
import type { FocusInterestId, HomeEquipmentId, HouseholdGroupId } from "../types/preferences";
import type {
  IndoorActionId,
  IndoorWindowPolicy,
  PlannerActivityId,
  PlannerActivityStatus,
  PlannerActivityVariantKey,
  PlannerDominantModifier,
  PlannerPriorityKey,
  TimeOfDayPeriod,
  TimeOfDayVariantKey,
  TravelExposureBand,
  TravelOptionId,
} from "../types/planner";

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
    loadingView: string;
  };
  nav: Record<NavSection, { label: string; shortLabel: string; description: string }>;
  controls: {
    langEn: string;
    langHi: string;
    themeLight: string;
    themeDark: string;
    aboutData: string;
    useMyLocation: string;
    locating: string;
    changeLocation: string;
    searchLabel: string;
    searchPlaceholder: string;
    searchButton: string;
    searching: string;
    refresh: string;
    retry: string;
    viewSource: string;
    selectStation: string;
    selectedStation: string;
    editPreferences: string;
  };
  onboarding: {
    stepLabel: string;
    ofLabel: string;
    optionalBadge: string;
    backButton: string;
    nextButton: string;
    skipButton: string;
    finishButton: string;
    skipToDashboard: string;
    editTitle: string;
    saveAndClose: string;
    interestsTitle: string;
    interestsSubtitle: string;
    interests: Record<FocusInterestId, { title: string; hint: string }>;
    householdTitle: string;
    householdSubtitle: string;
    householdOptions: Record<HouseholdGroupId, { title: string; hint: string }>;
    equipmentTitle: string;
    equipmentSubtitle: string;
    equipmentOptions: Record<HomeEquipmentId, { title: string; hint: string }>;
    locationTitle: string;
    locationSubtitle: string;
    locationReadyNote: string;
    locationSelectedCta: string;
  };
  locationCard: {
    eyebrow: string;
    title: string;
    subtitle: string;
    privacyNote: string;
    currentSelectionLabel: string;
    notSelectedYet: string;
    gpsLabel: string;
    searchShortWarning: string;
    searchResultsTitle: string;
    searchNoResultsTitle: string;
    searchNoResultsBody: string;
    geoErrors: {
      permission_denied: { title: string; body: string };
      position_unavailable: { title: string; body: string };
      timeout: { title: string; body: string };
      unsupported: { title: string; body: string };
      insecure_context: { title: string; body: string };
    };
    apiErrors: {
      rate_limited: { title: string; body: string };
      invalid_input: { title: string; body: string };
      service_unavailable: { title: string; body: string };
      network: { title: string; body: string };
    };
  };
  today: {
    statusCardTitle: string;
    promptSelectBadge: string;
    promptSelectHeading: string;
    promptSelectBody: string;
    loadingHeading: string;
    loadingBody: string;
    noNearbyTitle: string;
    noNearbyBody: string;
    staleWarningTitle: string;
    staleWarningBody: string;
    delayedWarningBody: string;
    aqiLabel: string;
    aqiCalculatedNote: string;
    aqiUnavailableNote: string;
    dominantPollutantLabel: string;
    pollutantsPreviewLabel: string;
    subIndexUnitShort: string;
    stationLabel: string;
    distanceLabel: string;
    sourceLabel: string;
    observedLabel: string;
    fetchedLabel: string;
    freshnessLabel: string;
    confidenceLabel: string;
    selectionReasonLabel: string;
    freshnessLabels: Record<"fresh" | "delayed" | "stale" | "unknown", string>;
    confidenceLabels: Record<
      "good_local_match" | "use_with_caution" | "limited_data" | "unavailable",
      string
    >;
    aqiCategories: Record<
      "Good" | "Satisfactory" | "Moderate" | "Poor" | "Very Poor" | "Severe",
      string
    >;
    aqiScaleTitle: string;
    aqiScaleCurrentMarker: string;
    dominantPollutantReasonTitle: string;
    dominantPollutantUnavailableNote: string;
    pollutantBreakdownTitle: string;
    pollutantBreakdownSubtitle: string;
    pollutantDominantBadge: string;
    pollutantUnavailable: string;
    pollutantUnavailableNote: string;
    pollutantSubIndexUnit: string;
    pollutantRangeLabel: string;
    pollutantInfo: Record<
      "pm25" | "pm10" | "no2" | "so2" | "co" | "o3" | "nh3",
      {
        name: string;
        shortDesc: string;
        whyItMatters: string;
      }
    >;
    precautions: {
      title: string;
      subtitle: string;
      nonMedicalNote: string;
      limitationNote: string;
      staleNote: string;
      unavailableTitle: string;
      unavailableBody: string;
      byCategory: Record<
        "Good" | "Satisfactory" | "Moderate" | "Poor" | "Very Poor" | "Severe",
        {
          headline: string;
          steps: string[];
        }
      >;
    };
    alternativesTitle: string;
    alternativesSubtitle: string;
    concise: {
      locationPromptCompact: string;
      reliabilityHeading: string;
      mainPollutantChip: string;
      meanings: Record<TodayMeaningKey, string>;
      actionsHeading: string;
      actionStatuses: Record<ActionStatusBadgeKey, string>;
      actions: Record<
        PersonalizedActionId,
        {
          title: string;
          byBand: Record<ConciseActionBand, string>;
        }
      >;
      detailsHeading: string;
      detailsSubtitle: string;
      pollutantsSectionTitle: string;
      stationSectionTitle: string;
      whySectionTitle: string;
      whyIntroLabel: string;
      reasonBadges: Record<TopActionCard["matchedReasonKey"], string>;
      supportingHeading: string;
    };
    plannerTitle: string;
    plannerSubtitle: string;
    planner: {
      summaryTitle: string;
      noStationTitle: string;
      noStationBody: string;
      staleAlert: string;
      delayedAlert: string;
      unavailableAqiAlert: string;
      partialPollutantsNote: string;
      missingCorePollutantsNote: string;
      priorities: Record<PlannerPriorityKey, { headline: string; summary: string }>;
      activitiesTitle: string;
      activitiesSubtitle: string;
      statuses: Record<PlannerActivityStatus, string>;
      reasonLabel: string;
      alternativeLabel: string;
      dominantNotes: Record<PlannerDominantModifier, string>;
      activities: Record<
        PlannerActivityId,
        {
          title: string;
          variants: Record<
            PlannerActivityVariantKey,
            {
              reason: string;
              alternative: string;
            }
          >;
        }
      >;
      timelineTitle: string;
      timelineHonestyNote: string;
      timelineOzoneExtra: string;
      periods: Record<
        TimeOfDayPeriod,
        {
          label: string;
          timeHint: string;
          byVariant: Record<TimeOfDayVariantKey, string>;
        }
      >;
      travelTitle: string;
      travelSubtitle: string;
      travelOptions: Record<
        TravelOptionId,
        {
          title: string;
          detail: string;
          byExposure: Record<TravelExposureBand, string>;
        }
      >;
      indoorTitle: string;
      indoorSubtitle: string;
      windowsPolicyNote: Record<IndoorWindowPolicy, string>;
      indoorItems: Record<
        IndoorActionId,
        {
          title: string;
          detail: string;
        }
      >;
    };
    quickLinksTitle: string;
    goToIndoor: string;
    goToChoices: string;
    goToLearn: string;
  };
  indoor: {
    title: string;
    subtitle: string;
    disclaimer: string;
    coach: {
      overviewTitle: string;
      outdoorVsIndoorTitle: string;
      outdoorVsIndoorPoints: string[];
      outdoorContextLabel: string;
      selectLocationCta: string;
      contextStates: Record<
        OutdoorContextState,
        {
          badge: string;
          headline: string;
          detail: string;
        }
      >;
      ventilationTitle: string;
      ventilationSubtitle: string;
      ventilationHonestyNote: string;
      ventilationModes: Record<
        IndoorVentilationMode,
        {
          badge: string;
          headline: string;
          summary: string;
        }
      >;
      ventilationRules: Record<
        VentilationRuleId,
        {
          title: string;
          byMode: Record<IndoorVentilationMode, string>;
        }
      >;
      sourcesTitle: string;
      sourcesSubtitle: string;
      particulateContextNote: string;
      sourceImpactLabel: string;
      sourceActionLabel: string;
      sources: Record<
        IndoorSourceId,
        {
          title: string;
          impact: string;
          action: string;
        }
      >;
      purifierTitle: string;
      purifierSubtitle: string;
      purifierMedicalNote: string;
      purifiers: Record<
        IndoorPurifierTopicId,
        {
          title: string;
          detail: string;
          caveat: string;
        }
      >;
      roomsTitle: string;
      roomsSubtitle: string;
      rooms: Record<
        IndoorRoomId,
        {
          title: string;
          focus: string;
          tips: string[];
          modeNote: Record<IndoorVentilationMode, string>;
        }
      >;
      routineTitle: string;
      routineSubtitle: string;
      routineHonestyNote: string;
      routine: Record<
        IndoorRoutinePeriodId,
        {
          label: string;
          windowHint: string;
          practice: string;
        }
      >;
    };
    focus: {
      title: string;
      heroEyebrow: string;
      outdoorBoundaryBadge: string;
      summaryByMode: Record<IndoorVentilationMode, string>;
      staleOutdoorReminder: string;
      particulateNote: string;
      actionsHeading: string;
      equipmentHint: string;
      selectLocationCta: string;
      statusLabels: Record<IndoorActionStatusKey, string>;
      reasonLabels: Record<IndoorMatchReasonKey, string>;
      actions: Record<
        IndoorActionCardId,
        {
          title: string;
          byMode: Record<IndoorVentilationMode, string>;
        }
      >;
      detailsHeading: string;
      whyMattersTitle: string;
      whyMattersPoints: string[];
      learnMoreTitle: string;
      learnMorePoints: Array<{
        title: string;
        detail: string;
      }>;
    };
  };
  choices: {
    title: string;
    subtitle: string;
    distinctionTitle: string;
    distinctionBody: string;
    personalizedTitle: string;
    personalizedSubtitle: string;
    selectLocationCta: string;
    plannerAlignmentLabel: string;
    particulateAlert: string;
    focusByKey: Record<
      PersonalizedFocusKey,
      {
        badge: string;
        headline: string;
        body: string;
      }
    >;
    commutingTitle: string;
    commutingSubtitle: string;
    commuteStatuses: Record<CommuteExposureStatus, string>;
    commuteLabels: {
      whatItIs: string;
      whenItMakesSense: string;
      practicalBenefit: string;
      safetyLimitation: string;
      currentExposureNote: string;
    };
    commuting: Record<
      CommuteOptionId,
      {
        title: string;
        whatItIs: string;
        whenItMakesSense: string;
        practicalBenefit: string;
        safetyLimitation: string;
        byBand: Record<CommuteContextBand, string>;
      }
    >;
    habitsTitle: string;
    habitsSubtitle: string;
    habits: Record<
      SustainableHabitId,
      {
        title: string;
        detail: string;
        practicalStep: string;
      }
    >;
    householdTitle: string;
    householdSubtitle: string;
    household: Record<
      HouseholdChoiceId,
      {
        title: string;
        detail: string;
        caveat: string;
      }
    >;
    consumptionTitle: string;
    consumptionSubtitle: string;
    consumption: Record<
      ResponsibleConsumptionId,
      {
        title: string;
        detail: string;
      }
    >;
    everydayTitle: string;
    everydaySubtitle: string;
    everydayResetLabel: string;
    everydayProgressLabel: string;
    everydayPrivacyNote: string;
    everyday: Record<
      EverydayStepId,
      {
        timeLabel: string;
        actionTitle: string;
        detail: string;
        byExposureMode: Record<EverydayActionItem["exposureMode"], string>;
      }
    >;
    focus: {
      title: string;
      heroEyebrow: string;
      exposureVsEmissionPill: string;
      headlineByBand: Record<CommuteContextBand, string>;
      exposureNoteLabel: string;
      primaryHeading: string;
      primaryBadge: string;
      alternativesHeading: string;
      alternativeBadge: string;
      outdoorCautionBanner: string;
      selectLocationCta: string;
      items: Record<
        ConciseChoiceId,
        {
          title: string;
          byBand: Record<CommuteContextBand, string>;
          exposureTip: string;
        }
      >;
      whyChoiceTitle: string;
      whyChoiceSummaryByBand: Record<CommuteContextBand, string>;
      distinctionSummary: string;
      dailyHabitsHeading: string;
      dailyHabits: string[];
    };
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
