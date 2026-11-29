import type { Confidence, Freshness, IndianAqiCategory, PollutantCode } from "./air.js";
import type { OutdoorContextState } from "./indoor.js";
import type { PlannerPriorityKey, PlannerTone } from "./planner.js";

export type CommuteOptionId =
  | "walk_short"
  | "cycle_practical"
  | "public_transport"
  | "carpooling"
  | "combine_errands"
  | "avoid_unnecessary_trips";

export type CommuteExposureStatus = "supportive" | "caution" | "avoid" | "unverified";

export type CommuteContextBand = "good" | "moderate" | "high_pollution" | "stale_or_missing";

export interface CommuteChoiceRecommendation {
  id: CommuteOptionId;
  exposureStatus: CommuteExposureStatus;
  tone: PlannerTone;
  contextBand: CommuteContextBand;
}

export type SustainableHabitId =
  | "electricity_save"
  | "efficient_appliances"
  | "avoid_idling"
  | "reduce_waste"
  | "reuse_repair"
  | "durable_products"
  | "less_packaging";

export type HouseholdChoiceId =
  | "no_waste_burning"
  | "zero_indoor_smoke"
  | "cleaner_cooking"
  | "responsible_cleaning"
  | "maintain_appliances_vehicles"
  | "reduce_aerosols";

export type ResponsibleConsumptionId =
  | "buy_needed_only"
  | "reuse_repair_items"
  | "durable_goods"
  | "cut_single_use"
  | "segregate_waste"
  | "responsible_recycling";

export type PersonalizedFocusKey =
  | "no_station"
  | "unavailable_aqi"
  | "unavailable_aqi_high_subindex"
  | "stale_data"
  | "clean_air_habits"
  | "moderate_balance"
  | "high_aqi_protection";

export type EverydayStepId = "morning" | "commuting" | "work_school" | "home" | "evening";

export interface EverydayActionItem {
  id: EverydayStepId;
  exposureMode: "general" | "low_risk" | "moderate_caution" | "high_protection" | "stale";
}

export interface ChoicesOutdoorSummary {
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
}

export interface BetterChoicesPlan {
  contextState: OutdoorContextState;
  contextTone: PlannerTone;
  contextBand: CommuteContextBand;
  personalizedFocus: PersonalizedFocusKey;
  plannerPriorityKey: PlannerPriorityKey;
  plannerPriorityTone: PlannerTone;
  hasParticulateDominance: boolean;
  isStaleOrMissing: boolean;
  outdoorSummary: ChoicesOutdoorSummary | null;
  commutingChoices: CommuteChoiceRecommendation[];
  sustainableHabits: SustainableHabitId[];
  householdChoices: HouseholdChoiceId[];
  responsibleConsumption: ResponsibleConsumptionId[];
  everydayPlan: EverydayActionItem[];
}
