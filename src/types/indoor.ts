import type { Confidence, Freshness, IndianAqiCategory, PollutantCode } from "./air.js";
import type { PlannerTone } from "./planner.js";

export type OutdoorContextState =
  | "no_station"
  | "unavailable_aqi"
  | "unavailable_aqi_high_subindex"
  | "stale_outdoor"
  | "delayed_outdoor"
  | "fresh_outdoor";

export type IndoorVentilationMode =
  | "open_cross_ventilate"
  | "cautious_selective"
  | "keep_closed_vent_cooking"
  | "uncertain_stale_or_missing";

export type VentilationRuleId =
  | "when_to_open"
  | "when_to_close"
  | "cross_ventilation"
  | "cooking_ventilation"
  | "poor_aqi_infiltration";

export type IndoorSourceId =
  | "cooking_smoke"
  | "tobacco_smoke"
  | "incense_candles"
  | "cleaning_products"
  | "dust_construction"
  | "poor_ventilation";

export type IndoorPurifierTopicId =
  | "hepa_basics"
  | "cadr_room_size"
  | "filter_maintenance"
  | "ozone_avoidance"
  | "houseplant_reality";

export type IndoorRoomId = "living_room" | "bedroom" | "kitchen" | "children_room" | "work_study";

export type IndoorRoutinePeriodId = "morning" | "cooking_hours" | "afternoon" | "evening" | "night";

export interface IndoorOutdoorSummary {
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

export interface IndoorCoachPlan {
  indoorAqiMeasured: false;
  outdoorContextState: OutdoorContextState;
  contextTone: PlannerTone;
  ventilationMode: IndoorVentilationMode;
  ventilationTone: PlannerTone;
  hasParticulateDominance: boolean;
  isOutdoorStaleOrMissing: boolean;
  outdoorSummary: IndoorOutdoorSummary | null;
  ventilationRules: VentilationRuleId[];
  sources: IndoorSourceId[];
  purifierTopics: IndoorPurifierTopicId[];
  rooms: IndoorRoomId[];
  routinePeriods: IndoorRoutinePeriodId[];
}
