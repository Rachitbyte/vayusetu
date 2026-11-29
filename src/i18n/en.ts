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
    phaseLabel: "Phase 7: Indoor Air Coach",
    serviceLabel: "API Health",
    serviceChecking: "Checking...",
    serviceOk: "Online",
    serviceDown: "Unavailable",
  },
};
