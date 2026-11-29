import type {
  AirQualitySnapshot,
  AirSearchResponse,
  Coordinates,
  Freshness,
  LocationSearchItem,
  NearbyAirResponse,
  ProviderStatusSummary,
  StationDetailResponse,
} from "../../src/types/air.js";
import type { ServerEnv } from "./env.js";
import { DataGovCpcbProvider } from "./providers/datagovAdapter.js";
import { OpenAqProvider } from "./providers/openaqAdapter.js";
import type { AirQualityProvider } from "./providers/types.js";
import { parseStationId } from "./validation.js";

export const DEFAULT_MAX_RADIUS_KM = 25;

const FRESHNESS_RANK: Record<Freshness, number> = {
  fresh: 3,
  delayed: 2,
  stale: 1,
  unknown: 0,
};

function compareSnapshots(a: AirQualitySnapshot, b: AirQualitySnapshot): number {
  // 1. Prefer fresher observations (fresh > delayed > stale > unknown)
  const freshnessDiff = FRESHNESS_RANK[b.freshness] - FRESHNESS_RANK[a.freshness];
  if (freshnessDiff !== 0) return freshnessDiff;

  // 2. Prefer CPCB-linked official observations over raw concentration fallback
  if (a.station.provider !== b.station.provider) {
    return a.station.provider === "cpcb_datagov" ? -1 : 1;
  }

  // 3. Prefer valid Indian AQI availability when comparing within same provider/freshness
  const aHasAqi = a.officialAqi !== undefined ? 1 : 0;
  const bHasAqi = b.officialAqi !== undefined ? 1 : 0;
  if (bHasAqi !== aHasAqi) return bHasAqi - aHasAqi;

  // 4. Prefer shorter distance
  const distA = a.station.distanceKm ?? Number.POSITIVE_INFINITY;
  const distB = b.station.distanceKm ?? Number.POSITIVE_INFINITY;
  if (distA !== distB) return distA - distB;

  // 5. Prefer higher pollutant completeness
  return b.pollutants.length - a.pollutants.length;
}

function buildSelectionReason(
  selected: AirQualitySnapshot | null,
  allCandidates: AirQualitySnapshot[],
  maxRadiusKm: number
): string {
  if (!selected) {
    return `No suitable monitoring station with valid readings was found within ${maxRadiusKm} km.`;
  }

  const dist = selected.station.distanceKm;
  const distLabel = dist !== undefined ? `${dist.toFixed(1)} km away` : "nearby";

  // Check if a physically closer station was passed over because it was stale/unknown
  const closestPhysical = [...allCandidates].sort(
    (a, b) =>
      (a.station.distanceKm ?? Number.POSITIVE_INFINITY) -
      (b.station.distanceKm ?? Number.POSITIVE_INFINITY)
  )[0];

  if (
    closestPhysical &&
    closestPhysical.station.id !== selected.station.id &&
    FRESHNESS_RANK[selected.freshness] > FRESHNESS_RANK[closestPhysical.freshness]
  ) {
    const closerDist = closestPhysical.station.distanceKm?.toFixed(1) ?? "?";
    return `Selected ${selected.station.name} (${distLabel}, ${selected.freshness}) over closer ${closestPhysical.station.name} (${closerDist} km, ${closestPhysical.freshness}) for fresher readings.`;
  }

  return `Selected ${selected.station.name} (${distLabel}, ${selected.freshness}) from ${selected.sourceLabel}.`;
}

export class AirDataService {
  private readonly primary: AirQualityProvider;
  private readonly secondary: AirQualityProvider;

  constructor(env: ServerEnv, fetchFn: typeof fetch = fetch) {
    this.primary = new DataGovCpcbProvider(env.DATA_GOV_IN_API_KEY, fetchFn);
    this.secondary = new OpenAqProvider(env.OPENAQ_API_KEY, fetchFn);
  }

  async getNearby(
    coords: Coordinates,
    maxRadiusKm = DEFAULT_MAX_RADIUS_KM,
    now = new Date()
  ): Promise<NearbyAirResponse> {
    const fetchedAt = now.toISOString();
    const clampedRadius = Math.min(DEFAULT_MAX_RADIUS_KM, Math.max(1, maxRadiusKm));

    let primaryRes;
    try {
      primaryRes = await this.primary.findNearby(coords, clampedRadius, now);
    } catch {
      primaryRes = {
        snapshots: [],
        status: {
          provider: "cpcb_datagov" as const,
          status: "error" as const,
          attribution: "Central Pollution Control Board (CPCB) via data.gov.in",
          message: "Primary CPCB provider query failed unexpectedly.",
        },
      };
    }

    const providerStatuses: ProviderStatusSummary[] = [primaryRes.status];
    let combinedCandidates = [...primaryRes.snapshots];

    // Query secondary OpenAQ only if primary returned no fresh station within 15 km
    const hasFreshClosePrimary = primaryRes.snapshots.some(
      (s) => s.freshness === "fresh" && (s.station.distanceKm ?? 999) <= 15
    );

    if (!hasFreshClosePrimary) {
      try {
        const secondaryRes = await this.secondary.findNearby(coords, clampedRadius, now);
        providerStatuses.push(secondaryRes.status);
        combinedCandidates = combinedCandidates.concat(secondaryRes.snapshots);
      } catch {
        providerStatuses.push({
          provider: "openaq",
          status: "error",
          attribution: "OpenAQ API v3",
          message: "Secondary OpenAQ query failed unexpectedly.",
        });
      }
    } else {
      providerStatuses.push({
        provider: "openaq",
        status: "ok",
        attribution: "OpenAQ API v3",
        message: "Skipped secondary query because fresh nearby CPCB station was found.",
      });
    }

    combinedCandidates.sort(compareSnapshots);

    const selectedStation = combinedCandidates[0] ?? null;
    const allProvidersFailed = providerStatuses.every(
      (p) => p.status !== "ok" && p.status !== "unconfigured"
    );

    let status: NearbyAirResponse["status"] = "ok";
    if (!selectedStation) {
      status = allProvidersFailed ? "unavailable" : "limited_data";
    } else if (
      selectedStation.confidence === "limited_data" ||
      selectedStation.confidence === "unavailable"
    ) {
      status = "limited_data";
    }

    return {
      status,
      query: {
        latitude: Math.round(coords.latitude * 1_000) / 1_000,
        longitude: Math.round(coords.longitude * 1_000) / 1_000,
        maxRadiusKm: clampedRadius,
      },
      selectedStation,
      nearbyStations: combinedCandidates.slice(0, 8),
      selectionReason: buildSelectionReason(selectedStation, combinedCandidates, clampedRadius),
      providerStatuses,
      fetchedAt,
    };
  }

  async searchLocations(query: string, now = new Date()): Promise<AirSearchResponse> {
    const fetchedAt = now.toISOString();
    let primaryRes;
    try {
      primaryRes = await this.primary.searchLocations(query, now);
    } catch {
      primaryRes = {
        results: [],
        status: {
          provider: "cpcb_datagov" as const,
          status: "error" as const,
          attribution: "Central Pollution Control Board (CPCB) via data.gov.in",
          message: "Primary CPCB search failed unexpectedly.",
        },
      };
    }

    const providerStatuses: ProviderStatusSummary[] = [primaryRes.status];
    let results: LocationSearchItem[] = [...primaryRes.results];

    if (results.length < 5) {
      try {
        const secondaryRes = await this.secondary.searchLocations(query, now);
        providerStatuses.push(secondaryRes.status);
        results = results.concat(secondaryRes.results);
      } catch {
        providerStatuses.push({
          provider: "openaq",
          status: "error",
          attribution: "OpenAQ API v3",
          message: "Secondary OpenAQ search failed unexpectedly.",
        });
      }
    }

    return {
      query,
      results: results.slice(0, 25),
      providerStatuses,
      fetchedAt,
    };
  }

  async getStationDetail(rawId: string, now = new Date()): Promise<StationDetailResponse | null> {
    const parsed = parseStationId(rawId);
    if (!parsed) return null;

    const provider = parsed.provider === "cpcb_datagov" ? this.primary : this.secondary;
    const res = await provider.getStationById(parsed.providerStationId, now);

    let status: StationDetailResponse["status"] = "ok";
    if (!res.snapshot) {
      status = res.status.status === "ok" ? "not_found" : "unavailable";
    }

    return {
      status,
      snapshot: res.snapshot,
      providerStatus: res.status,
      fetchedAt: now.toISOString(),
    };
  }
}
