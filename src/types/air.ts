export type ProviderId = "cpcb_datagov" | "openaq";

export type Freshness = "fresh" | "delayed" | "stale" | "unknown";

export type Confidence = "good_local_match" | "use_with_caution" | "limited_data" | "unavailable";

export type PollutantCode = "pm25" | "pm10" | "no2" | "so2" | "co" | "o3" | "nh3" | "bc";

export interface Coordinates {
  latitude: number;
  longitude: number;
}

export interface PollutantReading {
  pollutant: PollutantCode;
  value: number;
  unit: string;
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
  officialAqiCategory?: string;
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

export interface HealthResponse {
  status: "ok";
  service: "vayusetu";
  version: string;
  environment: string;
  timestamp: string;
}
