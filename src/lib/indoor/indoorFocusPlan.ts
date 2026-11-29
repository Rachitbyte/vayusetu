import type { AirQualitySnapshot } from "../../types/air";
import type { IndoorVentilationMode, OutdoorContextState } from "../../types/indoor";
import type { PlannerTone } from "../../types/planner";
import type { UserAirProfile } from "../../types/preferences";
import { buildIndoorCoachPlan } from "./indoorCoachEngine";

export type IndoorActionCardId =
  | "ventilation_windows"
  | "kitchen_exhaust"
  | "hepa_purifier"
  | "ac_recirculation"
  | "source_control_cleaning";

export type IndoorActionStatusKey = "do_now" | "caution" | "verify_first";

export type IndoorMatchReasonKey =
  | "equipment_purifier"
  | "equipment_ac"
  | "equipment_exhaust"
  | "interest_family"
  | "outdoor_context";

export interface IndoorFocusAction {
  id: IndoorActionCardId;
  mode: IndoorVentilationMode;
  statusKey: IndoorActionStatusKey;
  tone: PlannerTone;
  reasonKey: IndoorMatchReasonKey;
}

export interface IndoorFocusPlan {
  indoorAqiMeasured: false;
  outdoorContextState: OutdoorContextState;
  contextTone: PlannerTone;
  ventilationMode: IndoorVentilationMode;
  ventilationTone: PlannerTone;
  hasParticulateDominance: boolean;
  isOutdoorStaleOrMissing: boolean;
  actions: IndoorFocusAction[];
  outdoorSummary: ReturnType<typeof buildIndoorCoachPlan>["outdoorSummary"];
}

function getActionStatus(
  id: IndoorActionCardId,
  mode: IndoorVentilationMode,
  isStaleOrMissing: boolean
): { statusKey: IndoorActionStatusKey; tone: PlannerTone } {
  if (id === "kitchen_exhaust" || id === "source_control_cleaning" || id === "hepa_purifier") {
    return { statusKey: "do_now", tone: mode === "keep_closed_vent_cooking" ? "caution" : "ok" };
  }

  if (isStaleOrMissing && mode !== "keep_closed_vent_cooking") {
    return { statusKey: "verify_first", tone: "neutral" };
  }

  if (mode === "keep_closed_vent_cooking") {
    return { statusKey: "caution", tone: "danger" };
  }

  if (mode === "cautious_selective") {
    return { statusKey: "caution", tone: "caution" };
  }

  return { statusKey: "do_now", tone: "ok" };
}

/**
 * Selects a maximum of 3 focused, actionable home steps tailored to user equipment
 * and household profile, without repeating Today view verbatim or inventing indoor AQI.
 */
export function buildIndoorFocusPlan(
  snapshot: AirQualitySnapshot | null,
  profile: UserAirProfile
): IndoorFocusPlan {
  const coach = buildIndoorCoachPlan(snapshot);
  const equipment = new Set(profile.homeEquipment);
  const interests = new Set(profile.interests);
  const mode = coach.ventilationMode;

  const candidates: Array<{
    score: number;
    id: IndoorActionCardId;
    reasonKey: IndoorMatchReasonKey;
  }> = [];

  // 1. Ventilation & windows (conditional on outdoor data)
  candidates.push({
    score: mode === "keep_closed_vent_cooking" ? 96 : 86,
    id: "ventilation_windows",
    reasonKey: "outdoor_context",
  });

  // 2. Purifier (when user owns a purifier)
  if (equipment.has("purifier")) {
    candidates.push({
      score: mode === "keep_closed_vent_cooking" ? 100 : 94,
      id: "hepa_purifier",
      reasonKey: "equipment_purifier",
    });
  }

  // 3. Kitchen exhaust (boosted if user checked kitchen_exhaust or high indoor focus)
  candidates.push({
    score: equipment.has("kitchen_exhaust") ? 95 : 80,
    id: "kitchen_exhaust",
    reasonKey: equipment.has("kitchen_exhaust") ? "equipment_exhaust" : "outdoor_context",
  });

  // 4. AC recirculation & filter screen care (only when user owns AC; never claims PM2.5 filtration)
  if (equipment.has("ac")) {
    candidates.push({
      score: mode === "keep_closed_vent_cooking" || mode === "cautious_selective" ? 92 : 76,
      id: "ac_recirculation",
      reasonKey: "equipment_ac",
    });
  }

  // 5. Low-cost source control & damp dusting (boosted when no purifier or family/children selected)
  const needsBaselineBoost =
    !equipment.has("purifier") ||
    equipment.has("none") ||
    equipment.has("not_sure") ||
    interests.has("family_children") ||
    profile.household === "children" ||
    profile.household === "older_adults";

  candidates.push({
    score: needsBaselineBoost ? 91 : 72,
    id: "source_control_cleaning",
    reasonKey:
      interests.has("family_children") ||
      profile.household === "children" ||
      profile.household === "older_adults"
        ? "interest_family"
        : "outdoor_context",
  });

  candidates.sort((a, b) => b.score - a.score);
  const picked = candidates.slice(0, 3);

  const actions: IndoorFocusAction[] = picked.map((item) => {
    const status = getActionStatus(item.id, mode, coach.isOutdoorStaleOrMissing);
    return {
      id: item.id,
      mode,
      statusKey: status.statusKey,
      tone: status.tone,
      reasonKey: item.reasonKey,
    };
  });

  return {
    indoorAqiMeasured: false,
    outdoorContextState: coach.outdoorContextState,
    contextTone: coach.contextTone,
    ventilationMode: mode,
    ventilationTone: coach.ventilationTone,
    hasParticulateDominance: coach.hasParticulateDominance,
    isOutdoorStaleOrMissing: coach.isOutdoorStaleOrMissing,
    actions,
    outdoorSummary: coach.outdoorSummary,
  };
}
