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
    loadingView: "Loading section...",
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
    editPreferences: "Preferences",
  },
  onboarding: {
    stepLabel: "Step",
    ofLabel: "of",
    optionalBadge: "Optional",
    backButton: "Back",
    nextButton: "Continue",
    skipButton: "Skip",
    finishButton: "Go to my air plan",
    skipToDashboard: "Skip to dashboard",
    editTitle: "Update your air preferences",
    saveAndClose: "Save & view today",
    interestsTitle: "What matters most to you?",
    interestsSubtitle: "Pick all that apply so we show the most helpful actions first.",
    interests: {
      indoor_home: {
        title: "Cleaner air at home",
        hint: "Ventilation, cooking smoke, and home cooling",
      },
      outdoor_exercise: {
        title: "Walking & outdoor exercise",
        hint: "Morning walks, running, and parks",
      },
      daily_commute: {
        title: "Daily commute",
        hint: "Bus, metro, two-wheeler, or walking trips",
      },
      family_children: {
        title: "Family & children's activities",
        hint: "Outdoor play and household precautions",
      },
      outdoor_work: {
        title: "Outdoor work",
        hint: "Longer hours spent outside",
      },
      local_awareness: {
        title: "Understanding local air",
        hint: "Main local pollutant at a glance",
      },
    },
    householdTitle: "Who should we keep in mind?",
    householdSubtitle: "Choose one option to help prioritize practical precautions.",
    householdOptions: {
      just_me: {
        title: "Just me",
        hint: "Focus on personal daily plans and commute",
      },
      family_and_me: {
        title: "My family and me",
        hint: "Balanced home, commute, and shared routines",
      },
      children: {
        title: "Children in my household",
        hint: "Prioritize outdoor play and school-hour guidance",
      },
      older_adults: {
        title: "Older adults in my household",
        hint: "Prioritize gentler pacing and cleaner indoor rest",
      },
      everyone: {
        title: "Everyone around me",
        hint: "Community-friendly commute and household habits",
      },
    },
    equipmentTitle: "What do you have at home?",
    equipmentSubtitle: "We tailor home ventilation and filter reminders accurately.",
    equipmentOptions: {
      ac: {
        title: "Air conditioner",
        hint: "Includes recirculation & filter care (ordinary ACs do not filter PM2.5)",
      },
      purifier: {
        title: "Air purifier",
        hint: "HEPA sizing, room closure & filter maintenance",
      },
      kitchen_exhaust: {
        title: "Kitchen chimney / exhaust",
        hint: "Venting cooking smoke directly outdoors",
      },
      none: {
        title: "None of these",
        hint: "Zero-cost ventilation, damp mopping & source control",
      },
      not_sure: {
        title: "Not sure",
        hint: "Simple everyday home tips with no assumptions",
      },
    },
    locationTitle: "Pick your location",
    locationSubtitle:
      "We only request browser location if you tap the button, or you can search your city.",
    locationReadyNote: "Your station is ready. Tap below to view your 10-second air plan.",
    locationSelectedCta: "Open my air plan",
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
    concise: {
      locationPromptCompact:
        "Tap Use my location or search your city to check live local air quality.",
      reliabilityHeading: "Data reliability",
      mainPollutantChip: "Main driver",
      meanings: {
        no_station:
          "Choose a location above to see verified local CPCB air quality and 2–3 next steps.",
        unavailable_aqi:
          "Official overall AQI is currently unavailable for this monitor, so outdoor safety cannot be confirmed.",
        unavailable_high_subindex:
          "Overall AQI is incomplete, but at least one local pollutant reading is elevated (> 200). Take extra care outdoors.",
        stale:
          "The latest monitor update is over 6 hours old. Refresh or pick another nearby station before heavy outdoor plans.",
        delayed_good:
          "Recent station air was clean-to-satisfactory (2–6h ago); glance outside for local road dust or smoke.",
        delayed_moderate:
          "Recent station air was Moderately Polluted (2–6h ago); pace heavy outdoor exertion near traffic.",
        delayed_poor:
          "Recent station air was Poor or worse (2–6h ago). Minimize strenuous outdoor exertion and watch local haze.",
        good: "Air quality is Good. Most outdoor exercise, walks, and home airing are comfortable.",
        satisfactory:
          "Air quality is Satisfactory. Normal outdoor routines work well; watch for minor discomfort if sensitive.",
        moderate:
          "Air is Moderately Polluted. Shorten heavy outdoor workouts near busy roads and limit traffic-facing windows.",
        poor: "Air quality is Poor. Move hard exercise indoors, protect children and elders, and shut traffic-facing windows.",
        very_poor:
          "Air quality is Very Poor. Stay indoors as much as practical, keep home smoke zero, and wear an N95 outdoors.",
        severe:
          "Air quality is Severe. Avoid outdoor physical exertion, seal smoky gaps safely, and protect vulnerable family members.",
      },
      actionsHeading: "Top 3 actions for you now",
      actionStatuses: {
        favorable: "Go ahead",
        caution: "Take care",
        protect: "Protect now",
        verify: "Check first",
      },
      actions: {
        home_ac: {
          title: "AC & window balance (ordinary AC does not filter PM2.5)",
          byBand: {
            good_satisfactory:
              "Open windows briefly for fresh cross-breezes rather than running closed AC all day; wash AC dust screens periodically.",
            moderate:
              "Use AC recirculation inside during busy traffic peaks and wipe dust screens weekly—remember cooling alone leaves fine smoke inside.",
            poor_severe:
              "Keep windows shut and use interior recirculation only if cooling, keeping indoor smoke zero; ordinary ACs do not remove PM2.5.",
            stale_or_missing:
              "Keep AC dust screens clean and avoid leaving street-facing windows propped open until fresh outdoor AQI is verified.",
          },
        },
        home_purifier: {
          title: "HEPA purifier & room sealing",
          byBand: {
            good_satisfactory:
              "Save filter life by airing rooms naturally while outdoor smoke is low; vacuum the outer pre-filter weekly.",
            moderate:
              "Run your purifier in occupied bedrooms or study spaces with corridor doors closed, especially during cooking or traffic peaks.",
            poor_severe:
              "Shut exterior doors/windows and run your HEPA purifier steadily in the bedroom or main occupied room; check pre-filters weekly.",
            stale_or_missing:
              "Clean your pre-filter mesh and keep bedroom doors closed when using a purifier while outdoor status is unverified.",
          },
        },
        home_ventilation: {
          title: "Home ventilation & cooking exhaust",
          byBand: {
            good_satisfactory:
              "Open opposite windows briefly for 10–15 minutes to freshen indoor air, and always exhaust kitchen tadka outdoors.",
            moderate:
              "Air rooms only from quiet courtyard sides away from traffic smoke, and run kitchen exhaust every time you fry or cook.",
            poor_severe:
              "Keep main windows closed; crack only a kitchen window or exhaust fan briefly while cooking, and damp-mop floor dust instead of sweeping.",
            stale_or_missing:
              "Always exhaust kitchen cooking smoke straight outside and avoid burning coils or incense indoors until fresh outdoor AQI returns.",
          },
        },
        outdoor_exercise: {
          title: "Walking & outdoor workouts",
          byBand: {
            good_satisfactory:
              "Great time for a brisk walk, run, or park workout away from direct vehicle tailpipe lanes.",
            moderate:
              "Switch heavy outdoor sprints to calmer pacing in parks, or pause immediately if throat irritation or coughing starts.",
            poor_severe:
              "Move brisk workouts and jogs indoors today—deep heavy breathing outdoors increases inhaled pollutant dose.",
            stale_or_missing:
              "Keep pace gentle or exercise indoors until a fresh local station update confirms current outdoor conditions.",
          },
        },
        children_care: {
          title: "Family, children & elders",
          byBand: {
            good_satisfactory:
              "Comfortable for children's playground time and relaxed walks for older family members.",
            moderate:
              "Shorten intense playground running for children or elders with asthma, and rest indoors away from smoky roads.",
            poor_severe:
              "Keep children's active play indoors, prioritize a calm smoke-free bedroom for elders, and follow clinical asthma plans if symptoms rise.",
            stale_or_missing:
              "Favor supervised indoor play or calmer outdoor pauses away from dust while nearby monitor readings are unverified.",
          },
        },
        commute_travel: {
          title: "Safer lower-emission commute",
          byBand: {
            good_satisfactory:
              "Walk calm neighborhood paths, cycle safely, or ride metro/bus—switching off engines at red signals > 30s.",
            moderate:
              "Prefer metro or closed buses over long traffic waits, batch errands into one loop, and keep an N95 mask for open scooters.",
            poor_severe:
              "Postpone optional trips, use enclosed metro/bus/carpools instead of unmasked walking or two-wheelers, and wear a fitted N95 mask.",
            stale_or_missing:
              "Prefer enclosed public transit and batch errands cleanly rather than prolonged open roadside waiting.",
          },
        },
        local_pollutant_focus: {
          title: "Main pollutant to watch",
          byBand: {
            good_satisfactory:
              "Even at low levels today, staying aware of the main local pollutant helps spot traffic or afternoon changes early.",
            moderate:
              "Focus precautions on today's dominant pollutant—it drives the CPCB band right now.",
            poor_severe:
              "Today's dominant pollutant is pushing air quality into a hazardous band—pair closed rooms with N95 protection outside.",
            stale_or_missing:
              "Open the pollutant breakdown below once a synchronized reading loads to see what drives air quality near you.",
          },
        },
      },
      detailsHeading: "Detailed data & explanations",
      detailsSubtitle:
        "Optional technical readings, provenance, and full guides when you want deeper context.",
      pollutantsSectionTitle: "Pollutant breakdown & CPCB scale (0–500)",
      stationSectionTitle: "Monitoring station, distance, timestamp & source",
      whySectionTitle: "Why these 3 actions & full day breakdown",
      whyIntroLabel: "Tailored using your selections",
      reasonBadges: {
        interest_home_ac: "Selected Home + AC",
        interest_home_purifier: "Selected Air Purifier",
        interest_home: "Selected Cleaner Home Air",
        interest_exercise: "Selected Walking / Outdoor Work",
        interest_family: "Selected Family / Children / Elders",
        interest_commute: "Selected Daily Commute",
        interest_awareness: "Selected Local Air Awareness",
        safety_priority: "High-pollution safety priority",
        default_balanced: "Balanced daily guidance",
      },
      supportingHeading: "Go deeper in VayuSetu",
    },
    plannerTitle: "Smart Air Day Planner",
    plannerSubtitle:
      "Deterministic daily recommendations from verified CPCB AQI data (no hourly forecasts or fabricated scores).",
    planner: {
      summaryTitle: "Today's Air-Quality Summary",
      noStationTitle: "No station selected yet",
      noStationBody:
        "Choose your city/area or tap Use my location to unlock CPCB AQI-based activity, timing, and indoor ventilation guidance.",
      staleAlert:
        "Stale station data (> 6h old): outdoor 'Recommended' labels are withheld so older readings are not treated as clean air right now.",
      delayedAlert:
        "Delayed observation (2–6h old): use live visual judgment (visible smoke or dust) alongside these recommendations.",
      unavailableAqiAlert:
        "Official overall CPCB AQI is unavailable because fewer than 3 synchronized pollutants (including PM2.5 or PM10) were reported. Personalized AQI-band recommendations cannot be generated.",
      partialPollutantsNote:
        "Partial pollutant report: fewer than all 7 core CPCB pollutants are included in this station update.",
      missingCorePollutantsNote:
        "Both PM2.5 and PM10 are currently missing from this station update, limiting particulate exposure assessment.",
      priorities: {
        no_station: {
          headline: "Select a location to personalize today's air plan.",
          summary:
            "General baseline tips remain visible below without claiming local outdoor air is clean or polluted.",
        },
        unavailable_aqi: {
          headline: "General precautions only — station AQI cannot be confirmed.",
          summary:
            "Try another nearby station within 25 km or avoid intense outdoor exertion if smoke or heavy road dust is visible.",
        },
        unavailable_aqi_high_subindex: {
          headline: "Caution: at least one measured pollutant sub-index exceeds 200.",
          summary:
            "Even though overall CPCB AQI is incomplete, one reported pollutant is in the Poor or worse range—limit strenuous outdoor activity.",
        },
        stale_data: {
          headline: "Verify fresh conditions before intense outdoor activity.",
          summary:
            "The latest station update is over 6 hours old. Refresh or switch to a fresher nearby monitor if available.",
        },
        good: {
          headline: "Good air quality (0–50): comfortable for most outdoor routines.",
          summary:
            "Normal outdoor walks, exercise, children's play, and cross-ventilation are generally comfortable.",
        },
        satisfactory: {
          headline: "Satisfactory air quality (51–100): light caution for sensitive groups.",
          summary:
            "Most routines can proceed normally; children, elders, and asthma patients should watch for minor symptoms.",
        },
        moderate: {
          headline: "Moderately Polluted (101–200): pace outdoor exertion.",
          summary:
            "Reduce prolonged heavy exertion if sensitive, choose quieter streets over busy roads, and keep windows balanced.",
        },
        poor: {
          headline: "Poor air quality (201–300): limit prolonged outdoor exertion.",
          summary:
            "Shift intense workouts indoors, shorten children's outdoor play, keep windows shut during peaks, and consider an N95 mask on traffic commutes.",
        },
        very_poor: {
          headline: "Very Poor air quality (301–400): prioritize indoor protection.",
          summary:
            "Avoid strenuous outdoor activity, keep children and older adults indoors as far as practical, and run clean indoor filtration if available.",
        },
        severe: {
          headline: "Severe air quality (401–500): stay indoors and minimize exposure.",
          summary:
            "Pause all non-essential outdoor activity, seal smoky drafts where safe, use a well-fitted N95/FFP2 mask for urgent trips, and seek care for symptoms.",
        },
      },
      activitiesTitle: "Activity Recommendations",
      activitiesSubtitle:
        "Deterministic status per activity based strictly on verified CPCB category and freshness.",
      statuses: {
        recommended: "Recommended",
        caution: "Use Caution",
        avoid: "Avoid Outdoors",
        limited: "Limited Data",
      },
      reasonLabel: "Why",
      alternativeLabel: "Alternative",
      dominantNotes: {
        particulate:
          "Particulate pollution is dominant — prioritize dust/smoke protection and N95 filtration over cloth masks.",
        ozone:
          "Ground-level ozone is dominant — sunlight can heighten afternoon irritation during deep breathing.",
        carbon_monoxide:
          "Carbon monoxide is dominant — keep distance from idling traffic and enclosed vehicle exhaust.",
        gas_irritant:
          "Gaseous traffic/combustion pollutants lead this reading — avoid congested corridors.",
      },
      activities: {
        morning_walk: {
          title: "Morning walk or jogging",
          variants: {
            no_station: {
              reason: "No station is selected yet to evaluate local outdoor walking conditions.",
              alternative: "Select your area first, or walk gently away from traffic smoke.",
            },
            unavailable_aqi: {
              reason:
                "Overall CPCB AQI is missing for this station, so walking safety cannot be confirmed.",
              alternative:
                "Check a nearby alternative station or opt for indoor stretching/treadmill.",
            },
            unavailable_aqi_high_subindex: {
              reason:
                "Incomplete overall AQI, but at least one reported pollutant sub-index exceeds 200.",
              alternative:
                "Switch to a light indoor walk or stretch indoors until full fresh data returns.",
            },
            stale_precaution: {
              reason: "Station data is over 6 hours old and may not reflect current morning air.",
              alternative:
                "Keep pace light, avoid smoky streets, or exercise indoors until refreshed.",
            },
            good: {
              reason: "Verified CPCB AQI is Good (0–50) with minimal expected respiratory impact.",
              alternative: "Prefer parks or low-traffic lanes to avoid vehicle tailpipe fumes.",
            },
            satisfactory: {
              reason: "Air quality is Satisfactory (51–100); comfortable for most walkers.",
              alternative: "Sensitive individuals can shorten intense jogging along busy roads.",
            },
            moderate: {
              reason:
                "Moderately Polluted air (101–200) increases inhaled dose during brisk jogging.",
              alternative:
                "Switch jogging to brisk walking in low-traffic parks and pause if coughing.",
            },
            poor: {
              reason:
                "Poor AQI (201–300) raises breathing discomfort during prolonged outdoor cardio.",
              alternative:
                "Move brisk walks or jogs indoors, or keep outdoor errands brief with a fitted N95 mask.",
            },
            very_poor: {
              reason:
                "Very Poor AQI (301–400) significantly elevates respiratory stress while breathing deeply.",
              alternative: "Replace outdoor walks with indoor walking, yoga, or home cardio.",
            },
            severe: {
              reason:
                "Severe AQI (401–500) poses health risk even to healthy adults during outdoor exertion.",
              alternative: "Skip outdoor walks today and stick to gentle indoor mobility.",
            },
          },
        },
        outdoor_exercise: {
          title: "Outdoor exercise",
          variants: {
            no_station: {
              reason: "Station data is needed before recommending heavy outdoor workouts.",
              alternative: "Warm up indoors and load nearby station data first.",
            },
            unavailable_aqi: {
              reason:
                "Cannot confirm official CPCB AQI because required pollutants are incomplete.",
              alternative: "Prefer indoor strength/cardio workouts until verified readings load.",
            },
            unavailable_aqi_high_subindex: {
              reason:
                "At least one measured pollutant exceeds a 200 sub-index despite missing overall AQI.",
              alternative: "Avoid strenuous outdoor training and train indoors instead.",
            },
            stale_precaution: {
              reason:
                "Readings exceed 6 hours in age; heavy breathing could increase unverified exposure.",
              alternative: "Keep workouts indoors or check an alternative live monitor nearby.",
            },
            good: {
              reason: "Verified CPCB Good band supports normal outdoor sports and training.",
              alternative: "Stay hydrated and avoid exercising beside idling heavy traffic.",
            },
            satisfactory: {
              reason:
                "Satisfactory (51–100) may cause minor discomfort for people with asthma during hard training.",
              alternative:
                "Build in extra recovery breaks or keep high-intensity sets indoors if sensitive.",
            },
            moderate: {
              reason:
                "Deep breathing during intense workouts increases particulate and gas uptake at 101–200.",
              alternative:
                "Moderate effort outdoors or shift heavy intervals to a well-ventilated indoor space.",
            },
            poor: {
              reason:
                "High ventilation rates during vigorous workouts amplify Poor (201–300) air harm.",
              alternative: "Move training indoors with minimal indoor smoke or filtered air.",
            },
            very_poor: {
              reason:
                "Very Poor air (301–400) makes strenuous outdoor sport unsafe on prolonged exposure.",
              alternative: "Perform low-to-moderate strength, core, or mobility sessions inside.",
            },
            severe: {
              reason: "Severe AQI (401–500) warns against all outdoor physical exertion.",
              alternative: "Rest or do light indoor stretching while keeping exertion modest.",
            },
          },
        },
        children_play: {
          title: "Children's outdoor play",
          variants: {
            no_station: {
              reason: "Local station verification is missing to advise outdoor play safety.",
              alternative: "Check nearby AQI before long outdoor sports, or use indoor games.",
            },
            unavailable_aqi: {
              reason:
                "Children breathe faster per body weight and lack a verified CPCB AQI band here.",
              alternative: "Favor indoor play or calm outdoor time away from dusty/smoky areas.",
            },
            unavailable_aqi_high_subindex: {
              reason: "One or more measured pollutants exceed 200 even without a full AQI summary.",
              alternative: "Keep active play indoors today as a precaution.",
            },
            stale_precaution: {
              reason:
                "Outdated (> 6h) station status prevents confirming safe outdoor play conditions.",
              alternative: "Check a fresher nearby monitor or choose supervised indoor play.",
            },
            good: {
              reason:
                "Good AQI (0–50) is generally suitable for active playground and school play.",
              alternative: "Wash hands and face after dusty playground activity.",
            },
            satisfactory: {
              reason:
                "Satisfactory (51–100) is comfortable for most children, except sensitive asthma cases.",
              alternative: "Take short breaks if a child coughs, wheezes, or gets tired quickly.",
            },
            moderate: {
              reason:
                "Children with sensitive airways can feel discomfort during active play at 101–200.",
              alternative:
                "Shorten high-energy outdoor sports or move active play indoors for sensitive kids.",
            },
            poor: {
              reason:
                "Poor air (201–300) exposes actively playing children to elevated particulates.",
              alternative:
                "Shift outdoor sports and running games to indoor halls or home activities.",
            },
            very_poor: {
              reason: "Very Poor air (301–400) increases respiratory irritation risk for children.",
              alternative: "Organize indoor games, crafts, and calm indoor movement.",
            },
            severe: {
              reason: "Severe AQI (401–500) affects even healthy children outdoors.",
              alternative:
                "Keep children indoors with windows closed and smoke sources eliminated.",
            },
          },
        },
        commute: {
          title: "Commuting to work",
          variants: {
            no_station: {
              reason: "Cannot tailor commute exposure precautions without a local monitor reading.",
              alternative:
                "Carry a mask if crossing congested dusty junctions; prefer public transit where practical.",
            },
            unavailable_aqi: {
              reason:
                "Official CPCB AQI is incomplete, and busy roads often concentrate localized exhaust.",
              alternative:
                "Choose enclosed/low-emission transit and keep a well-fitted N95 mask handy.",
            },
            unavailable_aqi_high_subindex: {
              reason:
                "High individual pollutant reading (> 200) indicates likely roadside irritation.",
              alternative:
                "Avoid open two-wheeler or heavy roadside walking without a fitted N95 mask.",
            },
            stale_precaution: {
              reason:
                "Monitor reading is over 6 hours old and traffic corridors vary sharply by hour.",
              alternative:
                "Prefer metro/bus/shared ride over open roadside waits and keep an N95 mask ready.",
            },
            good: {
              reason:
                "Good ambient AQI (0–50) supports walking, cycling, or public transit commutes.",
              alternative:
                "Pick quieter side streets when walking/cycling away from heavy diesel traffic.",
            },
            satisfactory: {
              reason:
                "Satisfactory ambient air (51–100), though busy traffic junctions can be dustier.",
              alternative: "Keep a basic mask available if sensitive on long open-road waits.",
            },
            moderate: {
              reason:
                "Moderately Polluted air (101–200) plus kerbside exhaust adds up on long open commutes.",
              alternative:
                "Use metro/bus/carpool with closed vents near jams or wear an N95 mask on scooters.",
            },
            poor: {
              reason:
                "Poor AQI (201–300) creates heavy exposure on open two-wheelers or congested walks.",
              alternative:
                "Prefer enclosed public transit, work flexibly if possible, or wear a tight-fitting N95 mask.",
            },
            very_poor: {
              reason: "Very Poor air (301–400) makes prolonged roadside travel taxing.",
              alternative:
                "Combine errands, reduce non-essential trips, use enclosed transit, and wear an N95 mask.",
            },
            severe: {
              reason: "Severe air (401–500) creates high exposure during commuting.",
              alternative:
                "Avoid unnecessary travel or work remotely if feasible; wear an N95/FFP2 mask for essential trips.",
            },
          },
        },
        indoor_exercise: {
          title: "Indoor exercise",
          variants: {
            no_station: {
              reason:
                "Without outdoor data, moderate indoor movement avoids unverified outdoor spikes.",
              alternative: "Keep rooms smoke-free and stop if indoor stuffiness or symptoms occur.",
            },
            unavailable_aqi: {
              reason: "Missing overall AQI makes indoor workouts the safer controllable baseline.",
              alternative:
                "Exercise after kitchen smoke clears; avoid burning incense during workouts.",
            },
            unavailable_aqi_high_subindex: {
              reason:
                "High outdoor sub-index (> 200) makes keeping workouts indoors the safer option.",
              alternative:
                "Keep doors/windows closed from heavy traffic side and maintain moderate pace.",
            },
            stale_precaution: {
              reason: "Outdated outdoor data favors keeping structured fitness routines indoors.",
              alternative: "Train at moderate intensity in a clean, smoke-free room.",
            },
            good: {
              reason:
                "Good outdoor AQI lets you open a window briefly while keeping workouts indoors.",
              alternative: "Cross-ventilate gently away from cooking fumes.",
            },
            satisfactory: {
              reason: "Safe indoor baseline while keeping indoor dust settled via damp mopping.",
              alternative: "Use fan circulation without stirring dry floor dust.",
            },
            moderate: {
              reason: "Better alternative than heavy outdoor exercise when AQI is 101–200.",
              alternative:
                "Keep workouts away from smoky kitchens and consider HEPA filtration if available.",
            },
            poor: {
              reason: "Preferable to outdoor cardio when outdoor AQI reaches Poor (201–300).",
              alternative:
                "Run a properly sized HEPA purifier if available and keep outdoor doors shut.",
            },
            very_poor: {
              reason:
                "Safer alternative to outdoor workouts, though extreme exertion should stay moderate indoors.",
              alternative:
                "Choose moderate yoga, bodyweight strength, or stretching inside clean rooms.",
            },
            severe: {
              reason:
                "Severe outdoor air leaks indoors over time, so keep indoor breathing intensity modest.",
              alternative: "Stick to gentle mobility/stretching rather than heavy indoor sprints.",
            },
          },
        },
        ventilation: {
          title: "Ventilation & fresh-air timing",
          variants: {
            no_station: {
              reason:
                "Outdoor station data is missing to confirm whether opening windows improves indoor air.",
              alternative:
                "Always exhaust cooking smoke directly outdoors, and avoid wide window opening if hazy.",
            },
            unavailable_aqi: {
              reason: "Cannot confirm clean outdoor dilution air when CPCB AQI is unavailable.",
              alternative:
                "Use kitchen exhaust during cooking and keep roadside windows closed during peak traffic.",
            },
            unavailable_aqi_high_subindex: {
              reason:
                "At least one pollutant sub-index exceeds 200, making wide open windows risky.",
              alternative:
                "Keep windows closed except brief kitchen smoke venting, and use filtration if available.",
            },
            stale_precaution: {
              reason:
                "Outdoor readings are over 6 hours old; current outdoor smoke may have shifted.",
              alternative:
                "Ventilate briefly only if outdoor air looks clear and smell-free, while venting cooking.",
            },
            good: {
              reason:
                "Good outdoor AQI (0–50) allows healthy cross-ventilation to clear indoor CO2 and odors.",
              alternative: "Open cross-windows briefly, keeping mesh screens clean of road dust.",
            },
            satisfactory: {
              reason:
                "Satisfactory AQI (51–100) supports routine ventilation away from direct traffic bursts.",
              alternative: "Air out rooms away from peak road rush or nearby burning.",
            },
            moderate: {
              reason:
                "With 101–200 AQI, wide-open windows all day can bring fine outdoor dust indoors.",
              alternative:
                "Keep windows mostly closed near busy roads; vent briefly only for cooking steam/smoke.",
            },
            poor: {
              reason:
                "Poor outdoor air (201–300) degrades indoor air quickly when windows remain wide open.",
              alternative:
                "Keep exterior windows shut; vent kitchen only during cooking, and use HEPA filtration.",
            },
            very_poor: {
              reason: "Very Poor outdoor air (301–400) should be kept outside as much as possible.",
              alternative:
                "Keep windows closed, seal obvious gaps safely, and manage indoor smoke at the source.",
            },
            severe: {
              reason: "Severe outdoor AQI (401–500) rapidly infiltrates unsealed rooms.",
              alternative:
                "Keep windows/balcony doors shut and run maintained HEPA purifiers if available.",
            },
          },
        },
      },
      timelineTitle: "Time-of-Day Planning",
      timelineHonestyNote:
        "Honesty check: Monitoring stations report current or recent observations, not hourly forecasts. Guidance below pairs routine daily patterns with your current verified AQI status and never claims an hour is cleaner without time-specific measurements.",
      timelineOzoneExtra:
        "Current dominant pollutant is Ozone (O3): sunlight can drive higher afternoon ozone formation—favor shaded or indoor exertion.",
      periods: {
        morning: {
          label: "Morning",
          timeHint: "Early commute & household prep",
          byVariant: {
            general:
              "Use baseline caution near busy morning school/work traffic until local AQI is loaded.",
            stale:
              "Station data is over 6 hours old — avoid assuming morning air is clean until refreshed.",
            low_risk:
              "Current verified category supports routine outdoor errands and calm walks away from congested junctions.",
            moderate_risk:
              "Keep heavy morning cardio shorter or pick low-traffic lanes; children and sensitive adults should pace effort.",
            high_risk:
              "Avoid outdoor morning jogs; use indoor exercise and wear a fitted N95 mask on morning commutes.",
          },
        },
        afternoon: {
          label: "Afternoon",
          timeHint: "Midday errands & sun hours",
          byVariant: {
            general:
              "Combine errands to reduce extra road trips and prioritize smoke-free indoor cooking ventilation.",
            stale:
              "Refresh station reading during midday before scheduling outdoor sports or opening all windows.",
            low_risk:
              "Generally comfortable for normal outdoor routines; stay hydrated and use shaded routes in warm sun.",
            moderate_risk:
              "Keep windows on busy road sides mostly shut and avoid vigorous afternoon exertion outdoors.",
            high_risk:
              "Stay indoors with windows closed; delay non-essential trips or use enclosed transport with N95 protection.",
          },
        },
        evening: {
          label: "Evening",
          timeHint: "Return commute & peak traffic",
          byVariant: {
            general:
              "Heavy evening road traffic often raises kerbside exhaust — avoid lingering at busy junctions.",
            stale:
              "Do not assume evening conditions match an observation older than 6 hours; recheck station timestamp.",
            low_risk:
              "Suitable for evening walks away from rush-hour arterial roads; damp-mop settled dust indoors.",
            moderate_risk:
              "Return commute traffic adds roadside exposure — prefer enclosed public transit or N95 protection.",
            high_risk:
              "Keep evening family play indoors, shut exterior windows, and keep evening cooking smoke vented cleanly.",
          },
        },
        night: {
          label: "Night",
          timeHint: "Sleep prep & indoor air",
          byVariant: {
            general:
              "Keep bedrooms free of mosquito-coil smoke, incense, and unvented combustion before sleep.",
            stale:
              "Check the freshest nearby station reading before leaving bedroom windows open overnight.",
            low_risk:
              "Brief bedroom airing before sleep is comfortable when neighborhood smoke/odors are absent.",
            moderate_risk:
              "Close traffic-facing bedroom windows overnight and use clean indoor air circulation.",
            high_risk:
              "Keep windows shut overnight, eliminate all indoor combustion smoke, and run a maintained HEPA filter if available.",
          },
        },
      },
      travelTitle: "Low-Emission Travel Choices",
      travelSubtitle:
        "Practical travel habits that lower vehicle emissions and personal roadside exposure without unsupported percentage claims.",
      travelOptions: {
        short_walk: {
          title: "Walk for suitable short journeys",
          detail:
            "Replaces short polluting two-wheeler or car cold-start trips on quiet local lanes.",
          byExposure: {
            general: "Best on low-traffic side streets when ambient air is verified comfortable.",
            stale:
              "Keep walks brief and away from heavy traffic smoke while readings are outdated.",
            low: "Great fit right now — prefer shaded, low-traffic lanes.",
            moderate:
              "Keep walks short along quieter lanes; skip heavy roadside walking if sensitive.",
            high: "Switch longer walks to enclosed transit, or wear a fitted N95 mask for unavoidable short trips.",
          },
        },
        public_transport: {
          title: "Use metro or public buses",
          detail: "Moves more people per vehicle kilometer and lowers congestion emissions.",
          byExposure: {
            general:
              "Prefer enclosed buses or metro corridors over open two-wheelers on dense roads.",
            stale: "Reliable enclosed option when current outdoor station freshness is uncertain.",
            low: "Practical low-emission option for medium and long city commutes.",
            moderate:
              "Prefer enclosed metro/AC buses to reduce direct tailpipe inhalation in traffic.",
            high: "Strongly preferred over two-wheelers or open autos; pair with an N95 mask in stations.",
          },
        },
        carpooling: {
          title: "Carpool or share daily rides",
          detail:
            "Cuts duplicate single-occupant car or taxi trips along shared office/school routes.",
          byExposure: {
            general: "Coordinate neighborhood school or office rides to reduce peak-hour vehicles.",
            stale: "Helps keep windows closed in traffic while reducing total road vehicle trips.",
            low: "Great everyday habit to ease neighborhood traffic dust and fumes.",
            moderate: "Keep cabin air on recirculation inside heavy traffic jams.",
            high: "Useful when enclosed travel is essential; keep cabin filters clean and recirculation on.",
          },
        },
        combine_errands: {
          title: "Combine daily errands into one loop",
          detail: "Avoids repeated cold-engine starts that emit more pollutants per kilometer.",
          byExposure: {
            general: "Plan groceries, banking, and pickups in a single planned trip.",
            stale: "Minimizes extra unverified outdoor road exposure across the day.",
            low: "Saves time, fuel, and unnecessary neighborhood traffic.",
            moderate: "Reduces total time spent near congested markets and signals.",
            high: "Helps stay indoors more of the day while still completing essential tasks.",
          },
        },
        avoid_unnecessary_trips: {
          title: "Avoid unnecessary vehicle trips",
          detail:
            "Use calls, remote errands, or flexible timing instead of avoidable peak-hour drives.",
          byExposure: {
            general: "Skip non-urgent drives and avoid idling engines while parked.",
            stale: "Prudent step until a fresh station reading confirms clean outdoor conditions.",
            low: "Reduces local emissions around schools, clinics, and residential lanes.",
            moderate:
              "Cutting discretionary traffic helps keep both personal and neighborhood air cleaner.",
            high: "Priority choice today — postponing non-urgent trips directly reduces Poor/Severe exposure.",
          },
        },
      },
      indoorTitle: "Indoor Air Recommendations",
      indoorSubtitle:
        "Practical, evidence-aligned home habits — no ozone generators or houseplant air-cleaning myths.",
      windowsPolicyNote: {
        open_when_comfortable:
          "Outdoor air band supports opening cross-windows briefly when nearby road smoke or dust is low.",
        moderate_caution:
          "Limit all-day window opening near traffic; vent briefly for cooking steam/smoke or when clean breeze returns.",
        keep_closed:
          "Keep exterior windows closed during Poor–Severe outdoor air except brief essential kitchen smoke venting.",
        uncertain:
          "Outdoor status is incomplete or stale — avoid leaving traffic-facing windows wide open, and vent indoor cooking smoke directly outside.",
      },
      indoorItems: {
        windows_timing: {
          title: "Windows & ventilation timing",
          detail:
            "Match window opening to verified outdoor AQI rather than guesswork, and always run kitchen exhaust when cooking.",
        },
        hepa_filtration: {
          title: "Properly sized & maintained HEPA filtration",
          detail:
            "If using a room air purifier, choose one with a true HEPA filter sized for your room area, keep doors/windows closed while running, and replace filters on schedule.",
        },
        smoke_combustion_free: {
          title: "Zero indoor smoke & unnecessary combustion",
          detail:
            "Avoid indoor tobacco smoke, mosquito coils, trash burning near windows, and heavy incense/candles; damp-mop dust instead of dry sweeping.",
        },
        myth_warning: {
          title: "Avoid ozone generators & houseplant claims",
          detail:
            "Do not use ozone-generating 'purifiers' (ozone irritates lungs), and do not rely on houseplants to clean room air — filtration and source control do the real work.",
        },
      },
    },
    quickLinksTitle: "Explore practical guidance available now",
    goToIndoor: "Open Indoor Air Coach",
    goToChoices: "Explore Better Choices",
    goToLearn: "Read Indian AQI Guide",
  },
  indoor: {
    title: "Indoor Air Coach",
    subtitle:
      "Practical, evidence-aligned guidance for Indian homes—connecting outdoor station context to everyday indoor habits without guessing indoor readings.",
    disclaimer:
      "Important: Outdoor monitoring stations never measure the air inside your rooms. Cooking smoke, incense, smoking, dampness, and airflow strongly shape indoor air.",
    coach: {
      overviewTitle: "Indoor Air Overview",
      outdoorVsIndoorTitle: "Outdoor AQI vs. actual indoor air",
      outdoorVsIndoorPoints: [
        "CPCB outdoor stations measure ambient air across kilometers around the monitor—not what settles inside your bedroom or kitchen.",
        "Inside air can be worse than outdoors during frying/tadka cooking, incense burning, mosquito coils, or smoking—or relatively better when windows stay closed against heavy outdoor dust and filtered properly.",
        "Outdoor CPCB AQI is used here strictly as dilution and window-opening context, never as an indoor AQI measurement.",
      ],
      outdoorContextLabel: "Current outdoor context from selected station",
      selectLocationCta: "Select or change location on Today",
      contextStates: {
        no_station: {
          badge: "Outdoor AQI unavailable",
          headline: "No outdoor monitoring station is selected yet.",
          detail:
            "Without a selected nearby station, VayuSetu treats outdoor dilution air as unverified. Focus on controlling indoor smoke sources first and avoid wide-open traffic-side windows until outdoor air is checked.",
        },
        unavailable_aqi: {
          badge: "Official outdoor AQI unavailable",
          headline: "Selected station lacks enough synchronized CPCB pollutants.",
          detail:
            "Outdoor AQI is withheld (minimum 3 CPCB pollutants including PM2.5 or PM10 required). Because outdoor cleanliness is unconfirmed, keep indoor smoke control high and open windows selectively away from dust.",
        },
        unavailable_aqi_high_subindex: {
          badge: "Caution: elevated pollutant (> 200)",
          headline: "Overall AQI is incomplete, but at least one outdoor sub-index exceeds 200.",
          detail:
            "Treat outdoor air cautiously as elevated pollution. Keep exterior windows closed except brief kitchen exhaust during cooking.",
        },
        stale_outdoor: {
          badge: "Stale outdoor reading (> 6h)",
          headline:
            "Outdoor station data is over 6 hours old and may no longer match outside conditions.",
          detail:
            "Do not treat outdated outdoor AQI as clean dilution air. Refresh on Today or inspect a closer station before cross-ventilating.",
        },
        delayed_outdoor: {
          badge: "Delayed outdoor reading (2–6h)",
          headline: "Outdoor context reflects recent station status (2–6 hours old).",
          detail:
            "Pair this context with what you visibly see or smell outside (street dust, waste burning, or haze) before opening windows wide.",
        },
        fresh_outdoor: {
          badge: "Fresh outdoor context (≤ 2h)",
          headline: "Recent verified outdoor station data is available for ventilation context.",
          detail:
            "Remember: even with fresh outdoor readings, indoor cooking fumes and combustion still need direct control inside.",
        },
      },
      ventilationTitle: "Ventilation Guidance",
      ventilationSubtitle:
        "Balancing fresh-air dilution against outdoor particle infiltration—without time-of-day guesswork.",
      ventilationHonestyNote:
        "Honesty rule: Monitoring feeds report current or past station readings, not hourly predictions. VayuSetu never claims a particular hour of the day has cleaner outdoor air without verified time-specific data.",
      ventilationModes: {
        open_cross_ventilate: {
          badge: "Cross-ventilation supportive",
          headline: "Outdoor band (Good/Satisfactory) generally supports brief natural airing.",
          summary:
            "Open opposite windows briefly to refresh stale room air when nearby road dust and neighborhood burning are visibly absent.",
        },
        cautious_selective: {
          badge: "Selective ventilation only",
          headline: "Moderately Polluted outdoor air (101–200): ventilate selectively.",
          summary:
            "Prefer opening windows away from busy road sides briefly for indoor moisture/cooking clearance rather than leaving all windows wide open.",
        },
        keep_closed_vent_cooking: {
          badge: "Keep exterior windows closed",
          headline: "Poor to Severe outdoor conditions: limit outdoor air infiltration.",
          summary:
            "Keep exterior doors and windows shut except brief targeted kitchen smoke venting, and prioritize indoor filtration plus source control.",
        },
        uncertain_stale_or_missing: {
          badge: "Outdoor dilution unconfirmed",
          headline: "Outdoor AQI is missing or stale—use cautious indoor source control first.",
          summary:
            "Avoid leaving traffic-facing windows wide open unverified; actively vent cooking steam and combustion smoke outdoors.",
        },
      },
      ventilationRules: {
        when_to_open: {
          title: "When to open windows",
          byMode: {
            open_cross_ventilate:
              "Open two windows briefly across a room when outdoor air around your building looks clear and free of street smoke or construction dust.",
            cautious_selective:
              "Open briefly only on calm, non-roadside faces to clear indoor heat, dampness, or cooking steam—avoid leaving street windows wide open.",
            keep_closed_vent_cooking:
              "Limit window opening strictly to short, necessary clearing of kitchen fumes or strong chemical odors.",
            uncertain_stale_or_missing:
              "Check live freshness on Today first; only crack open windows away from smoke when clearing indoor cooking or moisture buildup.",
          },
        },
        when_to_close: {
          title: "When to keep windows closed",
          byMode: {
            open_cross_ventilate:
              "Even on Good/Satisfactory days, close road-facing windows during heavy local traffic jams, leaf burning, or sweeping nearby.",
            cautious_selective:
              "Close traffic-facing and balcony windows during peak rush, visible haze, or nearby construction dust.",
            keep_closed_vent_cooking:
              "Keep living and bedroom windows shut continuously against Poor–Severe outdoor particulates; use a rolled damp towel or draft strip under loose door gaps if smoke seeps in.",
            uncertain_stale_or_missing:
              "Keep main windows closed if outdoor haze, exhaust odor, or neighbor waste smoke is noticeable while station status is stale/unavailable.",
          },
        },
        cross_ventilation: {
          title: "Cross-ventilation basics",
          byMode: {
            open_cross_ventilate:
              "Open opposite or diagonal vents/windows for 10–15 minutes to flush indoor CO2 and odors instead of cracking one stagnant corner.",
            cautious_selective:
              "If cross-ventilating briefly, pick cleaner courtyard/garden sides first and wipe mesh screens regularly so trapped dust does not blow inside.",
            keep_closed_vent_cooking:
              "Avoid full-home cross-ventilation while outdoor AQI is Poor–Severe; rely on internal fan circulation plus mechanical HEPA filtration instead.",
            uncertain_stale_or_missing:
              "Wait for confirmed Good/Satisfactory live readings before running long cross-breezes through bedrooms.",
          },
        },
        cooking_ventilation: {
          title: "Ventilating during cooking",
          byMode: {
            open_cross_ventilate:
              "Switch on the kitchen chimney or exhaust fan before frying/tadka and leave the kitchen window open slightly until steam clears.",
            cautious_selective:
              "Always run kitchen exhaust outdoors while cooking; keep the kitchen door closed from bedrooms so cooking particles stay contained.",
            keep_closed_vent_cooking:
              "Even on Poor/Severe outdoor days, indoor tadka/frying smoke peaks rapidly—run kitchen exhaust or crack the kitchen window briefly while keeping bedroom doors shut.",
            uncertain_stale_or_missing:
              "Exhaust cooking smoke straight outdoors every session; short bursts of cooking fumes are one of the highest indoor PM2.5 sources.",
          },
        },
        poor_aqi_infiltration: {
          title: "Stopping outdoor pollution entry",
          byMode: {
            open_cross_ventilate:
              "Check window mesh screens and door sweeps periodically so occasional dust gusts stay outside.",
            cautious_selective:
              "Turn cabin/window AC vents off 'fresh air intake' when road dust rises, and keep exterior door sweeps snug.",
            keep_closed_vent_cooking:
              "Check visible gaps under entrance doors and balcony sliders; keeping rooms closed lets a mechanical purifier or dust settling reduce particle buildup.",
            uncertain_stale_or_missing:
              "Keep balcony sliders closed facing busy streets until a fresh station update confirms acceptable outdoor dilution air.",
          },
        },
      },
      sourcesTitle: "Indoor Pollution Sources & Practical Reduction",
      sourcesSubtitle:
        "Even with closed windows, indoor combustion, sprays, and resuspended dust shape the air your household breathes.",
      particulateContextNote:
        "Note: Outdoor particulate pollution (PM2.5/PM10) is currently dominant at the selected station—reducing indoor smoke prevents particles from piling up inside.",
      sourceImpactLabel: "Why it matters",
      sourceActionLabel: "Simple action",
      sources: {
        cooking_smoke: {
          title: "Cooking smoke and fumes",
          impact:
            "High-heat frying, tadka, grilling, and poorly vented gas burners emit spikes of fine PM2.5 particles and nitrogen dioxide indoors.",
          action:
            "Always switch on an exhaust fan or chimney, use pot lids while simmering, keep kitchen doors closed toward bedrooms, and avoid unvented biomass/chulha smoke indoors.",
        },
        tobacco_smoke: {
          title: "Tobacco smoke",
          impact:
            "Cigarettes and bidis release persistent fine particulates and toxic gases that cling to curtains, mattresses, and walls long after smoking stops.",
          action:
            "Keep the entire home and balcony threshold strictly smoke-free—opening one window or running a fan does not remove secondhand smoke.",
        },
        incense_candles: {
          title: "Incense and candles",
          impact:
            "Burning agarbatti, dhoop, scented candles, or mosquito coils creates concentrated indoor smoke and ultrafine particles right at breathing height.",
          action:
            "Use incense/dhoop sparingly in a well-vented spot rather than closed bedrooms, and prefer liquid/physical mosquito screens instead of smoke coils overnight.",
        },
        cleaning_products: {
          title: "Cleaning products & sprays",
          impact:
            "Strong chemical sprays, bleach mixtures, aerosols, and scented air fresheners release irritating volatile gases without actually cleaning the air.",
          action:
            "Use mild fragrance-free soap solutions with a damp cloth, never mix bleach with ammonia/acid cleaners, and store chemicals tightly sealed.",
        },
        dust_construction: {
          title: "Dust & indoor/nearby construction",
          impact:
            "Dry sweeping and indoor renovation sanding kick settled coarse and fine dust particles straight back into lungs.",
          action:
            "Switch from dry broom sweeping to damp mopping and wet cloth dusting, leave dusty shoes at the entryway, and wash bedding covers periodically.",
        },
        poor_ventilation: {
          title: "Poor ventilation & trapped dampness",
          impact:
            "Closed unventilated bathrooms and damp corners trap cooking odors, CO2, and mold spores that irritate allergies and airways.",
          action:
            "Run bathroom/kitchen exhaust fans after use, dry damp towels thoroughly outdoors, and fix dripping leaks early.",
        },
      },
      purifierTitle: "Air Purifier & Filtration Guidance",
      purifierSubtitle:
        "Neutral, physics-based guidance—never brand promotion, unverified claims, or unsafe ozone emitters.",
      purifierMedicalNote:
        "Reminder: HEPA filtration lowers airborne indoor particles as part of clean-air hygiene; it is not a medical device or cure for respiratory illness.",
      purifiers: {
        hepa_basics: {
          title: "HEPA filtration and its limits",
          detail:
            "Mechanical True HEPA (H13/H14) media physically captures airborne dust, smoke, and fine PM2.5 particles passing through the fan.",
          caveat:
            "Limitation: HEPA alone does not capture gases like CO or NO2—only substantial activated carbon helps slightly with odors/VOCs, and no purifier cleans particles sitting in unventilated adjacent rooms.",
        },
        cadr_room_size: {
          title: "CADR and matching room size",
          detail:
            "Check the unit's Clean Air Delivery Rate (CADR, m³/h) against your closed bedroom or study floor area so air cycles smoothly multiple times per hour without deafening fan noise.",
          caveat:
            "An undersized purifier in a large open hall or with open exterior doors moves too little clean air to keep up.",
        },
        filter_maintenance: {
          title: "Filter maintenance and replacement",
          detail:
            "Vacuum or gently wash the outer mesh pre-filter every 1–2 weeks to clear heavy Indian household lint and dust, and replace saturated main HEPA filters on schedule.",
          caveat:
            "Clogged HEPA filters choke airflow quietly while continuing to spin the fan; sealed replacement budgets matter when choosing a unit.",
        },
        ozone_avoidance: {
          title: "Avoid ozone-generating air cleaners",
          detail:
            "Devices marketed as 'ozone purifiers', UV-ozone lamps, or unverified bipolar ionizers can release ozone gas indoors.",
          caveat:
            "Safety rule: Ozone directly irritates airways and worsens asthma even indoors—stick purely to mechanical HEPA filtration.",
        },
        houseplant_reality: {
          title: "Why houseplants cannot clean room air",
          detail:
            "Common potted plants add greenery, but controlled indoor studies show normal room plant counts do not meaningfully lower PM2.5 or particulate smoke.",
          caveat: "Avoid overwatering soil indoors as wet potting mix can encourage mold growth.",
        },
      },
      roomsTitle: "Room-by-Room Practical Tips",
      roomsSubtitle: "Affordable steps tailored to how Indian households use each space.",
      rooms: {
        living_room: {
          title: "Living room",
          focus: "Entryway dust control & shared air",
          tips: [
            "Keep an entryway shoe rack and washable doormat so outdoor road dust is not tracked across sofas and rugs.",
            "Prefer damp mopping and wipe TV/fan blades gently with a wet cloth instead of feather dusters.",
          ],
          modeNote: {
            open_cross_ventilate:
              "Outdoor AQI allows short cross-breezes through shared hall windows when street traffic is quiet.",
            cautious_selective:
              "Keep street-facing hall windows closed during peak traffic; air out briefly away from road fumes.",
            keep_closed_vent_cooking:
              "Keep main entrance gaps sealed with a door sweep and keep balcony sliders closed.",
            uncertain_stale_or_missing:
              "Avoid propping the main corridor/balcony door open all afternoon until a fresh reading is verified.",
          },
        },
        bedroom: {
          title: "Bedroom",
          focus: "Cleanest sleep zone (8+ hours/day)",
          tips: [
            "Never burn mosquito coils, dhoop, or scented candles inside bedrooms before sleep.",
            "Wash pillowcases and curtains regularly; if using one purifier in the home, prioritize closing the bedroom door and running it there overnight.",
          ],
          modeNote: {
            open_cross_ventilate:
              "Brief evening/morning airing before sleep is comfortable if neighborhood smoke is absent.",
            cautious_selective:
              "Close traffic-facing bedroom windows at night and keep bedroom fabrics dusted.",
            keep_closed_vent_cooking:
              "Keep bedroom windows shut 24/7 during Poor–Severe air and concentrate HEPA filtration here for overnight rest.",
            uncertain_stale_or_missing:
              "Keep windows shut overnight rather than risking unverified early-morning neighborhood smoke drift.",
          },
        },
        kitchen: {
          title: "Kitchen",
          focus: "Highest indoor smoke spike zone",
          tips: [
            "Start the exhaust fan or chimney 1–2 minutes before lighting oil/ghee tadka and run it for several minutes after finishing.",
            "Use lids on boiling pots and clean greasy exhaust mesh filters monthly so suction remains strong.",
          ],
          modeNote: {
            open_cross_ventilate:
              "Exhaust plus open kitchen window clears cooking particles fast while keeping living areas comfortable.",
            cautious_selective:
              "Keep the interior door toward living/bedrooms shut while running the kitchen exhaust fan outdoors.",
            keep_closed_vent_cooking:
              "Always exhaust cooking smoke outdoors anyway (cooking fumes can spike higher than Poor outdoor air), then shut the kitchen window once smoke clears.",
            uncertain_stale_or_missing:
              "Never cook without exhaust/venting in a sealed room; contain cooking fumes to the kitchen only.",
          },
        },
        children_room: {
          title: "Children's room",
          focus: "Developing lungs & low-dust play floor",
          tips: [
            "Keep soft stuffed toys minimal and washable so settled floor dust does not stir up during floor play.",
            "Avoid fragranced aerosol sprays, incense smoke, and dry sweeping while children are inside.",
          ],
          modeNote: {
            open_cross_ventilate:
              "Safe for brief fresh-air exchange away from dusty play areas; damp-wipe study desks daily.",
            cautious_selective:
              "Prioritize indoor calm play on dusty afternoons and avoid leaving busy-street windows open.",
            keep_closed_vent_cooking:
              "Keep windows closed cleanly, keep children indoors from high outdoor pollution, and run clean HEPA filtration if available.",
            uncertain_stale_or_missing:
              "Keep the room smoke-free and clean with damp mopping while checking nearby stations for fresher updates.",
          },
        },
        work_study: {
          title: "Work / study area",
          focus: "Alertness without stuffiness or chemical odors",
          tips: [
            "Place desks away from strong printer/toner heat and unvented hallway smoke.",
            "Use a simple silent fan for comfort and take brief hydration breaks cleanly away from indoor sprays.",
          ],
          modeNote: {
            open_cross_ventilate:
              "Short 10-minute window breaks keep indoor CO2 comfortable and focus sharp.",
            cautious_selective:
              "Crack a clean-side window briefly between study sessions rather than leaving street-side vents open all day.",
            keep_closed_vent_cooking:
              "Keep windows shut, prevent stuffiness by gently circulating clean interior room air, and avoid incense/candles near desks.",
            uncertain_stale_or_missing:
              "Keep study doors closed during kitchen cooking so food smoke does not settle in the workspace.",
          },
        },
      },
      routineTitle: "Daily Indoor Routine",
      routineSubtitle:
        "Simple repeatable habits across your household's day (never a forecast of outdoor air quality).",
      routineHonestyNote:
        "Transparency note: Routine blocks reflect practical home chores—they do not predict whether outdoor AQI is better or worse at those hours.",
      routine: {
        morning: {
          label: "Morning",
          windowHint: "Reset & floor care",
          practice:
            "Check Today's fresh station status before deciding on window airing; complete damp mopping and wipe dusty surfaces instead of dry broom sweeping.",
        },
        cooking_hours: {
          label: "Cooking hours",
          windowHint: "Breakfast, lunch & dinner prep",
          practice:
            "Run kitchen exhaust/chimney every time frying or tadka starts, close connecting bedroom doors, and wipe oil-mist surfaces afterward.",
        },
        afternoon: {
          label: "Afternoon",
          windowHint: "Entryway & dust control",
          practice:
            "Keep dusty footwear at the entrance, keep road-side doors closed if street dust kicks up, and dry laundry outdoors away from active burning.",
        },
        evening: {
          label: "Evening",
          windowHint: "Source control",
          practice:
            "Skip indoor mosquito coils and heavy dhoop/incense smoke inside living areas; vacuum purifier pre-filters on weekly check days.",
        },
        night: {
          label: "Night",
          windowHint: "Clean sleep preparation",
          practice:
            "Keep bedroom combustion zero, close windows facing busy streets or uncertain outdoor readings, and run a maintained HEPA filter overnight if used.",
        },
      },
    },
    focus: {
      title: "Home Air Assistant",
      heroEyebrow: "Indoor Action Plan",
      outdoorBoundaryBadge: "Outdoor stations do not measure indoor air",
      summaryByMode: {
        open_cross_ventilate:
          "Outside air is relatively clean right now—air out rooms briefly, exhaust kitchen steam, and keep indoor smoke zero.",
        cautious_selective:
          "Outdoor air is moderate—keep main road windows closed, run kitchen exhaust while cooking, and keep indoor dust low.",
        keep_closed_vent_cooking:
          "Keep outdoor windows closed right now; run kitchen exhaust only while cooking and avoid indoor smoke or incense.",
        uncertain_stale_or_missing:
          "No fresh outdoor reading is verified nearby—keep street-side windows closed by default and focus on indoor smoke control.",
      },
      staleOutdoorReminder:
        "No fresh outdoor reading is verified nearby—keep street-side windows closed by default and focus on indoor smoke control.",
      particulateNote:
        "Fine particles (PM2.5/PM10) dominate outside—keep doors sealed against street dust and avoid frying smoke or dry sweeping.",
      actionsHeading: "Top Actions for Your Home",
      equipmentHint: "Tailored to your home profile",
      selectLocationCta: "Check or change location on Today",
      statusLabels: {
        do_now: "Do Now",
        caution: "Be Careful",
        verify_first: "Play It Safe",
      },
      reasonLabels: {
        equipment_purifier: "Your Purifier",
        equipment_ac: "Your AC",
        equipment_exhaust: "Your Kitchen Exhaust",
        interest_family: "Family Care",
        outdoor_context: "Current Outdoor Context",
      },
      actions: {
        ventilation_windows: {
          title: "Manage Windows & Air Flow",
          byMode: {
            open_cross_ventilate:
              "Open opposite windows briefly while outside air stays clear and calm.",
            cautious_selective:
              "Keep street-facing windows shut; crack a rear window briefly only during active cooking.",
            keep_closed_vent_cooking:
              "Keep outdoor windows closed and avoid pulling dusty or smoky air indoors.",
            uncertain_stale_or_missing:
              "Keep road-facing windows closed until fresh local outdoor readings are available.",
          },
        },
        hepa_purifier: {
          title: "Use HEPA Purifier Effectively",
          byMode: {
            open_cross_ventilate:
              "Save filter life—run your purifier mainly during cooking spikes or bedroom rest.",
            cautious_selective:
              "Run your purifier in occupied bedrooms with doors and windows closed.",
            keep_closed_vent_cooking:
              "Run your purifier continuously in closed sleeping or living rooms.",
            uncertain_stale_or_missing:
              "Run your purifier in closed bedrooms overnight or during cooking while outdoor readings remain unverified.",
          },
        },
        kitchen_exhaust: {
          title: "Vent Kitchen Cooking Smoke",
          byMode: {
            open_cross_ventilate:
              "Run your chimney/exhaust fan and cover pans to keep cooking steam low.",
            cautious_selective:
              "Switch on exhaust before high-heat frying or tadka and keep room doors shut.",
            keep_closed_vent_cooking:
              "Run kitchen exhaust while cooking and close connecting doors to bedrooms.",
            uncertain_stale_or_missing:
              "Always switch on kitchen exhaust during cooking and keep inner doors closed.",
          },
        },
        ac_recirculation: {
          title: "Set AC to Indoor Recirculation",
          byMode: {
            open_cross_ventilate:
              "Standard ACs do not filter PM2.5—use recirculation only for cooling alongside brief airing.",
            cautious_selective:
              "Keep AC on recirculate mode so outdoor dust stays out; note standard ACs do not filter PM2.5.",
            keep_closed_vent_cooking:
              "Use closed recirculation with clean dust screens—remember standard ACs do not remove PM2.5.",
            uncertain_stale_or_missing:
              "Use indoor recirculation mode if cooling; note standard ACs do not remove fine PM2.5.",
          },
        },
        source_control_cleaning: {
          title: "Cut Indoor Smoke & Damp-Wipe Dust",
          byMode: {
            open_cross_ventilate:
              "Use a damp cloth instead of dry brooms and limit incense or mosquito coils.",
            cautious_selective:
              "Skip incense, candles, and coils inside; damp-mop settled dust near entrances.",
            keep_closed_vent_cooking:
              "Keep indoor burning strictly zero and damp-wipe floors instead of dry sweeping.",
            uncertain_stale_or_missing:
              "Avoid incense, coils, and dry sweeping indoors so dust stays settled cleanly.",
          },
        },
      },
      detailsHeading: "Optional Details",
      whyMattersTitle: "Why this matters",
      whyMattersPoints: [
        "Outdoor CPCB stations measure street and neighbourhood air—cooking fumes, incense, and dust decide what you actually breathe indoors.",
        "Without a fresh outdoor check, keeping street-facing windows shut avoids unintentionally letting dusty or smoky air inside.",
        "Dry sweeping kicks settled particles back up; damp mopping removes dust with far less floating grit.",
      ],
      learnMoreTitle: "Learn more (equipment & myths)",
      learnMorePoints: [
        {
          title: "Common indoor pollution sources",
          detail:
            "High-heat frying/tadka, incense, dhoop, mosquito coils, candles, and indoor smoking can spike indoor particles above outdoor levels.",
        },
        {
          title: "What air cleaners & ACs actually do",
          detail:
            "A true HEPA purifier cleans particles only in a closed room sized to its CADR. Standard split/window ACs cool air and trap large lint—they do not filter fine PM2.5.",
        },
        {
          title: "Avoid ozone-generating air cleaners",
          detail:
            "Skip ionizers or ozone-generating purifiers—ozone irritates airways and can form harmful byproducts indoors.",
        },
        {
          title: "Indoor plants limitation",
          detail:
            "Houseplants add greenery and comfort, not meaningful whole-room removal of PM2.5 or combustion gases.",
        },
      ],
    },
  },
  choices: {
    title: "Better Choices",
    subtitle:
      "Practical everyday decisions that help lower community emissions and waste—paired honestly with personal air-exposure safety.",
    distinctionTitle: "Lower emissions vs. lower personal exposure",
    distinctionBody:
      "Choosing public transport, carpooling, or combining errands reduces tailpipe emissions for your city—even though standing at a busy roadside stop or walking alongside traffic may still expose you to higher local smoke than an indoor space. Personal exposure and emission reduction are separate decisions.",
    personalizedTitle: "Personalized Recommendations for Your Area",
    personalizedSubtitle:
      "Connects your selected CPCB station, dominant pollutant, and Smart Air Day Planner priority cleanly to today's commute and outdoor decisions.",
    selectLocationCta: "Select or change location on Today",
    plannerAlignmentLabel: "Smart Air Day Planner priority",
    particulateAlert:
      "Particulate alert (PM2.5/PM10 dominant): prioritize respiratory protection (well-fitted N95 mask indoors-to-transit, minimal roadside exertion) alongside any lower-emission travel choice.",
    focusByKey: {
      no_station: {
        badge: "Location not selected",
        headline: "General low-emission choices only — local outdoor exposure is unverified.",
        body: "Low-waste household habits and cutting unnecessary trips make sense anytime. Before open-air walking or cycling commutes, select your area on Today to check verified CPCB air quality.",
      },
      unavailable_aqi: {
        badge: "Official AQI unavailable",
        headline:
          "Community emission choices remain useful, while outdoor exposure stays unconfirmed.",
        body: "Avoid assuming current street air is clean when fewer than 3 synchronized CPCB pollutants are reported. Prefer indoor energy/smoke savings today and wear protection near dusty roads.",
      },
      unavailable_aqi_high_subindex: {
        badge: "Caution: elevated pollutant (> 200)",
        headline: "Prioritize reducing outdoor exposure over open-air commuting today.",
        body: "Although overall AQI is incomplete, at least one reported sub-index exceeds 200. Postpone avoidable road trips or switch open walks/cycling to enclosed transit.",
      },
      stale_data: {
        badge: "Stale outdoor reading (> 6h)",
        headline: "Do not rely on outdated (> 6h) station data to judge open-air commutes.",
        body: "Keep lower-emission household and errand-batching habits active, and refresh a nearby monitor before long outdoor walking or cycling trips.",
      },
      clean_air_habits: {
        badge: "Good / Satisfactory context",
        headline:
          "Current verified CPCB band supports active lower-emission commuting on calmer lanes.",
        body: "Walking short errands, cycling in bike-safe lanes, and metro/bus rides all help reduce local tailpipe fumes right now—avoiding direct diesel exhaust corridors.",
      },
      moderate_balance: {
        badge: "Moderately Polluted (101–200)",
        headline:
          "Choose enclosed low-emission transit and batch errands rather than heavy roadside exertion.",
        body: "Public buses/metro and carpooling trim neighborhood exhaust while limiting intense breathing next to busy traffic.",
      },
      high_aqi_protection: {
        badge: "Poor to Severe outdoor air",
        headline:
          "Protect your lungs first — do not swap vehicle trips for unmasked open-air walking or cycling.",
        body: "Cutting unnecessary travel and combining essential errands remain valuable, while essential commuting should move inside closed buses/metro/carpools paired with a fitted N95 mask.",
      },
    },
    commutingTitle: "Cleaner Commuting",
    commutingSubtitle:
      "Practical travel alternatives—showing benefits honestly alongside safety and outdoor AQI limits.",
    commuteStatuses: {
      supportive: "Supportive now",
      caution: "Use caution",
      avoid: "Avoid open exposure",
      unverified: "Verify local AQI",
    },
    commuteLabels: {
      whatItIs: "What it is",
      whenItMakesSense: "When it makes sense",
      practicalBenefit: "Practical benefit",
      safetyLimitation: "Safety & limitations",
      currentExposureNote: "Exposure context today",
    },
    commuting: {
      walk_short: {
        title: "Walking for suitable short journeys",
        whatItIs:
          "Replacing short local trips (500 m–2 km) with walking instead of firing up a two-wheeler or car.",
        whenItMakesSense:
          "When footpaths exist, outdoor CPCB AQI is Good/Satisfactory, and temperatures are safe.",
        practicalBenefit:
          "Eliminates cold-start tailpipe exhaust and noise along residential lanes.",
        safetyLimitation:
          "Avoid unmasked brisk walking along high-traffic dusty roads or during Poor–Severe outdoor air; prioritize footpath safety.",
        byBand: {
          good: "Good/Satisfactory air supports short neighborhood walks on quieter side streets.",
          moderate: "Keep walks brief along calm interior lanes; skip busy junctions if sensitive.",
          high_pollution:
            "Avoid open walking during Poor–Severe AQI unless short and unavoidable with a well-fitted N95 mask.",
          stale_or_missing:
            "Station status is stale or unavailable — avoid long roadside walks until fresh local AQI is verified.",
        },
      },
      cycle_practical: {
        title: "Cycling where safe and practical",
        whatItIs:
          "Using a bicycle for 2–6 km neighborhood errands, college, or office links where road geometry permits.",
        whenItMakesSense:
          "During verified Good/Satisfactory air along low-speed streets or dedicated cycle tracks in mild weather.",
        practicalBenefit:
          "Zero direct tailpipe emissions, affordable upkeep, and easy parking near markets.",
        safetyLimitation:
          "Never recommended without strict road-safety gear (helmet, lights, calm lanes), and avoid cycling in Poor–Severe AQI when rapid deep breathing draws more particles into lungs.",
        byBand: {
          good: "Suitable on safer low-traffic streets while avoiding heavy diesel corridors.",
          moderate:
            "Pace effort gently to avoid heavy breathing, and pick backstreets over highway intersections.",
          high_pollution:
            "Avoid cycling outdoors today — heavy breathing during Poor–Severe pollution elevates lung dose significantly.",
          stale_or_missing:
            "Verify fresh air quality first before relying on cycling along busy urban corridors.",
        },
      },
      public_transport: {
        title: "Public transport (buses and metro)",
        whatItIs:
          "Choosing metro rail, city buses, or electric feeder shuttles instead of solo private cars or two-wheelers.",
        whenItMakesSense:
          "Regular office, college, or city-wide commutes across congested urban corridors.",
        practicalBenefit:
          "Carries many commuters per trip, easing road congestion and fuel burn across busy routes.",
        safetyLimitation:
          "Platform waits or bus stops beside busy roads can still expose commuters to roadside dust; carry an N95 mask on Poor–Severe days.",
        byBand: {
          good: "Comfortable everyday default for longer urban trips.",
          moderate:
            "Metro or closed-window AC buses help cut roadside exhaust exposure while lowering total city emissions.",
          high_pollution:
            "Preferred over open two-wheelers; wear a fitted N95 mask while walking to and waiting at stops.",
          stale_or_missing:
            "Practical default over open two-wheelers when live outdoor AQI status is uncertain.",
        },
      },
      carpooling: {
        title: "Carpooling & shared rides",
        whatItIs:
          "Sharing daily school drops or office rides among neighbors, colleagues, or parents on similar routes.",
        whenItMakesSense:
          "Where public transit is sparse or for multi-passenger school/office runs.",
        practicalBenefit:
          "Replaces multiple single-occupant vehicles with one occupied trip, easing gate-hour idling.",
        safetyLimitation:
          "Requires coordination and keeping windows closed with cabin recirculation during smoky traffic bottlenecks.",
        byBand: {
          good: "Helps reduce neighborhood congestion around schools and workplaces.",
          moderate: "Use interior cabin recirculation inside slow traffic signals.",
          high_pollution:
            "Safer enclosure than two-wheelers when essential travel cannot move to metro/bus; verify clean cabin air filter.",
          stale_or_missing:
            "Reduces unnecessary vehicle trips cleanly without forcing prolonged open-air exposure.",
        },
      },
      combine_errands: {
        title: "Combining multiple errands into one trip",
        whatItIs:
          "Batching groceries, pharmacy stops, banking, and school pickups into one planned loop.",
        whenItMakesSense: "Any household running frequent neighborhood errands through the week.",
        practicalBenefit:
          "Eliminates repeated cold-engine starts, which produce higher fuel burn and emissions per kilometer.",
        safetyLimitation:
          "Requires a little planning upfront and carrying reusable cloth bags so extra trips are not needed.",
        byBand: {
          good: "Saves time and fuel even when air quality is comfortable.",
          moderate: "Cuts repeat trips past congested markets and traffic junctions.",
          high_pollution:
            "Directly lowers how often household members step into Poor–Severe outdoor air.",
          stale_or_missing: "Reduces both vehicle trips and unverified outdoor road exposure.",
        },
      },
      avoid_unnecessary_trips: {
        title: "Avoiding unnecessary vehicle journeys",
        whatItIs:
          "Replacing avoidable vehicle trips with phone/digital tasks, deliveries batched less often, or flexible timing.",
        whenItMakesSense:
          "Non-urgent errands, remote-capable workdays, or high-pollution advisories.",
        practicalBenefit:
          "Prevents avoidable tailpipe exhaust, brake/tire wear, and road dust resuspension completely.",
        safetyLimitation:
          "Not every workday or family duty can stay remote—focus purely on genuinely optional trips.",
        byBand: {
          good: "Keeps neighborhood lanes quieter and lowers everyday fuel expenses.",
          moderate: "Cutting discretionary drives eases evening congestion buildup.",
          high_pollution:
            "Top priority action today: skipping non-essential travel lowers both emissions and personal breathing risk.",
          stale_or_missing:
            "Prudent choice whenever outdoor air quality cannot be verified as clean.",
        },
      },
    },
    habitsTitle: "Sustainable Daily Habits",
    habitsSubtitle:
      "Practical, budget-friendly habits suited to Indian apartments and independent homes.",
    habits: {
      electricity_save: {
        title: "Reduce unnecessary electricity consumption",
        detail:
          "Switch off fans, lights, geysers, and standby stabilizers/chargers when rooms are empty.",
        practicalStep:
          "Set AC cooling comfortably around 24–26 °C with ceiling fans rather than overcooling empty rooms.",
      },
      efficient_appliances: {
        title: "Use energy-efficient appliances",
        detail:
          "When replacing worn appliances, prefer high star-rated BLDC fans, LED bulbs, and inverter models suited to room size.",
        practicalStep:
          "Keep refrigerator coils and AC dust filters clean so motors draw less power without strain.",
      },
      avoid_idling: {
        title: "Avoid unnecessary vehicle idling",
        detail:
          "Turn off car and scooter engines during red lights longer than 30 seconds, railway crossings, or school pickups.",
        practicalStep:
          "Never warm up an idle vehicle inside basement garages or beside ground-floor windows.",
      },
      reduce_waste: {
        title: "Reduce everyday household waste",
        detail:
          "Smaller kitchen and packaging waste loads reduce landfill methane, open-dump fires, and collection trips.",
        practicalStep:
          "Plan weekly fresh-produce quantities so food waste stays low and wet waste can be composted where feasible.",
      },
      reuse_repair: {
        title: "Reuse and repair household items",
        detail:
          "Repair footwear, small kitchen appliances, furniture, and fans locally instead of discarding them early.",
        practicalStep:
          "Reusing sturdy steel/glass containers cuts repeat manufacturing and packaging demand.",
      },
      durable_products: {
        title: "Choose durable, repairable items",
        detail:
          "Favor sturdy long-life household tools, cookware, and textiles over fragile disposable alternatives.",
        practicalStep:
          "Check spare-part availability (like purifier pre-filters or gasket rings) before buying.",
      },
      less_packaging: {
        title: "Reduce unnecessary packaging",
        detail:
          "Prefer refill packs, local loose staples in reusable containers, and larger shared family sizes over single-serve sachets.",
        practicalStep:
          "Keep folded cloth jholas near the front door and inside two-wheeler storage.",
      },
    },
    householdTitle: "Cleaner Household Choices",
    householdSubtitle:
      "Cutting direct local smoke, chemical fumes, and equipment inefficiencies safely—without unverified product claims.",
    household: {
      no_waste_burning: {
        title: "Avoid burning leaves, plastic, or household waste",
        detail:
          "Open burning of dry garden leaves, cartons, or plastics releases dense, acrid smoke straight into neighbors' windows.",
        caveat:
          "Hand waste to segregated municipal collection or compost dry garden leaves instead of setting small pile fires.",
      },
      zero_indoor_smoke: {
        title: "Keep homes free of tobacco, coils, and excess smoke",
        detail:
          "Ban indoor smoking, cut back closed-room agarbatti/dhoop smoke, and prefer net screens over smoke mosquito coils.",
        caveat:
          "Smoke hangs indoors long after odor fades—source elimination works better than masking sprays.",
      },
      cleaner_cooking: {
        title: "Choose lower-emission cooking practices",
        detail:
          "Cook primarily with clean LPG/induction/electric stoves paired with working kitchen exhaust rather than smoky solid fuels indoors.",
        caveat:
          "Cover boiling pots with lids and keep burner flames blue and clean-burning through regular servicing.",
      },
      responsible_cleaning: {
        title: "Use household cleaners safely & sparingly",
        detail:
          "Clean floors and counters with water, mild soap, and damp mops instead of heavily fragranced chemical clouds.",
        caveat:
          "Never mix bleach with acid or ammonia cleaners—that releases dangerous toxic fumes immediately.",
      },
      maintain_appliances_vehicles: {
        title: "Maintain home appliances and vehicles on schedule",
        detail:
          "Clean kitchen chimney baffles, service two-wheelers/cars on time, keep tires properly inflated, and keep valid PUC checks.",
        caveat:
          "Well-maintained engines and fans run cleaner, last longer, and consume less fuel or power.",
      },
      reduce_aerosols: {
        title: "Avoid unnecessary aerosol sprays",
        detail:
          "Skip room deodorizers, aerosol air fresheners, and heavy spray insecticides inside bedrooms; open clean exhaust or fix moisture sources instead.",
        caveat: "Scented room sprays add chemical VOCs without purifying dust or smoke.",
      },
    },
    consumptionTitle: "Responsible Consumption",
    consumptionSubtitle:
      "Neutral, non-commercial principles to reduce manufacturing pollution and urban waste streams.",
    consumption: {
      buy_needed_only: {
        title: "Buy only what you truly need",
        detail:
          "Pausing impulse purchases prevents unused plastics, textiles, and electronics from entering high-waste landfills.",
      },
      reuse_repair_items: {
        title: "Prioritize reuse & local repair",
        detail:
          "Support neighborhood tailors, cobblers, and appliance repair shops to extend product lifespans affordably.",
      },
      durable_goods: {
        title: "Pick durable over disposable",
        detail:
          "Choose stainless steel bottles, tiffins, cloth bags, and washable towels rather than disposable cups and wipes.",
      },
      cut_single_use: {
        title: "Cut single-use plastics & cutlery",
        detail:
          "Keep a compact steel bottle and spoon/bag ready for office lunches and takeaway runs.",
      },
      segregate_waste: {
        title: "Segregate wet, dry, and hazardous waste",
        detail:
          "Keep two clean bins (organic wet waste vs. clean dry recyclables) plus separate safe storage for e-waste, batteries, and expired medicines.",
      },
      responsible_recycling: {
        title: "Recycle and dispose responsibly",
        detail:
          "Pass clean paper, glass, metal, and authorized e-waste to registered kabadi/municipal recyclers—never burn scrap.",
      },
    },
    everydayTitle: "Everyday Action Plan",
    everydaySubtitle:
      "Five small, high-priority habits across the day. Optional checkmarks stay strictly in your browser.",
    everydayResetLabel: "Reset today's checklist",
    everydayProgressLabel: "completed today",
    everydayPrivacyNote:
      "Saved locally in this browser only — no login, no server tracking, and no GPS history.",
    everyday: {
      morning: {
        timeLabel: "Morning",
        actionTitle: "Check verified CPCB AQI before travel & home airing",
        detail:
          "Pair damp floor cleaning with quick verification on Today before setting outdoor plans.",
        byExposureMode: {
          general:
            "Check Today's nearby station before planning open-air walks or long outdoor errands.",
          low_risk:
            "Outdoor band is supportive — open cross-windows briefly if street smoke is low, and carry a cloth bag.",
          moderate_caution:
            "Keep road-facing windows shut against morning rush traffic and switch to enclosed transit.",
          high_protection:
            "Keep windows closed, keep workouts inside, and skip non-essential outdoor stops.",
          stale:
            "Refresh Today's station reading first rather than assuming morning air matches last night's update.",
        },
      },
      commuting: {
        timeLabel: "During commuting",
        actionTitle: "Avoid idling & combine stops sensibly",
        detail: "Switch off engines at red signals > 30s and batch market pickups in one loop.",
        byExposureMode: {
          general:
            "Choose metro/bus or shared rides where practical and keep an N95 mask handy for dusty junctions.",
          low_risk:
            "Walk or cycle on calm, footpath-safe lanes for short trips, or ride transit for longer links.",
          moderate_caution:
            "Favor closed buses/metro or carpools over long unmasked waits beside exhaust traffic.",
          high_protection:
            "Use enclosed transit with a well-fitted N95 mask for urgent commutes; avoid open cycling/walking.",
          stale:
            "Favor enclosed transit over open two-wheelers until a fresher local reading is checked.",
        },
      },
      work_school: {
        timeLabel: "At work or school",
        actionTitle: "Cut paper, single-use items & standby power",
        detail:
          "Use reusable steel bottles/lunchboxes and power down monitors or classroom fans when leaving.",
        byExposureMode: {
          general:
            "Keep reusable water/lunch gear in your bag and shut down idle workstation power strips.",
          low_risk:
            "Walk nearby lunch errands cleanly in calm lanes without disposable takeout packaging.",
          moderate_caution:
            "Take breaks in smoke-free spaces away from parking bays and idling delivery vans.",
          high_protection:
            "Keep outdoor recess/breaks indoors and avoid organizing smoky open outdoor drills.",
          stale:
            "Focus on energy savings and reusable bottles while checking fresh afternoon AQI updates.",
        },
      },
      home: {
        timeLabel: "At home",
        actionTitle: "Cook with exhaust & keep waste segregated",
        detail:
          "Run kitchen chimney/exhaust before frying, segregate wet/dry bins, and skip aerosols.",
        byExposureMode: {
          general:
            "Exhaust kitchen cooking smoke directly outdoors and keep wet/dry bins neatly separated.",
          low_risk:
            "Vent cooking steam outdoors and open non-roadside windows briefly to clear kitchen odors.",
          moderate_caution:
            "Shut interior doors from bedrooms while exhausting kitchen tadka outdoors.",
          high_protection:
            "Keep house smoke zero (no coils/incense), exhaust cooking strictly, and run maintained HEPA filtration if used.",
          stale:
            "Exhaust cooking smoke cleanly without propping traffic-facing balcony doors open all afternoon.",
        },
      },
      evening: {
        timeLabel: "Evening",
        actionTitle: "Unplug idle loads & ensure zero open burning",
        detail:
          "Never burn dry leaves or trash outdoors, keep cloth bags ready by the door, and unplug idle chargers.",
        byExposureMode: {
          general:
            "Prevent evening leaf/waste burning in your lane and pack reusable bags for tomorrow.",
          low_risk:
            "Calm evening park walks away from road rush help save vehicle trips while keeping exposure modest.",
          moderate_caution:
            "Keep evening family play indoors near traffic corridors and shut windows facing congested streets.",
          high_protection:
            "Stay indoors with bedrooms smoke-free, windows shut, and all non-essential travel postponed.",
          stale:
            "Keep bedroom windows closed overnight if fresh local readings remain unavailable.",
        },
      },
    },
    focus: {
      title: "Lower Emissions, Safely",
      heroEyebrow: "Today's Clean Choice",
      exposureVsEmissionPill: "Lower emissions vs. lower personal exposure",
      headlineByBand: {
        good: "Air is clear today—short walks, cycling away from main roads, or transit cut city emissions safely.",
        moderate:
          "Choose shared or combined trips today; avoid long roadside waiting or heavy exertion near traffic.",
        high_pollution:
          "Outdoor air is polluted—skip outdoor walking or cycling and cut emissions by skipping non-essential rides.",
        stale_or_missing:
          "Local outdoor air isn't verified right now—pick everyday low-emission habits that keep you out of roadside smoke.",
      },
      exposureNoteLabel: "Exposure safety",
      primaryHeading: "Primary Choice for Today",
      primaryBadge: "Top Pick",
      alternativesHeading: "Practical Alternatives",
      alternativeBadge: "Alternative",
      outdoorCautionBanner:
        "Outdoor walking/cycling recommendations are paused right now to protect your lungs—lowering city emissions does not protect you from high roadside smoke.",
      selectLocationCta: "Check or change location on Today",
      items: {
        walk_or_cycle_calm: {
          title: "Walk or Cycle Short Calm-Street Trips",
          byBand: {
            good: "Replace a short vehicle ride with a walk or cycle along quiet interior lanes.",
            moderate: "Only brief walks on calm lanes—skip long cycling next to heavy traffic.",
            high_pollution:
              "Pause outdoor walking/cycling today; choose enclosed or postponed trips.",
            stale_or_missing: "Wait for a fresh outdoor reading before long open walks or cycling.",
          },
          exposureTip: "Stick to shaded inner lanes away from diesel buses and construction dust.",
        },
        public_transit: {
          title: "Take Metro or Bus Instead of Solo Rides",
          byBand: {
            good: "One transit ride moves dozens of commuters with far lower per-person exhaust.",
            moderate: "Use metro or closed AC buses rather than solo two-wheelers in open traffic.",
            high_pollution:
              "If travel is unavoidable, use metro/enclosed transit with a well-fitted N95 mask.",
            stale_or_missing:
              "Enclosed metro or transit reduces per-trip fuel use when you do have to travel.",
          },
          exposureTip: "Wait away from idling exhaust pipes and wear an N95 in dusty stations.",
        },
        carpool_shared: {
          title: "Share One Ride With Family or Co-Workers",
          byBand: {
            good: "Split one car or cab instead of running separate solo vehicles.",
            moderate:
              "Carpooling keeps windows rolled up against traffic fumes while cutting vehicle trips.",
            high_pollution:
              "For essential travel, share one closed-window vehicle instead of open rides.",
            stale_or_missing: "Coordinate shared rides to avoid separate solo commutes.",
          },
          exposureTip: "Use cabin recirculation while stuck in slow-moving bottlenecks.",
        },
        combine_errands: {
          title: "Bundle Errands Into One Loop",
          byBand: {
            good: "Group groceries, pharmacy, and pick-ups into a single planned outing.",
            moderate: "Combine nearby stops into one shorter trip instead of multiple cold-starts.",
            high_pollution:
              "Group must-do errands once or use consolidated delivery to limit trips outside.",
            stale_or_missing:
              "Merge repeated short runs into one deliberate trip whenever possible.",
          },
          exposureTip: "Fewer cold engine starts mean less exhaust outside your door.",
        },
        avoid_unnecessary_trips: {
          title: "Skip Non-Essential Road Trips Today",
          byBand: {
            good: "Handle quick follow-ups by call or message before starting a vehicle.",
            moderate: "Move optional cross-town errands online or to a clearer day.",
            high_pollution:
              "The cleanest and safest trip in poor air is the vehicle journey you postpone.",
            stale_or_missing: "Hold off optional errands until local readings refresh.",
          },
          exposureTip:
            "Zero time spent near traffic means both zero tailpipe smoke and zero road exposure.",
        },
        no_burning_idling: {
          title: "Stop Engine Idling & Trash Burning",
          byBand: {
            good: "Switch off engines at long signals and never burn dry leaves or household waste.",
            moderate: "Keep lane waste smoke-free and turn off idling engines while waiting.",
            high_pollution:
              "Prevent leaf/waste fires nearby and switch off idling engines right away.",
            stale_or_missing:
              "Zero open burning and zero idling protect your immediate lane every day.",
          },
          exposureTip: "Local burning creates intense smoke right outside neighbouring homes.",
        },
      },
      whyChoiceTitle: "Why this choice? (Emissions vs. exposure)",
      whyChoiceSummaryByBand: {
        good: "Verified Good/Satisfactory air makes low-impact short outdoor travel practical alongside transit or trip bundling.",
        moderate:
          "Moderate outdoor air favours enclosed shared travel and fewer trips over open roadside exertion.",
        high_pollution:
          "High outdoor pollution makes skipping open walking/cycling essential—cutting unnecessary trips protects both air and lungs.",
        stale_or_missing:
          "Because fresh outdoor readings aren't available, actions that cut emissions without extra outdoor time come first.",
      },
      distinctionSummary:
        "Lower emissions vs. lower personal exposure: taking public transport or carpooling lowers city-wide pollution, but standing beside busy traffic still exposes you to fresh exhaust. Pair cleaner travel choices with respiratory care when outdoor air worsens.",
      dailyHabitsHeading: "Quick Everyday Habits",
      dailyHabits: [
        "Switch off lights, fans, and chargers when rooms are empty.",
        "Keep dry leaves and trash out of open fires—compost or bag for collection.",
        "Carry reusable bags and bottles to cut single-use packaging waste.",
      ],
    },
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
        question: "Why is no AQI number shown sometimes?",
        answer:
          "Rather than inventing or guessing scores, VayuSetu withholds an overall CPCB AQI number whenever fewer than 3 synchronized pollutants (including PM2.5 or PM10) are reported, readings are missing/unmonitored within 25 km, or observations come only as raw concentrations without official AQI validation.",
      },
      {
        id: "faq-privacy",
        question: "Does VayuSetu store my location or health information?",
        answer:
          "No. There is no login, no medical profile, and exact GPS coordinates are not stored by default. Only non-sensitive preferences (language, theme) and optional today-only daily checklist ticks stay in your browser's localStorage.",
      },
      {
        id: "faq-gemini",
        question: "How are recommendations generated (deterministic rules vs. AI)?",
        answer:
          "All Today Planner, Indoor Air Coach, and Better Choices guidance is generated deterministically in code from verified CPCB AQI categories, pollutant sub-indices, and freshness status—with zero AI guessing or hourly forecasts. Any optional future AI explainer would only summarize verified server-side facts.",
      },
    ],
    medicalDisclaimerTitle: "Health & medical limitation",
    medicalDisclaimer:
      "VayuSetu provides general public-health information based on CPCB and NCDC guidance. It does not diagnose, treat, or predict medical conditions. Anyone experiencing breathing difficulty, chest pain, or worsening symptoms should consult a qualified clinician and follow official local health advisories.",
  },
  aboutModal: {
    title: "About VayuSetu Data & Privacy",
    intro:
      "VayuSetu is built around verifiable environmental transparency rather than opaque scores.",
    points: [
      "Primary live data: Government of India Open Government Data (data.gov.in) CPCB real-time station resource (0–500 pollutant sub-indices).",
      "Secondary fallback support: Optional OpenAQ API v3 adapter when configured server-side, kept cleanly separate with raw concentration units.",
      "Privacy by default: No login required, no medical records collected, outbound GPS rounded (~110 m), and zero persistent storage of GPS coordinates.",
      "No fabricated fallback data: When stations are beyond 25 km, stale (> 6h), or unreachable, VayuSetu states that limitation clearly.",
    ],
    healthHeading: "Backend service status",
    healthLoading: "Checking API health endpoint...",
    healthReady: "Connected to VayuSetu API",
    healthError: "Backend health check unavailable right now.",
  },
  footer: {
    promise: "VayuSetu (वायुसेतु) — Bilingual, privacy-first, zero fabricated AQI data",
    phaseLabel: "10-Second UX Refinement",
    serviceLabel: "API Health",
    serviceChecking: "Checking...",
    serviceOk: "Online",
    serviceDown: "Unavailable",
  },
};
