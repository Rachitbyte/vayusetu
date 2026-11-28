export type ProviderId = "cpcb_datagov" | "openaq";

export type Freshness = "fresh" | "delayed" | "stale" | "unknown";

export type Confidence = "good_local_match" | "use_with_caution" | "limited_data" | "unavailable";

export type PollutantCode = "pm25" | "pm10" | "no2" | "so2" | "co" | "o3" | "nh3" | "bc";

export type ReadingValueKind = "cpcb_sub_index" | "concentration";

export type IndianAqiCategory =
  "Good" | "Satisfactory" | "Moderate" | "Poor" | "Very Poor" | "Severe";

export interface Coordinates {
  latitude: number;
  longitude: number;
}

export interface PollutantReading {
  pollutant: PollutantCode;
  value: number;
  valueKind: ReadingValueKind;
  unit: string;
  minValue?: number;
  maxValue?: number;
  observedAt: string; // ISO 8601
  averagingPeriod?: string;
  sensorId?: string;
  provider: ProviderId;
}

export interface MonitoringStation {
  id: string;
  name: string;
  city?: string;
  state?: string;
  coordinates: Coordinates;
  provider: ProviderId;
  providerStationId: string;
  operator?: string;
  distanceKm?: number;
}

export interface AirQualitySnapshot {
  station: MonitoringStation;
  officialAqi?: number;
  officialAqiCategory?: IndianAqiCategory;
  aqiSystem?: "india_cpcb" | "us_epa" | "other";
  aqiIsCalculated: boolean;
  dominantPollutant?: PollutantCode;
  pollutants: PollutantReading[];
  observedAt: string;
  fetchedAt: string;
  freshness: Freshness;
  confidence: Confidence;
  sourceLabel: string;
  sourceUrl: string;
  warnings: string[];
}

export type ProviderHealthState = "ok" | "unconfigured" | "rate_limited" | "timeout" | "error";

export interface ProviderStatusSummary {
  provider: ProviderId;
  status: ProviderHealthState;
  cached?: boolean;
  attribution: string;
  message?: string;
}

export interface NearbyAirResponse {
  status: "ok" | "limited_data" | "unavailable";
  query: {
    latitude: number;
    longitude: number;
    maxRadiusKm: number;
  };
  selectedStation: AirQualitySnapshot | null;
  nearbyStations: AirQualitySnapshot[];
  selectionReason: string;
  providerStatuses: ProviderStatusSummary[];
  fetchedAt: string;
}

export interface LocationSearchItem {
  id: string;
  stationName: string;
  city?: string;
  state?: string;
  coordinates: Coordinates;
  provider: ProviderId;
  freshness?: Freshness;
  sourceLabel: string;
}

export interface AirSearchResponse {
  query: string;
  results: LocationSearchItem[];
  providerStatuses: ProviderStatusSummary[];
  fetchedAt: string;
}

export interface StationDetailResponse {
  status: "ok" | "not_found" | "unavailable";
  snapshot: AirQualitySnapshot | null;
  providerStatus: ProviderStatusSummary;
  fetchedAt: string;
}

export interface HealthResponse {
  status: "ok";
  service: "vayusetu";
  version: string;
  environment: string;
  timestamp: string;
}
