import type { StatusTone } from "../../components/common/StatusBadge";
import type { AirQualitySnapshot, IndianAqiCategory, PollutantCode } from "../../types/air";
import type { CoreCpcbPollutantCode } from "../format/airFormat";
import type { FocusInterestId, HouseholdGroupId, UserAirProfile } from "../../types/preferences";
import { buildDailyPlannerPlan } from "./recommendationEngine";

export type PersonalizedActionId =
  | "home_ac"
  | "home_purifier"
  | "home_ventilation"
  | "outdoor_exercise"
  | "children_care"
  | "commute_travel"
  | "local_pollutant_focus";

export type ConciseActionBand =
  "good_satisfactory" | "moderate" | "poor_severe" | "stale_or_missing";

export type ActionStatusBadgeKey = "favorable" | "caution" | "protect" | "verify";

export type TodayMeaningKey =
  | "no_station"
  | "unavailable_aqi"
  | "unavailable_high_subindex"
  | "stale"
  | "delayed_good"
  | "delayed_moderate"
  | "delayed_poor"
  | "good"
  | "satisfactory"
  | "moderate"
  | "poor"
  | "very_poor"
  | "severe";

export interface TopActionCard {
  id: PersonalizedActionId;
  band: ConciseActionBand;
  statusKey: ActionStatusBadgeKey;
  tone: StatusTone;
  matchedReasonKey:
    | "interest_home_ac"
    | "interest_home_purifier"
    | "interest_home"
    | "interest_exercise"
    | "interest_family"
    | "interest_commute"
    | "interest_awareness"
    | "safety_priority"
    | "default_balanced";
}

export interface ConciseDashboardPlan {
  hasReliableLiveAqi: boolean;
  meaningKey: TodayMeaningKey;
  meaningTone: StatusTone;
  mainPollutant?: CoreCpcbPollutantCode;
  actions: TopActionCard[];
  profileSignalsUsed: FocusInterestId[];
}

const CORE_POLLUTANTS = new Set<string>(["pm25", "pm10", "no2", "so2", "co", "o3", "nh3"]);

function toCorePollutant(code?: PollutantCode): CoreCpcbPollutantCode | undefined {
  if (!code || !CORE_POLLUTANTS.has(code)) return undefined;
  return code as CoreCpcbPollutantCode;
}

function getActionBand(snapshot: AirQualitySnapshot | null): ConciseActionBand {
  if (!snapshot || snapshot.officialAqi === undefined || !snapshot.officialAqiCategory) {
    const subIndices = snapshot?.pollutants.filter((p) => p.valueKind === "cpcb_sub_index") ?? [];
    if (subIndices.some((p) => p.value > 200)) {
      return "poor_severe";
    }
    return "stale_or_missing";
  }

  if (snapshot.freshness === "stale" || snapshot.freshness === "unknown") {
    return isPoorOrWorse(snapshot.officialAqiCategory) ? "poor_severe" : "stale_or_missing";
  }

  if (snapshot.officialAqiCategory === "Good" || snapshot.officialAqiCategory === "Satisfactory") {
    return "good_satisfactory";
  }

  if (snapshot.officialAqiCategory === "Moderate") {
    return "moderate";
  }

  return "poor_severe";
}

function isPoorOrWorse(category?: IndianAqiCategory): boolean {
  return category === "Poor" || category === "Very Poor" || category === "Severe";
}

function resolveMeaning(snapshot: AirQualitySnapshot | null): {
  key: TodayMeaningKey;
  tone: StatusTone;
} {
  if (!snapshot) {
    return { key: "no_station", tone: "neutral" };
  }

  const subIndices = snapshot.pollutants.filter((p) => p.valueKind === "cpcb_sub_index");
  const hasHighSub = subIndices.some((p) => p.value > 200);

  if (snapshot.officialAqi === undefined || !snapshot.officialAqiCategory) {
    return hasHighSub
      ? { key: "unavailable_high_subindex", tone: "caution" }
      : { key: "unavailable_aqi", tone: "neutral" };
  }

  if (snapshot.freshness === "stale" || snapshot.freshness === "unknown") {
    return { key: "stale", tone: "danger" };
  }

  const cat = snapshot.officialAqiCategory;
  if (snapshot.freshness === "delayed") {
    if (cat === "Good" || cat === "Satisfactory") return { key: "delayed_good", tone: "caution" };
    if (cat === "Moderate") return { key: "delayed_moderate", tone: "caution" };
    return { key: "delayed_poor", tone: "danger" };
  }

  switch (cat) {
    case "Good":
      return { key: "good", tone: "ok" };
    case "Satisfactory":
      return { key: "satisfactory", tone: "ok" };
    case "Moderate":
      return { key: "moderate", tone: "caution" };
    case "Poor":
      return { key: "poor", tone: "danger" };
    case "Very Poor":
      return { key: "very_poor", tone: "danger" };
    case "Severe":
      return { key: "severe", tone: "danger" };
  }
}

function resolveActionBadge(
  band: ConciseActionBand,
  isStaleOrMissing: boolean
): { statusKey: ActionStatusBadgeKey; tone: StatusTone } {
  if (isStaleOrMissing && band !== "poor_severe") {
    return { statusKey: "verify", tone: "neutral" };
  }

  if (band === "poor_severe") {
    return { statusKey: "protect", tone: "danger" };
  }

  if (band === "moderate") {
    return { statusKey: "caution", tone: "caution" };
  }

  return { statusKey: "favorable", tone: "ok" };
}

function hasHouseholdCareGroup(group: HouseholdGroupId): boolean {
  return group === "children" || group === "older_adults" || group === "family_and_me";
}

/**
 * Selects 2-3 highest-relevance actions from verified CPCB conditions and user onboarding choices.
 * Personalization only changes relevance and ordering—never underlying AQI thresholds or safety rules.
 */
export function buildConciseDashboardPlan(
  snapshot: AirQualitySnapshot | null,
  profile: UserAirProfile
): ConciseDashboardPlan {
  const plannerPlan = buildDailyPlannerPlan(snapshot);
  const meaning = resolveMeaning(snapshot);
  const band = getActionBand(snapshot);
  const mainPollutant = toCorePollutant(snapshot?.dominantPollutant);

  const isStaleOrMissing =
    !snapshot ||
    snapshot.officialAqi === undefined ||
    !snapshot.officialAqiCategory ||
    snapshot.freshness === "stale" ||
    snapshot.freshness === "unknown";

  const hasReliableLiveAqi = !isStaleOrMissing;

  const interests = new Set(profile.interests);
  const equipment = new Set(profile.homeEquipment);

  const hasIndoorFocus =
    interests.has("indoor_home") ||
    equipment.has("ac") ||
    equipment.has("purifier") ||
    equipment.has("kitchen_exhaust");
  const hasExerciseFocus = interests.has("outdoor_exercise") || interests.has("outdoor_work");
  const hasCommuteFocus = interests.has("daily_commute");
  const hasFamilyFocus =
    interests.has("family_children") || hasHouseholdCareGroup(profile.household);
  const hasAwarenessFocus = interests.has("local_awareness");

  const candidates: Array<{
    score: number;
    id: PersonalizedActionId;
    reasonKey: TopActionCard["matchedReasonKey"];
  }> = [];

  // 1. Air purifier action (prioritized if purifier present at home)
  if (equipment.has("purifier")) {
    candidates.push({
      id: "home_purifier",
      score: 95 + (band === "poor_severe" ? 25 : 0) + (interests.has("indoor_home") ? 10 : 0),
      reasonKey: "interest_home_purifier",
    });
  }

  // 2. AC + conditional ventilation action (prioritized when user has AC & indoor interest or high AQI)
  if (equipment.has("ac")) {
    candidates.push({
      id: "home_ac",
      score: 88 + (interests.has("indoor_home") ? 12 : 0) + (band === "poor_severe" ? 15 : 0),
      reasonKey: "interest_home_ac",
    });
  }

  // 3. General home ventilation / cooking exhaust action
  if (
    !equipment.has("purifier") &&
    (hasIndoorFocus || band === "poor_severe" || profile.interests.length === 0)
  ) {
    candidates.push({
      id: "home_ventilation",
      score: (hasIndoorFocus ? 90 : 65) + (band === "poor_severe" ? 18 : 0),
      reasonKey: hasIndoorFocus
        ? "interest_home"
        : band === "poor_severe"
          ? "safety_priority"
          : "default_balanced",
    });
  }

  // 4. Outdoor exercise / outdoor work action
  candidates.push({
    id: "outdoor_exercise",
    score:
      (hasExerciseFocus ? 92 : 60) +
      (plannerPlan.availability === "ready" && band === "good_satisfactory" ? 10 : 0) +
      (band === "poor_severe" ? 12 : 0),
    reasonKey: hasExerciseFocus ? "interest_exercise" : "default_balanced",
  });

  // 5. Family / children / older adults action
  if (hasFamilyFocus || band === "poor_severe") {
    candidates.push({
      id: "children_care",
      score:
        (interests.has("family_children")
          ? 93
          : hasHouseholdCareGroup(profile.household)
            ? 80
            : 62) + (band === "poor_severe" ? 16 : 0),
      reasonKey: hasFamilyFocus ? "interest_family" : "safety_priority",
    });
  }

  // 6. Commute travel action
  candidates.push({
    id: "commute_travel",
    score: (hasCommuteFocus ? 91 : 58) + (band === "moderate" ? 8 : 0),
    reasonKey: hasCommuteFocus ? "interest_commute" : "default_balanced",
  });

  // 7. Dominant pollutant insight (when user checked local awareness and a valid pollutant is dominant)
  if (mainPollutant && (hasAwarenessFocus || profile.interests.length === 0)) {
    candidates.push({
      id: "local_pollutant_focus",
      score: hasAwarenessFocus ? 89 : 50,
      reasonKey: hasAwarenessFocus ? "interest_awareness" : "default_balanced",
    });
  }

  candidates.sort((a, b) => b.score - a.score);

  // Pick top 3 distinct recommendations (at least 2, at most 3).
  const picked = candidates.slice(0, 3);

  const actions: TopActionCard[] = picked.map((item) => {
    const badge = resolveActionBadge(band, isStaleOrMissing);
    return {
      id: item.id,
      band,
      statusKey: badge.statusKey,
      tone: badge.tone,
      matchedReasonKey: item.reasonKey,
    };
  });

  return {
    hasReliableLiveAqi,
    meaningKey: meaning.key,
    meaningTone: meaning.tone,
    mainPollutant,
    actions,
    profileSignalsUsed: profile.interests,
  };
}
