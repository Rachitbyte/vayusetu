import type { StatusTone } from "../../components/common/StatusBadge";
import type { AirQualitySnapshot, IndianAqiCategory, PollutantCode } from "../../types/air";
import type {
  DailyPlannerPlan,
  IndoorActionId,
  IndoorRecommendation,
  IndoorWindowPolicy,
  PlannerActivityId,
  PlannerActivityRecommendation,
  PlannerActivityStatus,
  PlannerActivityVariantKey,
  PlannerDominantModifier,
  PlannerPriorityKey,
  TimeOfDayPeriod,
  TimeOfDayRecommendation,
  TimeOfDayVariantKey,
  TravelExposureBand,
  TravelOptionId,
  TravelRecommendation,
} from "../../types/planner";

const EXPECTED_CORE_POLLUTANT_COUNT = 7;

function statusToTone(status: PlannerActivityStatus): StatusTone {
  switch (status) {
    case "recommended":
      return "ok";
    case "caution":
      return "caution";
    case "avoid":
      return "danger";
    case "limited":
      return "neutral";
  }
}

function getDominantModifier(pollutant?: PollutantCode): PlannerDominantModifier | undefined {
  switch (pollutant) {
    case "pm25":
    case "pm10":
      return "particulate";
    case "o3":
      return "ozone";
    case "co":
      return "carbon_monoxide";
    case "no2":
    case "so2":
    case "nh3":
      return "gas_irritant";
    default:
      return undefined;
  }
}

function categoryToPriorityKey(category: IndianAqiCategory): PlannerPriorityKey {
  switch (category) {
    case "Good":
      return "good";
    case "Satisfactory":
      return "satisfactory";
    case "Moderate":
      return "moderate";
    case "Poor":
      return "poor";
    case "Very Poor":
      return "very_poor";
    case "Severe":
      return "severe";
  }
}

function categoryToVariantKey(category: IndianAqiCategory): PlannerActivityVariantKey {
  switch (category) {
    case "Good":
      return "good";
    case "Satisfactory":
      return "satisfactory";
    case "Moderate":
      return "moderate";
    case "Poor":
      return "poor";
    case "Very Poor":
      return "very_poor";
    case "Severe":
      return "severe";
  }
}

function getActivityStatusForBand(
  activity: PlannerActivityId,
  category: IndianAqiCategory
): PlannerActivityStatus {
  switch (category) {
    case "Good":
      return "recommended";
    case "Satisfactory":
      return activity === "children_play" ||
        activity === "outdoor_exercise" ||
        activity === "commute"
        ? "caution"
        : "recommended";
    case "Moderate":
      return activity === "indoor_exercise" ? "recommended" : "caution";
    case "Poor":
      if (activity === "indoor_exercise") return "recommended";
      if (activity === "morning_walk" || activity === "commute") return "caution";
      return "avoid";
    case "Very Poor":
    case "Severe":
      return activity === "indoor_exercise"
        ? category === "Severe"
          ? "caution"
          : "recommended"
        : "avoid";
  }
}

function resolveActivityStatusWhenStale(
  activity: PlannerActivityId,
  lastCategory?: IndianAqiCategory
): { status: PlannerActivityStatus; variant: PlannerActivityVariantKey } {
  if (!lastCategory) {
    return {
      status: activity === "indoor_exercise" ? "caution" : "limited",
      variant: "stale_precaution",
    };
  }

  // Keep precautionary "avoid" states if the last reported band was already Poor/Very Poor/Severe,
  // and never show "recommended" for outdoor air when observations are > 6h old.
  const baseStatus = getActivityStatusForBand(activity, lastCategory);
  if (baseStatus === "avoid") {
    return { status: "avoid", variant: "stale_precaution" };
  }
  return { status: "caution", variant: "stale_precaution" };
}

function buildActivities(
  snapshot: AirQualitySnapshot | null,
  hasElevatedSubIndex: boolean
): PlannerActivityRecommendation[] {
  const activityIds: readonly PlannerActivityId[] = [
    "morning_walk",
    "outdoor_exercise",
    "children_play",
    "commute",
    "indoor_exercise",
    "ventilation",
  ];

  const modifier = getDominantModifier(snapshot?.dominantPollutant);

  if (!snapshot) {
    return activityIds.map((id) => {
      const status: PlannerActivityStatus = id === "indoor_exercise" ? "caution" : "limited";
      return {
        id,
        status,
        tone: statusToTone(status),
        variant: "no_station",
      };
    });
  }

  const isStale = snapshot.freshness === "stale" || snapshot.freshness === "unknown";
  const category = snapshot.officialAqi !== undefined ? snapshot.officialAqiCategory : undefined;

  return activityIds.map((id) => {
    if (!category) {
      const status: PlannerActivityStatus =
        hasElevatedSubIndex && id !== "indoor_exercise"
          ? "caution"
          : id === "indoor_exercise"
            ? "caution"
            : "limited";
      return {
        id,
        status,
        tone: statusToTone(status),
        variant: hasElevatedSubIndex ? "unavailable_aqi_high_subindex" : "unavailable_aqi",
        dominantModifier: modifier,
      };
    }

    if (isStale) {
      const staleResolved = resolveActivityStatusWhenStale(id, category);
      return {
        id,
        status: staleResolved.status,
        tone: statusToTone(staleResolved.status),
        variant: staleResolved.variant,
        dominantModifier: modifier,
      };
    }

    const status = getActivityStatusForBand(id, category);
    return {
      id,
      status,
      tone: statusToTone(status),
      variant: categoryToVariantKey(category),
      dominantModifier: modifier,
    };
  });
}

function buildTimeOfDay(snapshot: AirQualitySnapshot | null): TimeOfDayRecommendation[] {
  const periods: readonly TimeOfDayPeriod[] = ["morning", "afternoon", "evening", "night"];

  if (!snapshot || snapshot.officialAqi === undefined || !snapshot.officialAqiCategory) {
    return periods.map((period) => ({
      period,
      variant: "general",
      tone: "neutral",
      ozoneAfternoonNote: false,
    }));
  }

  if (snapshot.freshness === "stale" || snapshot.freshness === "unknown") {
    return periods.map((period) => ({
      period,
      variant: "stale",
      tone: "caution",
      ozoneAfternoonNote: false,
    }));
  }

  let variant: TimeOfDayVariantKey = "moderate_risk";
  let tone: StatusTone = "caution";

  if (snapshot.officialAqiCategory === "Good" || snapshot.officialAqiCategory === "Satisfactory") {
    variant = "low_risk";
    tone = snapshot.officialAqiCategory === "Good" ? "ok" : "caution";
  } else if (
    snapshot.officialAqiCategory === "Poor" ||
    snapshot.officialAqiCategory === "Very Poor" ||
    snapshot.officialAqiCategory === "Severe"
  ) {
    variant = "high_risk";
    tone = "danger";
  }

  const isOzoneDominant = snapshot.dominantPollutant === "o3";

  return periods.map((period) => ({
    period,
    variant,
    tone,
    ozoneAfternoonNote: period === "afternoon" && isOzoneDominant,
  }));
}

function buildTravelChoices(snapshot: AirQualitySnapshot | null): TravelRecommendation[] {
  const options: readonly TravelOptionId[] = [
    "short_walk",
    "public_transport",
    "carpooling",
    "combine_errands",
    "avoid_unnecessary_trips",
  ];

  let exposureBand: TravelExposureBand = "general";

  if (snapshot && snapshot.officialAqi !== undefined && snapshot.officialAqiCategory) {
    if (snapshot.freshness === "stale" || snapshot.freshness === "unknown") {
      exposureBand = "stale";
    } else if (
      snapshot.officialAqiCategory === "Good" ||
      snapshot.officialAqiCategory === "Satisfactory"
    ) {
      exposureBand = "low";
    } else if (snapshot.officialAqiCategory === "Moderate") {
      exposureBand = "moderate";
    } else {
      exposureBand = "high";
    }
  }

  return options.map((id) => ({ id, exposureBand }));
}

function buildIndoorRecommendations(snapshot: AirQualitySnapshot | null): IndoorRecommendation[] {
  const actions: readonly IndoorActionId[] = [
    "windows_timing",
    "hepa_filtration",
    "smoke_combustion_free",
    "myth_warning",
  ];

  let windowPolicy: IndoorWindowPolicy = "uncertain";

  if (snapshot && snapshot.officialAqi !== undefined && snapshot.officialAqiCategory) {
    if (snapshot.freshness === "stale" || snapshot.freshness === "unknown") {
      windowPolicy = "uncertain";
    } else if (
      snapshot.officialAqiCategory === "Good" ||
      snapshot.officialAqiCategory === "Satisfactory"
    ) {
      windowPolicy = "open_when_comfortable";
    } else if (snapshot.officialAqiCategory === "Moderate") {
      windowPolicy = "moderate_caution";
    } else {
      windowPolicy = "keep_closed";
    }
  }

  return actions.map((id) => ({ id, windowPolicy }));
}

/**
 * Deterministically converts a verified AirQualitySnapshot (or null) into
 * daily activity, timing, low-emission travel, and indoor air recommendations.
 * Never fabricates hourly forecasts or treats missing/stale AQI as clean air.
 */
export function buildDailyPlannerPlan(snapshot: AirQualitySnapshot | null): DailyPlannerPlan {
  if (!snapshot) {
    return {
      availability: "no_station",
      priorityKey: "no_station",
      priorityTone: "neutral",
      isStale: false,
      isDelayed: false,
      missingCorePollutants: false,
      partialPollutantReport: false,
      summary: null,
      activities: buildActivities(null, false),
      timeOfDay: buildTimeOfDay(null),
      travelChoices: buildTravelChoices(null),
      indoorRecommendations: buildIndoorRecommendations(null),
    };
  }

  const subIndices = snapshot.pollutants.filter((p) => p.valueKind === "cpcb_sub_index");
  const highestSubIndexValue =
    subIndices.length > 0 ? Math.max(...subIndices.map((p) => p.value)) : undefined;
  const hasElevatedSubIndex = highestSubIndexValue !== undefined && highestSubIndexValue > 200;

  const reportedCodes = new Set(snapshot.pollutants.map((p) => p.pollutant));
  const missingCorePollutants = !reportedCodes.has("pm25") && !reportedCodes.has("pm10");
  const partialPollutantReport = snapshot.pollutants.length < EXPECTED_CORE_POLLUTANT_COUNT;

  const isStale = snapshot.freshness === "stale" || snapshot.freshness === "unknown";
  const isDelayed = snapshot.freshness === "delayed";
  const hasValidAqi =
    snapshot.officialAqi !== undefined && snapshot.officialAqiCategory !== undefined;

  let availability: DailyPlannerPlan["availability"] = "ready";
  let priorityKey: PlannerPriorityKey = "good";
  let priorityTone: StatusTone = "neutral";

  if (!hasValidAqi) {
    availability = "limited_no_aqi";
    priorityKey = hasElevatedSubIndex ? "unavailable_aqi_high_subindex" : "unavailable_aqi";
    priorityTone = "caution";
  } else if (isStale) {
    availability = "limited_stale";
    priorityKey = "stale_data";
    priorityTone = "danger";
  } else if (snapshot.officialAqiCategory) {
    availability = "ready";
    priorityKey = categoryToPriorityKey(snapshot.officialAqiCategory);
    if (
      snapshot.officialAqiCategory === "Poor" ||
      snapshot.officialAqiCategory === "Very Poor" ||
      snapshot.officialAqiCategory === "Severe"
    ) {
      priorityTone = "danger";
    } else if (
      snapshot.officialAqiCategory === "Moderate" ||
      snapshot.officialAqiCategory === "Satisfactory"
    ) {
      priorityTone = "caution";
    } else {
      priorityTone = "ok";
    }
  }

  return {
    availability,
    priorityKey,
    priorityTone,
    isStale,
    isDelayed,
    missingCorePollutants,
    partialPollutantReport,
    highestSubIndexValue,
    summary: {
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
      reportedPollutantCount: snapshot.pollutants.length,
    },
    activities: buildActivities(snapshot, hasElevatedSubIndex),
    timeOfDay: buildTimeOfDay(snapshot),
    travelChoices: buildTravelChoices(snapshot),
    indoorRecommendations: buildIndoorRecommendations(snapshot),
  };
}
