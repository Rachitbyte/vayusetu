import type {
  AirQualitySnapshot,
  Coordinates,
  LocationSearchItem,
  ProviderId,
  ProviderStatusSummary,
} from "../../../src/types/air.js";

export interface ProviderNearbyResult {
  status: ProviderStatusSummary;
  snapshots: AirQualitySnapshot[];
}

export interface ProviderSearchResult {
  status: ProviderStatusSummary;
  results: LocationSearchItem[];
}

export interface ProviderStationResult {
  status: ProviderStatusSummary;
  snapshot: AirQualitySnapshot | null;
}

export interface AirQualityProvider {
  readonly id: ProviderId;
  findNearby(coords: Coordinates, radiusKm: number, now?: Date): Promise<ProviderNearbyResult>;
  searchLocations(query: string, now?: Date): Promise<ProviderSearchResult>;
  getStationById(providerStationId: string, now?: Date): Promise<ProviderStationResult>;
}
