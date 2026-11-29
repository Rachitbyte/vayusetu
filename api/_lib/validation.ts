import type { Coordinates, ProviderId } from "../../src/types/air.js";

export function parseCoordinates(
  latParam: string | null,
  lonParam: string | null
): Coordinates | null {
  if (!latParam || !lonParam) return null;

  const trimmedLat = latParam.trim();
  const trimmedLon = lonParam.trim();
  if (!trimmedLat || !trimmedLon || trimmedLat.length > 24 || trimmedLon.length > 24) {
    return null;
  }

  const latitude = Number(trimmedLat);
  const longitude = Number(trimmedLon);

  if (!Number.isFinite(latitude) || !Number.isFinite(longitude)) {
    return null;
  }

  if (latitude < -90 || latitude > 90 || longitude < -180 || longitude > 180) {
    return null;
  }

  // Reject (0, 0) sentinel coordinates often emitted by broken station metadata
  if (latitude === 0 && longitude === 0) {
    return null;
  }

  return { latitude, longitude };
}

export function isValidStationCoordinates(latRaw: unknown, lonRaw: unknown): Coordinates | null {
  if (latRaw === null || latRaw === undefined || lonRaw === null || lonRaw === undefined) {
    return null;
  }
  const latStr = String(latRaw).trim();
  const lonStr = String(lonRaw).trim();
  return parseCoordinates(latStr, lonStr);
}

export function parseSafeNumber(
  raw: unknown,
  options: { min?: number; max?: number } = {}
): number | null {
  if (raw === null || raw === undefined) return null;
  if (typeof raw === "string") {
    const trimmed = raw.trim();
    if (!trimmed) return null;
    const upper = trimmed.toUpperCase();
    if (upper === "NA" || upper === "N/A" || upper === "NULL" || upper === "NAN") {
      return null;
    }
    const parsed = Number(trimmed);
    if (!Number.isFinite(parsed)) return null;
    if (options.min !== undefined && parsed < options.min) return null;
    if (options.max !== undefined && parsed > options.max) return null;
    return parsed;
  }
  if (typeof raw === "number") {
    if (!Number.isFinite(raw)) return null;
    if (options.min !== undefined && raw < options.min) return null;
    if (options.max !== undefined && raw > options.max) return null;
    return raw;
  }
  return null;
}

export function parseSearchQuery(raw: string | null): string | null {
  if (!raw) return null;
  // Strip control characters and collapse whitespace
  const cleaned = raw
    .replace(/\p{Cc}/gu, " ")
    .replace(/\s+/g, " ")
    .trim();
  if (cleaned.length < 2 || cleaned.length > 80) {
    return null;
  }
  return cleaned;
}

export function parseStationId(
  rawId: string
): { provider: ProviderId; providerStationId: string } | null {
  const trimmed = rawId.trim();
  if (!trimmed || trimmed.length > 160) return null;

  const colonIdx = trimmed.indexOf(":");
  if (colonIdx === -1) return null;

  const provider = trimmed.slice(0, colonIdx);
  const rest = trimmed.slice(colonIdx + 1).trim();

  if (!rest) return null;
  if (provider === "cpcb_datagov") {
    if (!/^[a-z0-9-]+$/i.test(rest)) return null;
    return { provider, providerStationId: rest };
  }
  if (provider === "openaq") {
    if (!/^\d+$/.test(rest)) return null;
    return { provider, providerStationId: rest };
  }
  return null;
}

export function cleanLocationLabel(raw: unknown, replaceUnderscores = false): string | undefined {
  if (typeof raw !== "string") return undefined;
  let text = raw.replace(/\s+/g, " ").trim();
  if (replaceUnderscores) {
    text = text.replace(/_/g, " ").replace(/\s+/g, " ").trim();
  }
  return text.length > 0 ? text : undefined;
}
