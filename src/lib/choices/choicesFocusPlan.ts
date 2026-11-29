import type { AirQualitySnapshot } from "../../types/air";
import type { CommuteContextBand, EverydayStepId } from "../../types/choices";
import type { OutdoorContextState } from "../../types/indoor";
import type { PlannerTone } from "../../types/planner";
import type { UserAirProfile } from "../../types/preferences";
import { buildBetterChoicesPlan } from "./choicesEngine";

export type ConciseChoiceId =
  | "walk_or_cycle_calm"
  | "public_transit"
  | "carpool_shared"
  | "combine_errands"
  | "avoid_unnecessary_trips"
  | "no_burning_idling";

export interface FocusedChoiceCard {
  id: ConciseChoiceId;
  band: CommuteContextBand;
  isPrimary: boolean;
  tone: PlannerTone;
}

export interface ChoicesFocusPlan {
  contextState: OutdoorContextState;
  contextTone: PlannerTone;
  contextBand: CommuteContextBand;
  hasParticulateDominance: boolean;
  isStaleOrMissing: boolean;
  openExerciseAdvisable: boolean;
  primaryChoice: FocusedChoiceCard;
  alternatives: FocusedChoiceCard[];
  quickDailyChecklistIds: EverydayStepId[];
  outdoorSummary: ReturnType<typeof buildBetterChoicesPlan>["outdoorSummary"];
}

/**
 * Selects 1 primary lower-emission choice + up to 2 alternatives grounded cleanly
 * in outdoor AQI exposure safety and user onboarding priorities.
 * Never recommends open walking/cycling during Poor-Severe or unverified high risk,
 * and never invents emission percentages.
 */
export function buildChoicesFocusPlan(
  snapshot: AirQualitySnapshot | null,
  profile: UserAirProfile
): ChoicesFocusPlan {
  const fullPlan = buildBetterChoicesPlan(snapshot);
  const band = fullPlan.contextBand;
  const interests = new Set(profile.interests);
  const openExerciseAdvisable = band === "good";

  let pickedIds: [ConciseChoiceId, ConciseChoiceId, ConciseChoiceId];

  if (band === "high_pollution") {
    // High outdoor pollution: never suggest walking/cycling; put exposure-safe reduction first.
    pickedIds = interests.has("daily_commute")
      ? ["public_transit", "avoid_unnecessary_trips", "no_burning_idling"]
      : ["avoid_unnecessary_trips", "combine_errands", "no_burning_idling"];
  } else if (band === "stale_or_missing") {
    // Unverified/stale air: suggest habits safe regardless of hourly outdoor air.
    pickedIds = ["combine_errands", "no_burning_idling", "public_transit"];
  } else if (band === "moderate") {
    pickedIds =
      interests.has("daily_commute") || profile.household === "everyone"
        ? ["public_transit", "combine_errands", "carpool_shared"]
        : ["combine_errands", "public_transit", "no_burning_idling"];
  } else {
    // Verified Good/Satisfactory outdoor air
    pickedIds =
      interests.has("daily_commute") || interests.has("outdoor_exercise")
        ? ["walk_or_cycle_calm", "public_transit", "combine_errands"]
        : ["combine_errands", "walk_or_cycle_calm", "no_burning_idling"];
  }

  const cardTone: PlannerTone =
    band === "high_pollution"
      ? "danger"
      : band === "moderate"
        ? "caution"
        : band === "stale_or_missing"
          ? "neutral"
          : "ok";

  const [primaryId, alt1Id, alt2Id] = pickedIds;

  return {
    contextState: fullPlan.contextState,
    contextTone: fullPlan.contextTone,
    contextBand: band,
    hasParticulateDominance: fullPlan.hasParticulateDominance,
    isStaleOrMissing: fullPlan.isStaleOrMissing,
    openExerciseAdvisable,
    primaryChoice: {
      id: primaryId,
      band,
      isPrimary: true,
      tone: cardTone,
    },
    alternatives: [
      { id: alt1Id, band, isPrimary: false, tone: cardTone },
      { id: alt2Id, band, isPrimary: false, tone: cardTone },
    ],
    quickDailyChecklistIds: ["morning", "commuting", "home"],
    outdoorSummary: fullPlan.outdoorSummary,
  };
}
