import type {
  AirQualitySnapshot,
  Coordinates,
  LocationSearchItem,
  PollutantCode,
  PollutantReading,
  ProviderStatusSummary,
} from "../../../src/types/air.js";
import { TtlDedupeCache } from "../cache.js";
import { haversineKm } from "../distance.js";
import { classifyConfidence, classifyFreshness, parseIsoTimestamp } from "../freshness.js";
import { isValidStationCoordinates, parseSafeNumber } from "../validation.js";
import type {
  AirQualityProvider,
  ProviderNearbyResult,
  ProviderSearchResult,
  ProviderStationResult,
} from "./types.js";

const OPENAQ_API_BASE = "https://api.openaq.org/v3";
const OPENAQ_SOURCE_URL = "https://explore.openaq.org";
const OPENAQ_ATTRIBUTION = "OpenAQ API v3 (raw station concentrations; attribution per source)";

const METADATA_TTL_MS = 15 * 60 * 1000;
const LATEST_TTL_MS = 5 * 60 * 1000;
const STALE_GRACE_MS = 20 * 60 * 1000;
const REQUEST_TIMEOUT_MS = 7_500;

interface OpenAqSensorMeta {
  id: number;
  parameter?: {
    name?: string;
    units?: string;
  };
}

interface OpenAqLocationRaw {
  id?: number;
  name?: string;
  locality?: string | null;
  country?: { code?: string; name?: string };
  provider?: { name?: string };
  owner?: { name?: string };
  coordinates?: { latitude?: number; longitude?: number };
  sensors?: OpenAqSensorMeta[];
  licenses?: Array<{ name?: string }>;
}

interface OpenAqLatestItemRaw {
  sensorsId?: number;
  locationsId?: number;
  value?: number;
  datetime?: { utc?: string; local?: string };
}

const OPENAQ_PARAM_MAP: Record<string, PollutantCode> = {
  pm25: "pm25",
  pm10: "pm10",
  no2: "no2",
  so2: "so2",
  co: "co",
  o3: "o3",
  nh3: "nh3",
  bc: "bc",
};

const locationSearchCache = new TtlDedupeCache<OpenAqLocationRaw[]>(50);
const latestCache = new TtlDedupeCache<OpenAqLatestItemRaw[]>(100);

export class OpenAqProvider implements AirQualityProvider {
  readonly id = "openaq" as const;
  private readonly apiKey?: string;
  private readonly fetchFn: typeof fetch;

  constructor(apiKey?: string, fetchFn: typeof fetch = fetch) {
    this.apiKey = apiKey?.trim() || undefined;
    this.fetchFn = fetchFn;
  }

  private unconfiguredStatus(): ProviderStatusSummary {
    return {
      provider: "openaq",
      status: "unconfigured",
      attribution: OPENAQ_ATTRIBUTION,
      message: "OPENAQ_API_KEY is not configured; secondary coverage disabled.",
    };
  }

  private async fetchOpenAqJson<T>(pathAndQuery: string): Promise<T> {
    if (!this.apiKey) {
      throw new Error("UNCONFIGURED");
    }

    const response = await this.fetchFn(`${OPENAQ_API_BASE}${pathAndQuery}`, {
      method: "GET",
      headers: {
        Accept: "application/json",
        "X-API-Key": this.apiKey,
      },
      signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
    });

    if (response.status === 429) {
      throw new Error("RATE_LIMITED");
    }
    if (!response.ok) {
      throw new Error(`HTTP_${response.status}`);
    }

    return (await response.json()) as T;
  }

  private normalizeLocationSnapshot(
    loc: OpenAqLocationRaw,
    latestRows: OpenAqLatestItemRaw[],
    fetchedAt: string,
    options: { distanceKm?: number; staleFallback?: boolean; nowMs?: number } = {}
  ): AirQualitySnapshot | null {
    if (!loc.id || !loc.name) return null;
    const coords = isValidStationCoordinates(loc.coordinates?.latitude, loc.coordinates?.longitude);
    if (!coords) return null;

    const sensorMap = new Map<number, OpenAqSensorMeta>();
    for (const sensor of loc.sensors ?? []) {
      sensorMap.set(sensor.id, sensor);
    }

    const pollutants: PollutantReading[] = [];
    let latestObservedAt: string | null = null;

    for (const item of latestRows) {
      if (item.sensorsId === undefined) continue;
      const sensorMeta = sensorMap.get(item.sensorsId);
      const paramName = sensorMeta?.parameter?.name?.toLowerCase();
      const pollutant = paramName ? OPENAQ_PARAM_MAP[paramName] : undefined;
      if (!pollutant) continue;

      const numericVal = parseSafeNumber(item.value, { min: 0, max: 10_000 });
      if (numericVal === null) continue;

      const observedAt = parseIsoTimestamp(item.datetime?.utc);
      if (!observedAt) continue;

      if (!latestObservedAt || observedAt > latestObservedAt) {
        latestObservedAt = observedAt;
      }

      pollutants.push({
        pollutant,
        value: numericVal,
        valueKind: "concentration",
        unit: sensorMeta?.parameter?.units || "µg/m³",
        observedAt,
        sensorId: String(item.sensorsId),
        provider: "openaq",
      });
    }

    if (pollutants.length === 0 || !latestObservedAt) {
      return null;
    }

    const freshness = classifyFreshness(latestObservedAt, options.nowMs ?? Date.now());
    const warnings = [
      "OpenAQ provides raw pollutant concentrations; Indian CPCB 24-hour AQI is not calculated from single-hour readings.",
    ];
    if (options.staleFallback) {
      warnings.push("Serving cached OpenAQ readings because upstream API was unreachable.");
    }

    const licenseNames = (loc.licenses ?? [])
      .map((l) => l.name)
      .filter((n): n is string => Boolean(n))
      .join(", ");
    const sourceLabel = [loc.provider?.name, "OpenAQ v3", licenseNames].filter(Boolean).join(" · ");

    return {
      station: {
        id: `openaq:${loc.id}`,
        name: loc.name.trim(),
        city: loc.locality ?? undefined,
        coordinates: coords,
        provider: "openaq",
        providerStationId: String(loc.id),
        operator: loc.owner?.name ?? loc.provider?.name,
        distanceKm: options.distanceKm,
      },
      officialAqi: undefined,
      officialAqiCategory: undefined,
      aqiSystem: undefined,
      aqiIsCalculated: false,
      dominantPollutant: undefined,
      pollutants,
      observedAt: latestObservedAt,
      fetchedAt,
      freshness,
      confidence: classifyConfidence({
        freshness,
        distanceKm: options.distanceKm,
        pollutantCount: pollutants.length,
        hasValidAqi: false,
      }),
      sourceLabel,
      sourceUrl: `${OPENAQ_SOURCE_URL}/locations/${loc.id}`,
      warnings,
    };
  }

  private mapErrorStatus(err: unknown): ProviderStatusSummary {
    const msg = err instanceof Error ? err.message : "UNKNOWN";
    if (msg === "RATE_LIMITED") {
      return {
        provider: "openaq",
        status: "rate_limited",
        attribution: OPENAQ_ATTRIBUTION,
        message: "OpenAQ v3 rate limit exceeded.",
      };
    }
    if (err instanceof Error && (err.name === "TimeoutError" || err.name === "AbortError")) {
      return {
        provider: "openaq",
        status: "timeout",
        attribution: OPENAQ_ATTRIBUTION,
        message: "OpenAQ v3 request timed out.",
      };
    }
    return {
      provider: "openaq",
      status: "error",
      attribution: OPENAQ_ATTRIBUTION,
      message: "OpenAQ v3 is temporarily unavailable.",
    };
  }

  async findNearby(
    coords: Coordinates,
    radiusKm: number,
    now = new Date()
  ): Promise<ProviderNearbyResult> {
    if (!this.apiKey) {
      return { status: this.unconfiguredStatus(), snapshots: [] };
    }

    try {
      const clampedMeters = Math.min(25_000, Math.max(1000, Math.round(radiusKm * 1000)));
      const latRounded = coords.latitude.toFixed(4);
      const lonRounded = coords.longitude.toFixed(4);
      const locCacheKey = `openaq:nearby:${latRounded},${lonRounded}:${clampedMeters}`;

      const locRes = await locationSearchCache.getOrFetch(
        locCacheKey,
        METADATA_TTL_MS,
        STALE_GRACE_MS,
        async () => {
          const payload = await this.fetchOpenAqJson<{ results?: OpenAqLocationRaw[] }>(
            `/locations?coordinates=${latRounded},${lonRounded}&radius=${clampedMeters}&limit=25`
          );
          return Array.isArray(payload.results) ? payload.results : [];
        }
      );

      // Rank candidates by distance and inspect top 5 to respect OpenAQ's 60 req/min free quota
      const withDistance = locRes.value
        .map((loc) => {
          const locCoords = isValidStationCoordinates(
            loc.coordinates?.latitude,
            loc.coordinates?.longitude
          );
          if (!locCoords || !loc.id) return null;
          return {
            loc,
            distanceKm: haversineKm(coords, locCoords),
          };
        })
        .filter((x): x is { loc: OpenAqLocationRaw; distanceKm: number } => x !== null)
        .sort((a, b) => a.distanceKm - b.distanceKm)
        .slice(0, 5);

      const fetchedAt = new Date().toISOString();
      const snapshots: AirQualitySnapshot[] = [];

      for (const candidate of withDistance) {
        const locId = candidate.loc.id!;
        const latestRes = await latestCache.getOrFetch(
          `openaq:latest:${locId}`,
          LATEST_TTL_MS,
          STALE_GRACE_MS,
          async () => {
            const payload = await this.fetchOpenAqJson<{ results?: OpenAqLatestItemRaw[] }>(
              `/locations/${locId}/latest`
            );
            return Array.isArray(payload.results) ? payload.results : [];
          }
        );

        const snapshot = this.normalizeLocationSnapshot(candidate.loc, latestRes.value, fetchedAt, {
          distanceKm: candidate.distanceKm,
          staleFallback: locRes.staleFallback || latestRes.staleFallback,
          nowMs: now.getTime(),
        });

        if (snapshot) {
          snapshots.push(snapshot);
        }
      }

      return {
        status: {
          provider: "openaq",
          status: "ok",
          cached: locRes.cached,
          attribution: OPENAQ_ATTRIBUTION,
        },
        snapshots,
      };
    } catch (err) {
      return {
        status: this.mapErrorStatus(err),
        snapshots: [],
      };
    }
  }

  async searchLocations(query: string): Promise<ProviderSearchResult> {
    if (!this.apiKey) {
      return { status: this.unconfiguredStatus(), results: [] };
    }

    try {
      const locRes = await locationSearchCache.getOrFetch(
        "openaq:india:locations",
        METADATA_TTL_MS,
        STALE_GRACE_MS,
        async () => {
          const payload = await this.fetchOpenAqJson<{ results?: OpenAqLocationRaw[] }>(
            "/locations?iso=IN&limit=100"
          );
          return Array.isArray(payload.results) ? payload.results : [];
        }
      );

      const needle = query.toLowerCase();
      const results: LocationSearchItem[] = [];

      for (const loc of locRes.value) {
        if (!loc.id || !loc.name) continue;
        const coords = isValidStationCoordinates(
          loc.coordinates?.latitude,
          loc.coordinates?.longitude
        );
        if (!coords) continue;

        const name = loc.name.trim();
        const locality = loc.locality?.trim();
        if (
          name.toLowerCase().includes(needle) ||
          (locality && locality.toLowerCase().includes(needle))
        ) {
          results.push({
            id: `openaq:${loc.id}`,
            stationName: name,
            city: locality,
            coordinates: coords,
            provider: "openaq",
            sourceLabel: OPENAQ_ATTRIBUTION,
          });
        }
      }

      return {
        status: {
          provider: "openaq",
          status: "ok",
          cached: locRes.cached,
          attribution: OPENAQ_ATTRIBUTION,
        },
        results: results.slice(0, 15),
      };
    } catch (err) {
      return {
        status: this.mapErrorStatus(err),
        results: [],
      };
    }
  }

  async getStationById(
    providerStationId: string,
    now = new Date()
  ): Promise<ProviderStationResult> {
    if (!this.apiKey) {
      return { status: this.unconfiguredStatus(), snapshot: null };
    }

    try {
      const locPayload = await this.fetchOpenAqJson<{ results?: OpenAqLocationRaw[] }>(
        `/locations/${providerStationId}`
      );
      const loc = locPayload.results?.[0];
      if (!loc) {
        return {
          status: {
            provider: "openaq",
            status: "ok",
            attribution: OPENAQ_ATTRIBUTION,
          },
          snapshot: null,
        };
      }

      const latestRes = await latestCache.getOrFetch(
        `openaq:latest:${providerStationId}`,
        LATEST_TTL_MS,
        STALE_GRACE_MS,
        async () => {
          const payload = await this.fetchOpenAqJson<{ results?: OpenAqLatestItemRaw[] }>(
            `/locations/${providerStationId}/latest`
          );
          return Array.isArray(payload.results) ? payload.results : [];
        }
      );

      return {
        status: {
          provider: "openaq",
          status: "ok",
          cached: latestRes.cached,
          attribution: OPENAQ_ATTRIBUTION,
        },
        snapshot: this.normalizeLocationSnapshot(loc, latestRes.value, new Date().toISOString(), {
          staleFallback: latestRes.staleFallback,
          nowMs: now.getTime(),
        }),
      };
    } catch (err) {
      return {
        status: this.mapErrorStatus(err),
        snapshot: null,
      };
    }
  }
}

export function clearOpenAqCache(): void {
  locationSearchCache.clear();
  latestCache.clear();
}
