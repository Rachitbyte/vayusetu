import type {
  AirQualitySnapshot,
  Coordinates,
  LocationSearchItem,
  PollutantCode,
  PollutantReading,
  ProviderStatusSummary,
} from "../../../src/types/air.js";
import { TtlDedupeCache } from "../cache.js";
import { deriveCpcbAqiFromSubIndices } from "../cpcbAqi.js";
import { haversineKm } from "../distance.js";
import { classifyConfidence, classifyFreshness, parseIstTimestamp } from "../freshness.js";
import { cleanLocationLabel, isValidStationCoordinates, parseSafeNumber } from "../validation.js";
import type {
  AirQualityProvider,
  ProviderNearbyResult,
  ProviderSearchResult,
  ProviderStationResult,
} from "./types.js";

export const DATAGOV_RESOURCE_ID = "3b01bcb8-0b14-4abf-b6f2-c1bfd384ba69";
export const DATAGOV_API_BASE = `https://api.data.gov.in/resource/${DATAGOV_RESOURCE_ID}`;
export const DATAGOV_SOURCE_URL =
  "https://data.gov.in/resource/real-time-air-quality-index-various-locations";
export const DATAGOV_ATTRIBUTION = "Central Pollution Control Board (CPCB) via data.gov.in";

const SNAPSHOT_TTL_MS = 8 * 60 * 1000; // 8 minutes
const SNAPSHOT_STALE_GRACE_MS = 30 * 60 * 1000; // 30 minutes fallback if upstream errors
const REQUEST_TIMEOUT_MS = 12_000;
const PAGE_LIMIT = 5000;
const MAX_PAGES = 3;
const DATAGOV_USER_AGENT = "VayuSetu/0.1.0 (AirQualityAssistant; +https://vayusetu2026.vercel.app)";

export interface DataGovRawRecord {
  country?: unknown;
  state?: unknown;
  city?: unknown;
  station?: unknown;
  last_update?: unknown;
  latitude?: unknown;
  longitude?: unknown;
  pollutant_id?: unknown;
  min_value?: unknown;
  max_value?: unknown;
  avg_value?: unknown;
}

export interface DataGovApiPayload {
  status?: unknown;
  total?: unknown;
  count?: unknown;
  updated_date?: unknown;
  records?: unknown;
}

export interface NormalizedDataGovStation {
  providerStationId: string;
  stationId: string;
  name: string;
  city?: string;
  state?: string;
  coordinates: Coordinates;
  observedAt: string | null;
  pollutants: PollutantReading[];
  warnings: string[];
}

export interface CachedDataGovDataset {
  stations: NormalizedDataGovStation[];
  fetchedAt: string;
}

const POLLUTANT_MAP: Record<string, PollutantCode> = {
  "PM2.5": "pm25",
  PM25: "pm25",
  PM10: "pm10",
  NO2: "no2",
  SO2: "so2",
  CO: "co",
  OZONE: "o3",
  O3: "o3",
  NH3: "nh3",
};

const datasetCache = new TtlDedupeCache<CachedDataGovDataset>(4);

export function slugifyStationKey(stationName: string, city?: string): string {
  const raw = `${stationName}-${city ?? ""}`.toLowerCase();
  const slug = raw
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 120);
  return slug || "unknown-station";
}

export function normalizeDataGovRecords(
  records: DataGovRawRecord[],
  fetchedAtIso: string
): NormalizedDataGovStation[] {
  const grouped = new Map<
    string,
    {
      name: string;
      city?: string;
      state?: string;
      coordinates: Coordinates;
      observedAt: string | null;
      pollutantsByCode: Map<PollutantCode, PollutantReading>;
      droppedNaCount: number;
      warnings: Set<string>;
    }
  >();

  for (const row of records) {
    const stationName = cleanLocationLabel(row.station, false);
    if (!stationName) continue;

    const coords = isValidStationCoordinates(row.latitude, row.longitude);
    if (!coords) continue;

    const city = cleanLocationLabel(row.city, true);
    const state = cleanLocationLabel(row.state, true);
    const slug = slugifyStationKey(stationName, city);

    let bucket = grouped.get(slug);
    if (!bucket) {
      bucket = {
        name: stationName,
        city,
        state,
        coordinates: coords,
        observedAt: null,
        pollutantsByCode: new Map(),
        droppedNaCount: 0,
        warnings: new Set(),
      };
      grouped.set(slug, bucket);
    }

    const rowObservedAt = parseIstTimestamp(row.last_update);
    if (rowObservedAt && (!bucket.observedAt || rowObservedAt > bucket.observedAt)) {
      bucket.observedAt = rowObservedAt;
    }

    const rawPollutant =
      typeof row.pollutant_id === "string" ? row.pollutant_id.trim().toUpperCase() : "";
    const pollutantCode = POLLUTANT_MAP[rawPollutant];
    if (!pollutantCode) continue;

    const avgSubIndex = parseSafeNumber(row.avg_value, { min: 0, max: 500 });
    if (avgSubIndex === null) {
      bucket.droppedNaCount += 1;
      continue;
    }

    const minSubIndex = parseSafeNumber(row.min_value, { min: 0, max: 500 }) ?? undefined;
    const maxSubIndex = parseSafeNumber(row.max_value, { min: 0, max: 500 }) ?? undefined;
    const readingObservedAt = rowObservedAt ?? bucket.observedAt ?? fetchedAtIso;

    bucket.pollutantsByCode.set(pollutantCode, {
      pollutant: pollutantCode,
      value: avgSubIndex,
      valueKind: "cpcb_sub_index",
      unit: "CPCB Sub-Index",
      minValue: minSubIndex,
      maxValue: maxSubIndex,
      observedAt: readingObservedAt,
      provider: "cpcb_datagov",
    });
  }

  const stations: NormalizedDataGovStation[] = [];
  for (const [slug, bucket] of grouped.entries()) {
    const pollutants = [...bucket.pollutantsByCode.values()];
    if (bucket.droppedNaCount > 0) {
      bucket.warnings.add(
        `${bucket.droppedNaCount} pollutant reading(s) reported as unavailable (NA) by station.`
      );
    }
    if (!bucket.observedAt) {
      bucket.warnings.add("Station observation timestamp is missing or invalid.");
    }

    stations.push({
      providerStationId: slug,
      stationId: `cpcb_datagov:${slug}`,
      name: bucket.name,
      city: bucket.city,
      state: bucket.state,
      coordinates: bucket.coordinates,
      observedAt: bucket.observedAt,
      pollutants,
      warnings: [...bucket.warnings],
    });
  }

  return stations;
}

export function buildSnapshotFromDataGovStation(
  station: NormalizedDataGovStation,
  fetchedAt: string,
  options: { distanceKm?: number; staleCachedFallback?: boolean; nowMs?: number } = {}
): AirQualitySnapshot {
  const nowMs = options.nowMs ?? Date.now();
  const freshness = classifyFreshness(station.observedAt, nowMs);

  // Exclude pollutant rows whose timestamp lags >6h behind the station's latest observation
  const stationObsMs = station.observedAt ? Date.parse(station.observedAt) : NaN;
  const synchronizedPollutants = Number.isNaN(stationObsMs)
    ? []
    : station.pollutants.filter((r) => {
        const rowMs = Date.parse(r.observedAt);
        return !Number.isNaN(rowMs) && stationObsMs - rowMs <= 6 * 60 * 60 * 1000;
      });

  const derived = deriveCpcbAqiFromSubIndices(synchronizedPollutants, station.observedAt);
  const warnings = [...station.warnings, ...derived.warnings];

  if (synchronizedPollutants.length < station.pollutants.length && station.observedAt) {
    warnings.push(
      "Some pollutant rows had older timestamps than the station update and were excluded from AQI calculation."
    );
  }

  if (options.staleCachedFallback) {
    warnings.push("Serving last cached CPCB snapshot because upstream API was unreachable.");
  }

  const confidence = classifyConfidence({
    freshness,
    distanceKm: options.distanceKm,
    pollutantCount: station.pollutants.length,
    hasValidAqi: derived.aqi !== undefined,
  });

  return {
    station: {
      id: station.stationId,
      name: station.name,
      city: station.city,
      state: station.state,
      coordinates: station.coordinates,
      provider: "cpcb_datagov",
      providerStationId: station.providerStationId,
      distanceKm: options.distanceKm,
    },
    officialAqi: derived.aqi,
    officialAqiCategory: derived.category,
    aqiSystem: derived.aqi !== undefined ? "india_cpcb" : undefined,
    aqiIsCalculated: derived.aqi !== undefined,
    dominantPollutant: derived.dominantPollutant,
    pollutants: station.pollutants,
    observedAt: station.observedAt ?? "",
    fetchedAt,
    freshness,
    confidence,
    sourceLabel: DATAGOV_ATTRIBUTION,
    sourceUrl: DATAGOV_SOURCE_URL,
    warnings,
  };
}

class UpstreamError extends Error {
  readonly code: "rate_limited" | "timeout" | "error";

  constructor(code: "rate_limited" | "timeout" | "error", message: string) {
    super(message);
    this.code = code;
  }
}

function sanitizeErrorSnippet(text: string): string {
  return text
    .replace(/(api-key|x-api-key|key)=[^&\s"']+/gi, "$1=[REDACTED]")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 200);
}

function extractNetworkCauseCode(err: unknown): string | undefined {
  if (!err || typeof err !== "object") return undefined;
  const cause = (err as { cause?: unknown }).cause;
  if (cause && typeof cause === "object") {
    const code = (cause as { code?: unknown }).code;
    if (typeof code === "string" && code.length > 0) return code;
  }
  const directCode = (err as { code?: unknown }).code;
  return typeof directCode === "string" && directCode.length > 0 ? directCode : undefined;
}

async function fetchDataGovPage(
  apiKey: string,
  offset: number,
  fetchFn: typeof fetch
): Promise<DataGovApiPayload> {
  const url = new URL(DATAGOV_API_BASE);
  url.searchParams.set("api-key", apiKey);
  url.searchParams.set("format", "json");
  url.searchParams.set("limit", String(PAGE_LIMIT));
  url.searchParams.set("offset", String(offset));

  console.info(
    JSON.stringify({
      event: "datagov_fetch_start",
      resourceId: DATAGOV_RESOURCE_ID,
      offset,
      limit: PAGE_LIMIT,
      keyPresent: apiKey.length > 0,
      keyLength: apiKey.length,
    })
  );

  let response: Response;
  try {
    response = await fetchFn(url, {
      method: "GET",
      headers: {
        Accept: "application/json",
        "User-Agent": DATAGOV_USER_AGENT,
      },
      signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
    });
  } catch (err) {
    const errName = err instanceof Error ? err.name : "UnknownError";
    const errMsg = err instanceof Error ? err.message : "unknown";
    const causeCode = extractNetworkCauseCode(err);

    console.error(
      JSON.stringify({
        event: "datagov_fetch_network_error",
        errName,
        errMsg: sanitizeErrorSnippet(errMsg),
        causeCode: causeCode ?? null,
      })
    );

    if (errName === "TimeoutError" || errName === "AbortError") {
      throw new UpstreamError("timeout", "data.gov.in request timed out.");
    }
    const suffix = causeCode ? ` (${causeCode})` : "";
    throw new UpstreamError("error", `Unable to reach data.gov.in${suffix}.`);
  }

  const contentType = response.headers.get("content-type") ?? "unknown";

  if (response.status === 429) {
    console.error(JSON.stringify({ event: "datagov_upstream_429", status: 429, contentType }));
    throw new UpstreamError("rate_limited", "data.gov.in rate limit exceeded.");
  }

  if (response.status === 401 || response.status === 403) {
    const errText = await response.text().catch(() => "");
    console.error(
      JSON.stringify({
        event: "datagov_upstream_auth_error",
        status: response.status,
        contentType,
        bodyPreview: sanitizeErrorSnippet(errText),
      })
    );
    throw new UpstreamError("error", `data.gov.in rejected the request (HTTP ${response.status}).`);
  }

  if (!response.ok) {
    const errText = await response.text().catch(() => "");
    console.error(
      JSON.stringify({
        event: "datagov_upstream_http_error",
        status: response.status,
        contentType,
        bodyPreview: sanitizeErrorSnippet(errText),
      })
    );
    throw new UpstreamError("error", `data.gov.in returned status ${response.status}.`);
  }

  let text: string;
  try {
    text = await response.text();
  } catch (err) {
    const errName = err instanceof Error ? err.name : "UnknownError";
    if (errName === "TimeoutError" || errName === "AbortError") {
      throw new UpstreamError("timeout", "data.gov.in response stream timed out.");
    }
    throw new UpstreamError("error", "Failed while reading data.gov.in response.");
  }

  if (text.length > 8 * 1024 * 1024) {
    throw new UpstreamError("error", "data.gov.in response exceeded safety size limit.");
  }

  let parsed: DataGovApiPayload;
  try {
    parsed = JSON.parse(text) as DataGovApiPayload;
  } catch {
    console.error(
      JSON.stringify({
        event: "datagov_invalid_json",
        status: response.status,
        contentType,
        bodyPreview: sanitizeErrorSnippet(text),
      })
    );
    throw new UpstreamError("error", "data.gov.in returned a non-JSON response.");
  }

  if (!parsed || !Array.isArray(parsed.records)) {
    console.error(
      JSON.stringify({
        event: "datagov_unexpected_schema",
        status: response.status,
        contentType,
        keys: parsed && typeof parsed === "object" ? Object.keys(parsed).slice(0, 10) : [],
      })
    );
    throw new UpstreamError("error", "Unexpected response structure from data.gov.in.");
  }

  return parsed;
}

export class DataGovCpcbProvider implements AirQualityProvider {
  readonly id = "cpcb_datagov" as const;
  private readonly apiKey?: string;
  private readonly fetchFn: typeof fetch;

  constructor(apiKey?: string, fetchFn: typeof fetch = fetch) {
    this.apiKey = apiKey?.trim() || undefined;
    this.fetchFn = fetchFn;
  }

  private async loadDataset(): Promise<{
    dataset: CachedDataGovDataset;
    cached: boolean;
    staleFallback: boolean;
  }> {
    if (!this.apiKey) {
      throw new Error("UNCONFIGURED");
    }

    const result = await datasetCache.getOrFetch(
      "cpcb_datagov_india_snapshot",
      SNAPSHOT_TTL_MS,
      SNAPSHOT_STALE_GRACE_MS,
      async () => {
        const fetchedAt = new Date().toISOString();
        const allRecords: DataGovRawRecord[] = [];
        let offset = 0;

        for (let page = 0; page < MAX_PAGES; page += 1) {
          const payload = await fetchDataGovPage(this.apiKey!, offset, this.fetchFn);
          const pageRecords = payload.records as DataGovRawRecord[];
          allRecords.push(...pageRecords);

          const total = typeof payload.total === "number" ? payload.total : allRecords.length;
          if (allRecords.length >= total || pageRecords.length === 0) {
            break;
          }
          offset += pageRecords.length;
        }

        return {
          stations: normalizeDataGovRecords(allRecords, fetchedAt),
          fetchedAt,
        };
      }
    );

    return {
      dataset: result.value,
      cached: result.cached,
      staleFallback: result.staleFallback,
    };
  }

  private buildErrorStatus(err: unknown): ProviderStatusSummary {
    if (err instanceof Error && err.message === "UNCONFIGURED") {
      return {
        provider: "cpcb_datagov",
        status: "unconfigured",
        attribution: DATAGOV_ATTRIBUTION,
        message: "DATA_GOV_IN_API_KEY is not configured on the server.",
      };
    }
    if (err instanceof UpstreamError) {
      return {
        provider: "cpcb_datagov",
        status: err.code,
        attribution: DATAGOV_ATTRIBUTION,
        message: err.message,
      };
    }
    return {
      provider: "cpcb_datagov",
      status: "error",
      attribution: DATAGOV_ATTRIBUTION,
      message: "data.gov.in CPCB feed is temporarily unavailable.",
    };
  }

  async findNearby(
    coords: Coordinates,
    radiusKm: number,
    now = new Date()
  ): Promise<ProviderNearbyResult> {
    try {
      const { dataset, cached, staleFallback } = await this.loadDataset();
      const nowMs = now.getTime();
      const snapshots: AirQualitySnapshot[] = [];

      for (const station of dataset.stations) {
        if (station.pollutants.length === 0) continue;
        const distanceKm = haversineKm(coords, station.coordinates);
        if (distanceKm <= radiusKm) {
          snapshots.push(
            buildSnapshotFromDataGovStation(station, dataset.fetchedAt, {
              distanceKm,
              staleCachedFallback: staleFallback,
              nowMs,
            })
          );
        }
      }

      return {
        status: {
          provider: "cpcb_datagov",
          status: "ok",
          cached,
          attribution: DATAGOV_ATTRIBUTION,
        },
        snapshots,
      };
    } catch (err) {
      return {
        status: this.buildErrorStatus(err),
        snapshots: [],
      };
    }
  }

  async searchLocations(query: string, now = new Date()): Promise<ProviderSearchResult> {
    try {
      const { dataset, cached } = await this.loadDataset();
      const needle = query.toLowerCase();
      const nowMs = now.getTime();
      const matches: Array<{ score: number; item: LocationSearchItem }> = [];

      for (const station of dataset.stations) {
        const city = station.city?.toLowerCase() ?? "";
        const name = station.name.toLowerCase();
        const state = station.state?.toLowerCase() ?? "";

        let score = 0;
        if (city === needle) score = 4;
        else if (city.startsWith(needle)) score = 3;
        else if (city.includes(needle) || name.includes(needle)) score = 2;
        else if (state.includes(needle)) score = 1;

        if (score > 0) {
          matches.push({
            score,
            item: {
              id: station.stationId,
              stationName: station.name,
              city: station.city,
              state: station.state,
              coordinates: station.coordinates,
              provider: "cpcb_datagov",
              freshness: classifyFreshness(station.observedAt, nowMs),
              sourceLabel: DATAGOV_ATTRIBUTION,
            },
          });
        }
      }

      matches.sort(
        (a, b) => b.score - a.score || a.item.stationName.localeCompare(b.item.stationName)
      );

      return {
        status: {
          provider: "cpcb_datagov",
          status: "ok",
          cached,
          attribution: DATAGOV_ATTRIBUTION,
        },
        results: matches.slice(0, 25).map((m) => m.item),
      };
    } catch (err) {
      return {
        status: this.buildErrorStatus(err),
        results: [],
      };
    }
  }

  async getStationById(
    providerStationId: string,
    now = new Date()
  ): Promise<ProviderStationResult> {
    try {
      const { dataset, cached, staleFallback } = await this.loadDataset();
      const match = dataset.stations.find((s) => s.providerStationId === providerStationId);

      return {
        status: {
          provider: "cpcb_datagov",
          status: "ok",
          cached,
          attribution: DATAGOV_ATTRIBUTION,
        },
        snapshot: match
          ? buildSnapshotFromDataGovStation(match, dataset.fetchedAt, {
              staleCachedFallback: staleFallback,
              nowMs: now.getTime(),
            })
          : null,
      };
    } catch (err) {
      return {
        status: this.buildErrorStatus(err),
        snapshot: null,
      };
    }
  }
}

export function clearDataGovCache(): void {
  datasetCache.clear();
}
