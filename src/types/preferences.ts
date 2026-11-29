export type FocusInterestId =
  | "indoor_home"
  | "outdoor_exercise"
  | "daily_commute"
  | "family_children"
  | "outdoor_work"
  | "local_awareness";

export type HouseholdGroupId =
  "just_me" | "family_and_me" | "children" | "older_adults" | "everyone";

export type HomeEquipmentId = "ac" | "purifier" | "kitchen_exhaust" | "none" | "not_sure";

export interface UserAirProfile {
  completed: boolean;
  interests: FocusInterestId[];
  household: HouseholdGroupId;
  homeEquipment: HomeEquipmentId[];
}

export const DEFAULT_USER_AIR_PROFILE: UserAirProfile = {
  completed: false,
  interests: [],
  household: "family_and_me",
  homeEquipment: [],
};
