import type { IndianAqiCategory, PollutantCode, PollutantReading } from "../../src/types/air.js";

const DOMINANT_TIE_PRIORITY: Record<PollutantCode, number> = {
  pm25: 7,
  pm10: 6,
  no2: 5,
  o3: 4,
  co: 3,
  so2: 2,
  nh3: 1,
  bc: 0,
};

export function classifyIndianAqiCategory(aqi: number): IndianAqiCategory {
  if (aqi <= 50) return "Good";
  if (aqi <= 100) return "Satisfactory";
  if (aqi <= 200) return "Moderate";
  if (aqi <= 300) return "Poor";
  if (aqi <= 400) return "Very Poor";
  return "Severe";
}

export interface DerivedCpcbAqiResult {
  aqi?: number;
  category?: IndianAqiCategory;
  dominantPollutant?: PollutantCode;
  warnings: string[];
}

/**
 * Derives overall Indian National AQI from validated CPCB pollutant sub-indices (`0-500`).
 * Enforces CPCB's rule: minimum 3 distinct pollutants with at least one of PM2.5 or PM10,
 * and requires a valid station observation timestamp.
 */
export function deriveCpcbAqiFromSubIndices(
  readings: PollutantReading[],
  observedAt?: string | null
): DerivedCpcbAqiResult {
  if (!observedAt || Number.isNaN(Date.parse(observedAt))) {
    return {
      warnings: [
        "Overall CPCB AQI withheld because station observation timestamp is missing or invalid.",
      ],
    };
  }

  const subIndices = readings.filter((r) => r.valueKind === "cpcb_sub_index");
  if (subIndices.length === 0) {
    return {
      warnings: ["No valid CPCB pollutant sub-indices available for this station."],
    };
  }

  const distinctPollutants = new Set(subIndices.map((r) => r.pollutant));
  const hasParticulate = distinctPollutants.has("pm25") || distinctPollutants.has("pm10");

  if (distinctPollutants.size < 3 || !hasParticulate) {
    return {
      warnings: [
        "Overall CPCB AQI not computed: minimum 3 valid pollutants including PM2.5 or PM10 are required.",
      ],
    };
  }

  let top = subIndices[0];
  for (const reading of subIndices) {
    if (
      reading.value > top.value ||
      (reading.value === top.value &&
        DOMINANT_TIE_PRIORITY[reading.pollutant] > DOMINANT_TIE_PRIORITY[top.pollutant])
    ) {
      top = reading;
    }
  }

  const aqi = Math.min(500, Math.max(0, Math.round(top.value)));
  return {
    aqi,
    category: classifyIndianAqiCategory(aqi),
    dominantPollutant: top.pollutant,
    warnings: [],
  };
}
