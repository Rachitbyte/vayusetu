import type { Confidence, Freshness, IndianAqiCategory, PollutantCode } from "./air.js";

export type PlannerTone = "neutral" | "caution" | "danger" | "ok" | "info";

export type PlannerAvailability = "ready" | "limited_stale" | "limited_no_aqi" | "no_station";

export type PlannerPriorityKey =
  | "no_station"
  | "unavailable_aqi"
  | "unavailable_aqi_high_subindex"
  | "stale_data"
  | "good"
  | "satisfactory"
  | "moderate"
  | "poor"
  | "very_poor"
  | "severe";

export type PlannerActivityId =
  | "morning_walk"
  | "outdoor_exercise"
  | "children_play"
  | "commute"
  | "indoor_exercise"
  | "ventilation";

export type PlannerActivityStatus = "recommended" | "caution" | "avoid" | "limited";

export type PlannerActivityVariantKey =
  | "no_station"
  | "unavailable_aqi"
  | "unavailable_aqi_high_subindex"
  | "stale_precaution"
  | "good"
  | "satisfactory"
  | "moderate"
  | "poor"
  | "very_poor"
  | "severe";

export type PlannerDominantModifier = "particulate" | "ozone" | "carbon_monoxide" | "gas_irritant";

export interface PlannerActivityRecommendation {
  id: PlannerActivityId;
  status: PlannerActivityStatus;
  tone: PlannerTone;
  variant: PlannerActivityVariantKey;
  dominantModifier?: PlannerDominantModifier;
}

export type TimeOfDayPeriod = "morning" | "afternoon" | "evening" | "night";

export type TimeOfDayVariantKey = "general" | "stale" | "low_risk" | "moderate_risk" | "high_risk";

export interface TimeOfDayRecommendation {
  period: TimeOfDayPeriod;
  variant: TimeOfDayVariantKey;
  tone: PlannerTone;
  ozoneAfternoonNote: boolean;
}

export type TravelOptionId =
  "short_walk" | "public_transport" | "carpooling" | "combine_errands" | "avoid_unnecessary_trips";

export type TravelExposureBand = "general" | "low" | "moderate" | "high" | "stale";

export interface TravelRecommendation {
  id: TravelOptionId;
  exposureBand: TravelExposureBand;
}

export type IndoorActionId =
  "windows_timing" | "hepa_filtration" | "smoke_combustion_free" | "myth_warning";

export type IndoorWindowPolicy =
  "open_when_comfortable" | "moderate_caution" | "keep_closed" | "uncertain";

export interface IndoorRecommendation {
  id: IndoorActionId;
  windowPolicy: IndoorWindowPolicy;
}

export interface PlannerSnapshotSummary {
  stationName: string;
  city?: string;
  state?: string;
  distanceKm?: number;
  officialAqi?: number;
  officialAqiCategory?: IndianAqiCategory;
  dominantPollutant?: PollutantCode;
  freshness: Freshness;
  confidence: Confidence;
  observedAt: string;
  reportedPollutantCount: number;
}

export interface DailyPlannerPlan {
  availability: PlannerAvailability;
  priorityKey: PlannerPriorityKey;
  priorityTone: PlannerTone;
  isStale: boolean;
  isDelayed: boolean;
  missingCorePollutants: boolean;
  partialPollutantReport: boolean;
  highestSubIndexValue?: number;
  summary: PlannerSnapshotSummary | null;
  activities: PlannerActivityRecommendation[];
  timeOfDay: TimeOfDayRecommendation[];
  travelChoices: TravelRecommendation[];
  indoorRecommendations: IndoorRecommendation[];
}
