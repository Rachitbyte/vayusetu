import type { AirQualitySnapshot, IndianAqiCategory } from "../../types/air";
import type {
  BetterChoicesPlan,
  CommuteChoiceRecommendation,
  CommuteContextBand,
  CommuteExposureStatus,
  CommuteOptionId,
  EverydayActionItem,
  EverydayStepId,
  HouseholdChoiceId,
  PersonalizedFocusKey,
  ResponsibleConsumptionId,
  SustainableHabitId,
} from "../../types/choices";
import type { OutdoorContextState } from "../../types/indoor";
import type { PlannerTone } from "../../types/planner";
import { buildDailyPlannerPlan } from "../planner/recommendationEngine";

const COMMUTE_OPTIONS: CommuteOptionId[] = [
  "walk_short",
  "cycle_practical",
  "public_transport",
  "carpooling",
  "combine_errands",
  "avoid_unnecessary_trips",
];

const SUSTAINABLE_HABITS: SustainableHabitId[] = [
  "electricity_save",
  "efficient_appliances",
  "avoid_idling",
  "reduce_waste",
  "reuse_repair",
  "durable_products",
  "less_packaging",
];

const HOUSEHOLD_CHOICES: HouseholdChoiceId[] = [
  "no_waste_burning",
  "zero_indoor_smoke",
  "cleaner_cooking",
  "responsible_cleaning",
  "maintain_appliances_vehicles",
  "reduce_aerosols",
];

const RESPONSIBLE_CONSUMPTION: ResponsibleConsumptionId[] = [
  "buy_needed_only",
  "reuse_repair_items",
  "durable_goods",
  "cut_single_use",
  "segregate_waste",
  "responsible_recycling",
];

const EVERYDAY_STEPS: EverydayStepId[] = ["morning", "commuting", "work_school", "home", "evening"];

function statusToTone(status: CommuteExposureStatus): PlannerTone {
  switch (status) {
    case "supportive":
      return "ok";
    case "caution":
      return "caution";
    case "avoid":
      return "danger";
    case "unverified":
      return "neutral";
  }
}

function isPoorOrWorse(category?: IndianAqiCategory): boolean {
  return category === "Poor" || category === "Very Poor" || category === "Severe";
}

function resolveCommuteStatus(
  id: CommuteOptionId,
  band: CommuteContextBand,
  lastCategory?: IndianAqiCategory
): CommuteExposureStatus {
  const isOpenActive = id === "walk_short" || id === "cycle_practical";

  if (band === "stale_or_missing") {
    if (isOpenActive && isPoorOrWorse(lastCategory)) {
      return "avoid";
    }
    return isOpenActive ? "unverified" : "caution";
  }

  if (band === "good") {
    return "supportive";
  }

  if (band === "moderate") {
    return isOpenActive ? "caution" : "supportive";
  }

  // high_pollution (Poor / Very Poor / Severe or sub-index > 200):
  // Never recommend open walking/cycling during poor outdoor AQI.
  if (isOpenActive) {
    return "avoid";
  }
  return id === "avoid_unnecessary_trips" || id === "combine_errands" ? "supportive" : "caution";
}

/**
 * Deterministically derives cleaner commuting, sustainable daily habits,
 * cleaner household choices, responsible consumption, and personalized context
 * from live AQI + Smart Air Day Planner state.
 * Strictly separates emission-reduction benefits from personal exposure safety.
 */
export function buildBetterChoicesPlan(snapshot: AirQualitySnapshot | null): BetterChoicesPlan {
  const plannerPlan = buildDailyPlannerPlan(snapshot);

  if (!snapshot) {
    return {
      contextState: "no_station",
      contextTone: "neutral",
      contextBand: "stale_or_missing",
      personalizedFocus: "no_station",
      plannerPriorityKey: plannerPlan.priorityKey,
      plannerPriorityTone: plannerPlan.priorityTone,
      hasParticulateDominance: false,
      isStaleOrMissing: true,
      outdoorSummary: null,
      commutingChoices: COMMUTE_OPTIONS.map((id) => {
        const exposureStatus = resolveCommuteStatus(id, "stale_or_missing");
        return {
          id,
          exposureStatus,
          tone: statusToTone(exposureStatus),
          contextBand: "stale_or_missing",
        };
      }),
      sustainableHabits: SUSTAINABLE_HABITS,
      householdChoices: HOUSEHOLD_CHOICES,
      responsibleConsumption: RESPONSIBLE_CONSUMPTION,
      everydayPlan: EVERYDAY_STEPS.map((id) => ({ id, exposureMode: "general" })),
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

  let contextState: OutdoorContextState = "fresh_outdoor";
  let contextTone: PlannerTone = "ok";
  let contextBand: CommuteContextBand = "good";
  let personalizedFocus: PersonalizedFocusKey = "clean_air_habits";
  let everydayMode: EverydayActionItem["exposureMode"] = "low_risk";

  if (!hasValidAqi) {
    contextState = hasHighSubIndex ? "unavailable_aqi_high_subindex" : "unavailable_aqi";
    contextTone = "caution";
    contextBand = hasHighSubIndex ? "high_pollution" : "stale_or_missing";
    personalizedFocus = hasHighSubIndex ? "unavailable_aqi_high_subindex" : "unavailable_aqi";
    everydayMode = hasHighSubIndex ? "high_protection" : "general";
  } else if (isStale) {
    contextState = "stale_outdoor";
    contextTone = "danger";
    contextBand = "stale_or_missing";
    personalizedFocus = "stale_data";
    everydayMode = "stale";
  } else {
    contextState = isDelayed ? "delayed_outdoor" : "fresh_outdoor";

    if (
      snapshot.officialAqiCategory === "Good" ||
      snapshot.officialAqiCategory === "Satisfactory"
    ) {
      contextTone = snapshot.officialAqiCategory === "Good" ? "ok" : "caution";
      contextBand = "good";
      personalizedFocus = "clean_air_habits";
      everydayMode = "low_risk";
    } else if (snapshot.officialAqiCategory === "Moderate") {
      contextTone = "caution";
      contextBand = "moderate";
      personalizedFocus = "moderate_balance";
      everydayMode = "moderate_caution";
    } else {
      contextTone = "danger";
      contextBand = "high_pollution";
      personalizedFocus = "high_aqi_protection";
      everydayMode = "high_protection";
    }
  }

  const commutingChoices: CommuteChoiceRecommendation[] = COMMUTE_OPTIONS.map((id) => {
    const exposureStatus = resolveCommuteStatus(id, contextBand, snapshot.officialAqiCategory);
    return {
      id,
      exposureStatus,
      tone: statusToTone(exposureStatus),
      contextBand,
    };
  });

  return {
    contextState,
    contextTone,
    contextBand,
    personalizedFocus,
    plannerPriorityKey: plannerPlan.priorityKey,
    plannerPriorityTone: plannerPlan.priorityTone,
    hasParticulateDominance,
    isStaleOrMissing: !hasValidAqi || isStale,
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
    commutingChoices,
    sustainableHabits: SUSTAINABLE_HABITS,
    householdChoices: HOUSEHOLD_CHOICES,
    responsibleConsumption: RESPONSIBLE_CONSUMPTION,
    everydayPlan: EVERYDAY_STEPS.map((id) => ({ id, exposureMode: everydayMode })),
  };
}
