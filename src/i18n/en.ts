import type { TranslationDictionary } from "./types";

export const enDictionary: TranslationDictionary = {
  brand: {
    name: "VayuSetu",
    nativeName: "वायुसेतु",
    tagline: "Urban Air Quality Assistant",
    shortBadge: "EN / हिं",
  },
  a11y: {
    skipToContent: "Skip to main content",
    primaryNavLabel: "Primary navigation",
    mobileNavLabel: "Mobile navigation",
    languageGroupLabel: "Language selection",
    themeToggleLabel: "Switch color theme",
    openAboutDialog: "Open data sources and privacy details",
    closeDialog: "Close dialog",
    backToTop: "Back to top",
  },
  nav: {
    today: {
      label: "Today",
      shortLabel: "Today",
      description: "Nearby air quality status and Smart Air Day Planner",
    },
    indoor: {
      label: "Indoor Air",
      shortLabel: "Indoor",
      description: "Practical household guidance and filtration basics",
    },
    choices: {
      label: "Better Choices",
      shortLabel: "Choices",
      description: "Lower-emission commute options and local action log",
    },
    learn: {
      label: "Learn",
      shortLabel: "Learn",
      description: "Indian National AQI guide, pollutants, and FAQs",
    },
  },
  controls: {
    langEn: "English",
    langHi: "हिन्दी",
    themeLight: "Light",
    themeDark: "Dark",
    aboutData: "About data",
    useMyLocation: "Use my location",
    locating: "Getting location...",
    changeLocation: "Change location",
    searchLabel: "Search city or area",
    searchPlaceholder: "e.g., Ahmedabad, Bengaluru, Patna",
    searchButton: "Search",
    searching: "Searching...",
    refresh: "Refresh",
    retry: "Retry",
    viewSource: "View source",
    selectStation: "View station",
    selectedStation: "Selected",
  },
  locationCard: {
    eyebrow: "Location & Station Context",
    title: "Understand the air near you — with verified station context",
    subtitle:
      "Tap Use my location or search a city to match nearby monitoring stations within 25 km. Station name, distance, source, and observation time are always shown.",
    privacyNote:
      "No login required. Location permission is only requested when you tap Use my location, and exact GPS coordinates are never saved by default.",
    currentSelectionLabel: "Selected area",
    notSelectedYet: "Tap Use my location or search a city",
    gpsLabel: "Current device location",
    searchShortWarning: "Enter at least 2 characters for a city or station name.",
    searchResultsTitle: "Matching monitoring stations",
    searchNoResultsTitle: "No matching monitoring stations found",
    searchNoResultsBody:
      "Check the spelling or try a nearby major city name. Smaller towns without a CPCB monitor may not appear in search.",
    geoErrors: {
      permission_denied: {
        title: "Location permission denied",
        body: "You can still check nearby air quality by searching your city or area below.",
      },
      position_unavailable: {
        title: "Location currently unavailable",
        body: "Your device could not determine a location right now. Please retry or search your city manually.",
      },
      timeout: {
        title: "Location request timed out",
        body: "Fetching your device location took too long. Retry or use manual city search below.",
      },
      unsupported: {
        title: "Browser location unsupported",
        body: "This browser does not support Geolocation. Please search for your city or area manually.",
      },
      insecure_context: {
        title: "HTTPS required for device location",
        body: "Browsers only allow location access over HTTPS or localhost. Use manual city search below.",
      },
    },
    apiErrors: {
      rate_limited: {
        title: "Too many requests",
        body: "Please wait a few seconds before refreshing or searching again.",
      },
      invalid_input: {
        title: "Invalid location request",
        body: "Please check your search query or try selecting your location again.",
      },
      service_unavailable: {
        title: "Live air-quality provider unavailable",
        body: "Unable to fetch live readings from the monitoring source right now. No fake values are shown—please retry shortly.",
      },
      network: {
        title: "Connection issue",
        body: "Could not reach the VayuSetu API. Check your internet connection and retry.",
      },
    },
  },
  today: {
    statusCardTitle: "Nearby Air-Quality Snapshot",
    promptSelectBadge: "Select location",
    promptSelectHeading: "Choose your location to view live station readings",
    promptSelectBody:
      "VayuSetu never displays placeholder or fabricated AQI numbers. Tap Use my location or search an Indian city above to inspect the best nearby monitor.",
    loadingHeading: "Finding nearby monitoring stations...",
    loadingBody: "Checking data freshness, distance (within 25 km), and pollutant completeness.",
    noNearbyTitle: "No suitable monitoring station within 25 km",
    noNearbyBody:
      "No active monitoring station with valid readings was found within 25 km of this location. VayuSetu does not invent local numbers for unmonitored areas—try searching a nearby city.",
    staleWarningTitle: "Stale reading — use with caution",
    staleWarningBody:
      "This observation is more than 6 hours old. Do not treat it as current air quality; check back later or compare another nearby station.",
    delayedWarningBody:
      "This observation is 2–6 hours old. Conditions may have shifted since the last station update.",
    aqiLabel: "India CPCB AQI",
    aqiCalculatedNote: "Calculated from official CPCB pollutant sub-indices",
    aqiUnavailableNote:
      "Official AQI unavailable (minimum 3 CPCB pollutants incl. PM2.5/PM10 required)",
    dominantPollutantLabel: "Dominant pollutant",
    pollutantsPreviewLabel: "Reported pollutant sub-indices",
    subIndexUnitShort: "Sub-Index",
    stationLabel: "Station",
    distanceLabel: "Distance",
    sourceLabel: "Source",
    observedLabel: "Observed at",
    fetchedLabel: "Fetched at",
    freshnessLabel: "Freshness",
    confidenceLabel: "Confidence",
    selectionReasonLabel: "Why this station",
    freshnessLabels: {
      fresh: "Fresh (≤ 2h)",
      delayed: "Delayed (2–6h)",
      stale: "Stale (> 6h)",
      unknown: "Unknown time",
    },
    confidenceLabels: {
      good_local_match: "Good local match",
      use_with_caution: "Use with caution",
      limited_data: "Limited data",
      unavailable: "Unavailable",
    },
    aqiCategories: {
      Good: "Good",
      Satisfactory: "Satisfactory",
      Moderate: "Moderately Polluted",
      Poor: "Poor",
      "Very Poor": "Very Poor",
      Severe: "Severe",
    },
    aqiScaleTitle: "CPCB National AQI Scale (0–500)",
    aqiScaleCurrentMarker: "Current band",
    dominantPollutantReasonTitle: "Why the dominant pollutant matters",
    dominantPollutantUnavailableNote:
      "Dominant pollutant is withheld because this station update lacks valid CPCB sub-indices.",
    pollutantBreakdownTitle: "Pollutant Breakdown (7 CPCB Pollutants)",
    pollutantBreakdownSubtitle:
      "Reported values from data.gov.in CPCB stations are 0–500 pollutant sub-indices (not raw µg/m³ or mg/m³ concentrations).",
    pollutantDominantBadge: "Dominant pollutant",
    pollutantUnavailable: "Unavailable (NA)",
    pollutantUnavailableNote: "Not reported in this station update.",
    pollutantSubIndexUnit: "CPCB Sub-Index",
    pollutantRangeLabel: "Station min–max sub-index",
    pollutantInfo: {
      pm25: {
        name: "Fine Particulate Matter",
        shortDesc:
          "Microscopic particles (≤ 2.5 µm) from vehicle exhaust, biomass burning, and industry.",
        whyItMatters:
          "PM2.5 is small enough to travel deep into the lungs and bloodstream, making it the primary driver of respiratory discomfort in urban India.",
      },
      pm10: {
        name: "Coarse Particulate Matter",
        shortDesc: "Inhalable dust and particles (≤ 10 µm) from roads, construction, and dry wind.",
        whyItMatters:
          "High PM10 irritates the nose, throat, and upper airways, especially near dusty roads and construction sites.",
      },
      no2: {
        name: "Nitrogen Dioxide",
        shortDesc:
          "Combustion gas emitted mainly by road traffic, diesel generators, and industry.",
        whyItMatters:
          "NO2 can inflame airways and worsen asthma symptoms, especially along busy traffic corridors.",
      },
      so2: {
        name: "Sulfur Dioxide",
        shortDesc: "Gas produced by coal or heavy fuel burning and industrial boilers.",
        whyItMatters:
          "SO2 irritates the respiratory tract quickly, particularly for people with asthma or chronic bronchitis.",
      },
      co: {
        name: "Carbon Monoxide",
        shortDesc: "Colorless gas from incomplete fuel combustion in vehicles and generators.",
        whyItMatters:
          "Elevated CO reduces oxygen delivery in the blood and is risky near dense traffic idling or poorly vented spaces.",
      },
      o3: {
        name: "Ground-Level Ozone",
        shortDesc:
          "Formed when sunlight reacts with vehicle and industrial gases, often in afternoons.",
        whyItMatters:
          "Ozone can irritate lung tissue and make deep breathing uncomfortable during afternoon outdoor exercise.",
      },
      nh3: {
        name: "Ammonia",
        shortDesc: "Alkaline gas linked to agriculture, waste decay, and industrial processes.",
        whyItMatters:
          "NH3 irritates eyes and airways at elevated levels and reacts in the air to form secondary PM2.5 particles.",
      },
    },
    precautions: {
      title: "Health Precautions",
      subtitle: "Simple, non-diagnostic steps based on the CPCB National AQI category.",
      nonMedicalNote:
        "General public-health guidance based on CPCB advisories — not a medical diagnosis or personal treatment plan. Consult a qualified clinician if anyone has breathing difficulty.",
      limitationNote:
        "Station values measure outdoor ambient air around the monitor and do not reflect indoor smoke, kitchen emissions, or direct roadside exhaust.",
      staleNote:
        "Caution: this station observation is over 6 hours old (stale), so current outdoor conditions may have changed.",
      unavailableTitle: "Precautions limited — official AQI unavailable",
      unavailableBody:
        "This station currently lacks enough synchronized CPCB pollutants (minimum 3 including PM2.5 or PM10) to compute an official overall AQI. Stay cautious if visible haze, smoke, or road dust is present and inspect a nearby station.",
      byCategory: {
        Good: {
          headline: "Minimal impact for most people.",
          steps: [
            "Outdoor walking, cycling, and normal ventilation are generally comfortable.",
            "Continue following regular outdoor dust precautions near busy roads or construction.",
          ],
        },
        Satisfactory: {
          headline: "Minor breathing discomfort possible for sensitive individuals.",
          steps: [
            "Most people can continue routine outdoor activity.",
            "People with asthma, lung, or heart conditions should watch for coughing or shortness of breath.",
          ],
        },
        Moderate: {
          headline:
            "Breathing discomfort possible for children, older adults, and people with lung or heart disease.",
          steps: [
            "Sensitive groups should shorten prolonged or heavy outdoor exertion.",
            "Prefer lower-traffic streets or mornings/evenings when particulate smoke is lower, and keep windows closed if outdoor smoke enters.",
          ],
        },
        Poor: {
          headline:
            "Breathing discomfort likely on prolonged exposure; added strain for heart conditions.",
          steps: [
            "Reduce prolonged or intense outdoor workouts, especially for children, elders, and asthma patients.",
            "Consider a well-fitted N95/KN95 mask during longer traffic commutes and keep indoor cooking smoke well-vented safely.",
          ],
        },
        "Very Poor": {
          headline: "Respiratory illness risk rises on prolonged exposure.",
          steps: [
            "Move vigorous exercise indoors and keep outdoor time brief for children, older adults, and sensitive groups.",
            "Keep outdoor smoky air out by shutting windows during peaks and use a well-fitted N95 mask if outdoor travel is necessary.",
          ],
        },
        Severe: {
          headline:
            "Affects healthy people as well and poses serious risk to respiratory or heart patients.",
          steps: [
            "Avoid all outdoor physical exertion and stay indoors as much as practical, especially sensitive groups.",
            "Wear a well-fitted N95/FFP2 mask for unavoidable outdoor trips and follow medical action plans immediately if symptoms appear.",
          ],
        },
      },
    },
    alternativesTitle: "Other nearby monitoring stations",
    alternativesSubtitle:
      "Stations within 25 km are kept separate by source—never averaged into a single number.",
    plannerTitle: "Smart Air Day Planner",
    plannerSubtitle:
      "Deterministic daily recommendations (Phase 6) and plain-language AI explanations (Phase 7) will tailor these cards to your live station.",
    plannerNotice:
      "Activity cards below show the structured planner categories. Strong 'safe now' advice is withheld whenever readings are unavailable or stale.",
    plannerCategories: [
      {
        id: "outdoor-exercise",
        title: "Outdoor exercise & morning walks",
        detail:
          "Compares validated PM2.5/PM10 and official CPCB AQI band against exertion guidance before suggesting outdoor workouts.",
        caveat: "Wait for live station freshness before intense outdoor activity.",
      },
      {
        id: "commute-travel",
        title: "Commute & school travel",
        detail:
          "Surfaces practical exposure precautions and lower-emission options without inventing unverified traffic or route air scores.",
        caveat: "Roadside exposure can differ from background monitoring stations.",
      },
      {
        id: "windows-ventilation",
        title: "Windows & home ventilation",
        detail:
          "Balances outdoor particulate levels with indoor cooking or smoke sources before suggesting opening or closing windows.",
        caveat: "Outdoor station readings do not measure air inside your home.",
      },
      {
        id: "family-care",
        title: "Household precautions",
        detail:
          "Provides cautious public-health guidance for children and older adults without making medical diagnoses.",
        caveat: "Follow your doctor's advice if anyone has breathing symptoms.",
      },
    ],
    quickLinksTitle: "Explore practical guidance available now",
    goToIndoor: "Open Indoor Air Coach",
    goToChoices: "Explore Better Choices",
    goToLearn: "Read Indian AQI Guide",
  },
  indoor: {
    title: "Indoor Air Coach",
    subtitle:
      "Practical, affordable steps for Indian homes to reduce indoor particle buildup and smoke exposure.",
    disclaimer:
      "Important: Outdoor monitoring stations cannot measure the air inside your rooms. Cooking, incense, smoking, and ventilation strongly shape indoor air.",
    coreActionsTitle: "Practical household actions",
    actions: [
      {
        id: "indoor-smoke",
        title: "Reduce indoor smoke and combustion",
        detail:
          "Use kitchen exhaust fans or open a nearby window while frying or tadka cooking, and avoid tobacco smoke, mosquito coils, or excess incense indoors where possible.",
        caveat: "Even short cooking spikes can raise indoor PM2.5 temporarily.",
      },
      {
        id: "wet-cleaning",
        title: "Prefer wet mopping and damp dusting",
        detail:
          "Dry sweeping resuspends settled dust into breathing height. Damp mopping and wiping surfaces keeps dust particles out of the air.",
      },
      {
        id: "ventilation-context",
        title: "Ventilate with timing and context",
        detail:
          "Open windows when outdoor air is clearer or while actively venting indoor cooking smoke; keep windows closed during nearby burning or high outdoor pollution episodes.",
        caveat: "Always weigh indoor smoke sources alongside outdoor station readings.",
      },
      {
        id: "hepa-filtration",
        title: "Mechanical HEPA filtration basics",
        detail:
          "If using an air purifier, choose mechanical true-HEPA filtration sized appropriately for the room's CADR, keep doors reasonably closed, and clean or replace pre-filters on schedule.",
        caveat: "No purifier guarantees complete protection; sizing and maintenance matter.",
      },
    ],
    mythsTitle: "What to avoid",
    myths: [
      {
        id: "avoid-ozone",
        title: "Avoid ozone-generating air cleaners",
        detail:
          "Devices advertised as 'ozone purifiers' or unverified ionizers can emit lung-irritating ozone indoors.",
      },
      {
        id: "houseplants-limit",
        title: "Do not rely on houseplants to clean room air",
        detail:
          "Indoor plants brighten a home, but studies show they do not meaningfully remove particulate pollution in normal occupied rooms.",
      },
    ],
  },
  choices: {
    title: "Better Choices",
    subtitle:
      "Lower-emission daily habits for communities, paired with honest context on personal exposure.",
    distinctionTitle: "Lower emissions vs. lower personal exposure",
    distinctionBody:
      "Choosing public transport, carpooling, or combining errands reduces tailpipe emissions for your city—even though standing at a busy roadside bus stop may still have higher short-term exhaust exposure than being inside a closed cabin. VayuSetu never labels a route 'cleaner' without verified route-level data.",
    optionsTitle: "Practical everyday choices",
    options: [
      {
        id: "public-transit",
        title: "Use metro, bus, or carpooling when practical",
        detail:
          "Fewer single-occupant vehicles reduce urban PM2.5 and NO2 emissions across shared corridors.",
        caveat: "Consider a well-fitting N95/N99 mask on high-pollution roadside commutes.",
      },
      {
        id: "stop-idling",
        title: "Switch off engines at long signals and pickups",
        detail:
          "Turning off vehicle engines during stops longer than 30 seconds avoids unnecessary fuel burn and localized exhaust near schools and markets.",
      },
      {
        id: "combine-errands",
        title: "Combine short errands into one trip",
        detail:
          "Cold-start vehicle trips produce disproportionately higher emissions per kilometre. Batching errands saves fuel and reduces neighbourhood exhaust.",
      },
      {
        id: "no-burning",
        title: "Avoid burning garden waste or trash",
        detail:
          "Open burning of dry leaves, plastics, or waste creates intense local smoke spikes that affect nearby homes immediately.",
      },
    ],
    actionLogTitle: "Local Action Log",
    actionLogEmpty:
      "Interactive completion tracking and local summary counts will activate in Phase 8 alongside deterministic recommendations. All entries stay on this device.",
    actionLogPrivacy: "Saved locally in your browser only — no account or cloud tracking.",
  },
  learn: {
    title: "Learn & Indian AQI Guide",
    subtitle:
      "Reference guide to the CPCB National Air Quality Index, major pollutants, and monitoring limitations.",
    bandsTitle: "Indian National AQI Categories (CPCB)",
    bandsNote:
      "VayuSetu only applies these bands to official or validated CPCB Indian AQI values—never to raw µg/m³ concentrations or US EPA AQI.",
    rangeCol: "AQI Range",
    categoryCol: "Category",
    contextCol: "General public-health context",
    bands: [
      {
        id: "good",
        range: "0–50",
        label: "Good",
        summary: "Minimal impact for most people.",
        swatchHex: "#15803d",
        badgeClass:
          "bg-[#dcfce7] text-[#14532d] border-[#86efac] dark:bg-[#143522] dark:text-[#bbf7d0] dark:border-[#166534]",
      },
      {
        id: "satisfactory",
        range: "51–100",
        label: "Satisfactory",
        summary: "May cause minor breathing discomfort to sensitive people.",
        swatchHex: "#65a30d",
        badgeClass:
          "bg-[#ecfccb] text-[#365314] border-[#bef264] dark:bg-[#243310] dark:text-[#d9f99d] dark:border-[#4d7c0f]",
      },
      {
        id: "moderate",
        range: "101–200",
        label: "Moderately Polluted",
        summary:
          "May cause breathing discomfort to people with lung or heart conditions, children, and older adults.",
        swatchHex: "#ca8a04",
        badgeClass:
          "bg-[#fef9c3] text-[#713f12] border-[#fde047] dark:bg-[#382b0c] dark:text-[#fef08a] dark:border-[#a16207]",
      },
      {
        id: "poor",
        range: "201–300",
        label: "Poor",
        summary:
          "May cause breathing discomfort to people on prolonged exposure, and discomfort to people with heart disease.",
        swatchHex: "#ea580c",
        badgeClass:
          "bg-[#ffedd5] text-[#7c2d12] border-[#fdba74] dark:bg-[#3b1f0d] dark:text-[#fed7aa] dark:border-[#c2410c]",
      },
      {
        id: "very_poor",
        range: "301–400",
        label: "Very Poor",
        summary:
          "May cause respiratory illness on prolonged exposure; effects may be more pronounced in people with lung and heart conditions.",
        swatchHex: "#dc2626",
        badgeClass:
          "bg-[#fee2e2] text-[#7f1d1d] border-[#fca5a5] dark:bg-[#3b1414] dark:text-[#fecaca] dark:border-[#b91c1c]",
      },
      {
        id: "severe",
        range: "401–500",
        label: "Severe",
        summary:
          "May affect healthy people and seriously impact those with existing respiratory or cardiovascular conditions.",
        swatchHex: "#991b1b",
        badgeClass:
          "bg-[#fecaca] text-[#450a0a] border-[#f87171] dark:bg-[#450d0d] dark:text-[#fecaca] dark:border-[#991b1b]",
      },
    ],
    pollutantsTitle: "Common monitored pollutants",
    pollutants: [
      {
        code: "PM2.5",
        name: "Fine Particulate Matter",
        unit: "µg/m³",
        description:
          "Tiny airborne particles (≤ 2.5 µm) from vehicles, biomass burning, power generation, and dust that penetrate deep into lungs.",
      },
      {
        code: "PM10",
        name: "Coarse Particulate Matter",
        unit: "µg/m³",
        description:
          "Larger inhalable particles (≤ 10 µm) often elevated by road dust, construction activity, and dry weather.",
      },
      {
        code: "NO2",
        name: "Nitrogen Dioxide",
        unit: "µg/m³",
        description:
          "Traffic and combustion gas concentrated near busy roads and industrial corridors.",
      },
      {
        code: "SO2",
        name: "Sulfur Dioxide",
        unit: "µg/m³",
        description:
          "Emitted primarily from coal/oil combustion and industrial processes; can irritate airways.",
      },
      {
        code: "CO",
        name: "Carbon Monoxide",
        unit: "mg/m³",
        description:
          "Colorless gas from incomplete combustion in vehicles, generators, and unvented indoor fuels.",
      },
      {
        code: "O3",
        name: "Ground-Level Ozone",
        unit: "µg/m³",
        description:
          "Secondary pollutant formed when sunlight reacts with vehicle and industrial emissions, often peaking in the afternoon.",
      },
      {
        code: "NH3",
        name: "Ammonia",
        unit: "µg/m³",
        description:
          "Gas linked to agricultural emissions, waste, and some industrial sources; contributes to secondary fine particles.",
      },
    ],
    limitationsTitle: "What monitoring stations can and cannot tell you",
    limitations: [
      "A monitoring station 5–15 km away reflects wider neighbourhood conditions, not the exact micro-air at a busy junction or inside your home.",
      "Public feeds can lag by 1–6 hours or suffer temporary sensor dropouts; VayuSetu always displays observation time and freshness status.",
      "Raw pollutant measurements (µg/m³) are never relabeled as CPCB AQI unless official AQI or validated CPCB calculation criteria are met.",
    ],
    faqTitle: "Frequently asked questions",
    faqs: [
      {
        id: "faq-why-no-number",
        question: "Why is no AQI number shown right now?",
        answer:
          "VayuSetu is currently in Phase 1 (Design System & Responsive Shell). Rather than showing fake or sample numbers, we keep readings honestly unavailable until live CPCB and OpenAQ adapters are verified in Phases 2–4.",
      },
      {
        id: "faq-privacy",
        question: "Does VayuSetu store my location or health information?",
        answer:
          "No. There is no login, no medical profile, and exact GPS coordinates are not stored by default. Only non-sensitive preferences like language and theme stay in your browser's localStorage.",
      },
      {
        id: "faq-gemini",
        question: "How will AI (Gemini) be used?",
        answer:
          "In Phase 7, Gemini will only be used server-side to explain already-verified readings and deterministic rule recommendations in simple English or Hindi. It will never invent AQI values or offer medical diagnoses.",
      },
    ],
    medicalDisclaimerTitle: "Health & medical limitation",
    medicalDisclaimer:
      "VayuSetu provides general public-health information based on CPCB and NCDC guidance. It does not diagnose, treat, or predict medical conditions. Anyone experiencing breathing difficulty, chest pain, or worsening symptoms should consult a qualified clinician and follow official local health advisories.",
  },
  aboutModal: {
    title: "About VayuSetu Data & Privacy",
    intro:
      "VayuSetu is designed around verifiable environmental transparency rather than opaque scores.",
    points: [
      "Planned primary data: Government of India Open Government Data (data.gov.in) CPCB real-time station resource.",
      "Planned secondary coverage: OpenAQ API v3 with explicit attribution and separate provenance.",
      "Privacy by default: No login required, no medical records collected, and no persistent storage of exact GPS coordinates.",
      "No fabricated fallback data: When stations are far, stale, or unreachable, VayuSetu states that limitation clearly.",
    ],
    healthHeading: "Backend service status",
    healthLoading: "Checking API health endpoint...",
    healthReady: "Connected to VayuSetu API",
    healthError: "Backend health check unavailable right now.",
  },
  footer: {
    promise: "VayuSetu (वायुसेतु) — Bilingual, privacy-first, zero fabricated AQI data",
    phaseLabel: "Phase 5: AQI & Pollutant Interpretation",
    serviceLabel: "API Health",
    serviceChecking: "Checking...",
    serviceOk: "Online",
    serviceDown: "Unavailable",
  },
};
