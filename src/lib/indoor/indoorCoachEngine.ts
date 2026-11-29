import type { AirQualitySnapshot, IndianAqiCategory } from "../../types/air";
import type {
  IndoorCoachPlan,
  IndoorPurifierTopicId,
  IndoorRoomId,
  IndoorRoutinePeriodId,
  IndoorSourceId,
  IndoorVentilationMode,
  OutdoorContextState,
  VentilationRuleId,
} from "../../types/indoor";
import type { PlannerTone } from "../../types/planner";

const VENTILATION_RULES: VentilationRuleId[] = [
  "when_to_open",
  "when_to_close",
  "cross_ventilation",
  "cooking_ventilation",
  "poor_aqi_infiltration",
];

const INDOOR_SOURCES: IndoorSourceId[] = [
  "cooking_smoke",
  "tobacco_smoke",
  "incense_candles",
  "cleaning_products",
  "dust_construction",
  "poor_ventilation",
];

const PURIFIER_TOPICS: IndoorPurifierTopicId[] = [
  "hepa_basics",
  "cadr_room_size",
  "filter_maintenance",
  "ozone_avoidance",
  "houseplant_reality",
];

const ROOM_IDS: IndoorRoomId[] = [
  "living_room",
  "bedroom",
  "kitchen",
  "children_room",
  "work_study",
];

const ROUTINE_PERIODS: IndoorRoutinePeriodId[] = [
  "morning",
  "cooking_hours",
  "afternoon",
  "evening",
  "night",
];

function isPoorOrWorse(category?: IndianAqiCategory): boolean {
  return category === "Poor" || category === "Very Poor" || category === "Severe";
}

function getVentilationTone(mode: IndoorVentilationMode): PlannerTone {
  switch (mode) {
    case "open_cross_ventilate":
      return "ok";
    case "cautious_selective":
      return "caution";
    case "keep_closed_vent_cooking":
      return "danger";
    case "uncertain_stale_or_missing":
      return "neutral";
  }
}

/**
 * Deterministically derives Indoor Air Coach context from an optional outdoor
 * monitoring snapshot. Never infers or fabricates an indoor AQI measurement
 * and explicitly surfaces missing or stale outdoor data states.
 */
export function buildIndoorCoachPlan(snapshot: AirQualitySnapshot | null): IndoorCoachPlan {
  if (!snapshot) {
    return {
      indoorAqiMeasured: false,
      outdoorContextState: "no_station",
      contextTone: "neutral",
      ventilationMode: "uncertain_stale_or_missing",
      ventilationTone: getVentilationTone("uncertain_stale_or_missing"),
      hasParticulateDominance: false,
      isOutdoorStaleOrMissing: true,
      outdoorSummary: null,
      ventilationRules: VENTILATION_RULES,
      sources: INDOOR_SOURCES,
      purifierTopics: PURIFIER_TOPICS,
      rooms: ROOM_IDS,
      routinePeriods: ROUTINE_PERIODS,
    };
  }

  const subIndices = snapshot.pollutants.filter((p) => p.valueKind === "cpcb_sub_index");
  const hasHighSubIndex = subIndices.some((p) => p.value > 200);
  const hasValidAqi =
    snapshot.officialAqi !== undefined && snapshot.officialAqiCategory !== undefined;
  const isStale = snapshot.freshness === "stale" || snapshot.freshness === "unknown";
  const isDelayed = snapshot.freshness === "delayed";
  const hasParticulateDominance =
    snapshot.dominantPollutant === "pm25" || snapshot.dominantPollutant === "pm10";

  let outdoorContextState: OutdoorContextState = "fresh_outdoor";
  let contextTone: PlannerTone = "ok";
  let ventilationMode: IndoorVentilationMode = "uncertain_stale_or_missing";

  if (!hasValidAqi) {
    outdoorContextState = hasHighSubIndex ? "unavailable_aqi_high_subindex" : "unavailable_aqi";
    contextTone = "caution";
    ventilationMode = hasHighSubIndex ? "keep_closed_vent_cooking" : "uncertain_stale_or_missing";
  } else if (isStale) {
    outdoorContextState = "stale_outdoor";
    contextTone = "danger";
    ventilationMode = isPoorOrWorse(snapshot.officialAqiCategory)
      ? "keep_closed_vent_cooking"
      : "uncertain_stale_or_missing";
  } else {
    outdoorContextState = isDelayed ? "delayed_outdoor" : "fresh_outdoor";

    if (
      snapshot.officialAqiCategory === "Good" ||
      snapshot.officialAqiCategory === "Satisfactory"
    ) {
      contextTone = snapshot.officialAqiCategory === "Good" ? "ok" : "caution";
      ventilationMode = "open_cross_ventilate";
    } else if (snapshot.officialAqiCategory === "Moderate") {
      contextTone = "caution";
      ventilationMode = "cautious_selective";
    } else {
      contextTone = "danger";
      ventilationMode = "keep_closed_vent_cooking";
    }
  }

  return {
    indoorAqiMeasured: false,
    outdoorContextState,
    contextTone,
    ventilationMode,
    ventilationTone: getVentilationTone(ventilationMode),
    hasParticulateDominance,
    isOutdoorStaleOrMissing: !hasValidAqi || isStale,
    outdoorSummary: {
      stationName: snapshot.station.name,
      city: snapshot.station.city,
      state: snapshot.station.state,
      distanceKm: snapshot.station.distanceKm,
      officialAqi: snapshot.officialAqi,
      officialAqiCategory: snapshot.officialAqiCategory,
      dominantPollutant: snapshot.dominantPollutant,
      freshness: snapshot.freshness,
      confidence: snapshot.confidence,
      observedAt: snapshot.observedAt,
    },
    ventilationRules: VENTILATION_RULES,
    sources: INDOOR_SOURCES,
    purifierTopics: PURIFIER_TOPICS,
    rooms: ROOM_IDS,
    routinePeriods: ROUTINE_PERIODS,
  };
}
