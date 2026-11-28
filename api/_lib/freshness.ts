import type { Confidence, Freshness } from "../../src/types/air.js";

const TWO_HOURS_MS = 2 * 60 * 60 * 1000;
const SIX_HOURS_MS = 6 * 60 * 60 * 1000;
const MAX_FUTURE_SKEW_MS = 5 * 60 * 1000;

/**
 * Parses `DD-MM-YYYY HH:MM:SS` explicitly as Indian Standard Time (+05:30)
 * and returns a normalized ISO 8601 UTC timestamp, or null if invalid.
 */
export function parseIstTimestamp(raw: unknown): string | null {
  if (typeof raw !== "string") return null;
  const match = raw.trim().match(/^(\d{2})-(\d{2})-(\d{4})\s+(\d{2}):(\d{2}):(\d{2})$/);
  if (!match) return null;

  const day = Number(match[1]);
  const month = Number(match[2]);
  const year = Number(match[3]);
  const hour = Number(match[4]);
  const minute = Number(match[5]);
  const second = Number(match[6]);

  if (month < 1 || month > 12 || day < 1 || day > 31 || hour > 23 || minute > 59 || second > 59) {
    return null;
  }

  // Validate calendar day overflow (e.g., reject 31-02-2026) in UTC before shifting by +05:30
  const calendarCheck = new Date(Date.UTC(year, month - 1, day, hour, minute, second));
  if (
    calendarCheck.getUTCFullYear() !== year ||
    calendarCheck.getUTCMonth() !== month - 1 ||
    calendarCheck.getUTCDate() !== day
  ) {
    return null;
  }

  const isoIst = `${String(year).padStart(4, "0")}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}T${String(hour).padStart(2, "0")}:${String(minute).padStart(2, "0")}:${String(second).padStart(2, "0")}+05:30`;
  const parsedMs = Date.parse(isoIst);
  if (Number.isNaN(parsedMs)) return null;

  return new Date(parsedMs).toISOString();
}

export function parseIsoTimestamp(raw: unknown): string | null {
  if (typeof raw !== "string" || !raw.trim()) return null;
  const ms = Date.parse(raw.trim());
  if (Number.isNaN(ms)) return null;
  return new Date(ms).toISOString();
}

export function classifyFreshness(observedAtIso: string | null, nowMs = Date.now()): Freshness {
  if (!observedAtIso) return "unknown";
  const observedMs = Date.parse(observedAtIso);
  if (Number.isNaN(observedMs)) return "unknown";

  const ageMs = nowMs - observedMs;
  if (ageMs < -MAX_FUTURE_SKEW_MS) return "unknown";
  if (ageMs <= TWO_HOURS_MS) return "fresh";
  if (ageMs <= SIX_HOURS_MS) return "delayed";
  return "stale";
}

export function classifyConfidence(params: {
  freshness: Freshness;
  distanceKm?: number;
  pollutantCount: number;
  hasValidAqi: boolean;
}): Confidence {
  const { freshness, distanceKm, pollutantCount, hasValidAqi } = params;

  if (pollutantCount === 0 || freshness === "unknown") {
    return "unavailable";
  }

  if (distanceKm !== undefined && distanceKm > 25) {
    return "limited_data";
  }

  if (freshness === "stale" || (distanceKm !== undefined && distanceKm > 15)) {
    return "limited_data";
  }

  if (freshness === "delayed" || (distanceKm !== undefined && distanceKm > 5) || !hasValidAqi) {
    return "use_with_caution";
  }

  return "good_local_match";
}
