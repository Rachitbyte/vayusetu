import type { Language } from "../../i18n/types";
import type { IndianAqiCategory, PollutantCode } from "../../types/air";

const POLLUTANT_LABELS: Record<PollutantCode, string> = {
  pm25: "PM2.5",
  pm10: "PM10",
  no2: "NO2",
  so2: "SO2",
  co: "CO",
  o3: "O3",
  nh3: "NH3",
  bc: "BC",
};

export function formatPollutantCode(code: PollutantCode): string {
  return POLLUTANT_LABELS[code] ?? code.toUpperCase();
}

export function formatDistanceKm(distanceKm: number | undefined, lang: Language): string {
  if (distanceKm === undefined || !Number.isFinite(distanceKm)) {
    return "—";
  }
  const rounded = distanceKm < 10 ? distanceKm.toFixed(1) : Math.round(distanceKm).toString();
  return lang === "hi" ? `${rounded} किमी` : `${rounded} km`;
}

export function formatObservedTimestamp(isoString: string, lang: Language): string {
  if (!isoString) return "—";
  const ms = Date.parse(isoString);
  if (Number.isNaN(ms)) return "—";

  try {
    const formatted = new Intl.DateTimeFormat(lang === "hi" ? "hi-IN" : "en-IN", {
      timeZone: "Asia/Kolkata",
      day: "numeric",
      month: "short",
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    }).format(new Date(ms));
    return lang === "hi" ? `${formatted} IST` : `${formatted} IST`;
  } catch {
    return isoString;
  }
}

export const CPCB_CORE_POLLUTANTS: readonly PollutantCode[] = [
  "pm25",
  "pm10",
  "no2",
  "so2",
  "co",
  "o3",
  "nh3",
] as const;

export type CoreCpcbPollutantCode = "pm25" | "pm10" | "no2" | "so2" | "co" | "o3" | "nh3";

export interface CpcbBandMeta {
  category: IndianAqiCategory;
  range: string;
  min: number;
  max: number;
  swatchHex: string;
  segmentClass: string;
}

export const CPCB_AQI_BANDS: readonly CpcbBandMeta[] = [
  {
    category: "Good",
    range: "0–50",
    min: 0,
    max: 50,
    swatchHex: "#15803d",
    segmentClass: "bg-[#16a34a] dark:bg-[#15803d]",
  },
  {
    category: "Satisfactory",
    range: "51–100",
    min: 51,
    max: 100,
    swatchHex: "#65a30d",
    segmentClass: "bg-[#84cc16] dark:bg-[#65a30d]",
  },
  {
    category: "Moderate",
    range: "101–200",
    min: 101,
    max: 200,
    swatchHex: "#ca8a04",
    segmentClass: "bg-[#eab308] dark:bg-[#ca8a04]",
  },
  {
    category: "Poor",
    range: "201–300",
    min: 201,
    max: 300,
    swatchHex: "#ea580c",
    segmentClass: "bg-[#f97316] dark:bg-[#ea580c]",
  },
  {
    category: "Very Poor",
    range: "301–400",
    min: 301,
    max: 400,
    swatchHex: "#dc2626",
    segmentClass: "bg-[#ef4444] dark:bg-[#dc2626]",
  },
  {
    category: "Severe",
    range: "401–500",
    min: 401,
    max: 500,
    swatchHex: "#991b1b",
    segmentClass: "bg-[#b91c1c] dark:bg-[#991b1b]",
  },
] as const;

export function classifySubIndexCategory(value: number): IndianAqiCategory {
  const rounded = Math.round(value);
  if (rounded <= 50) return "Good";
  if (rounded <= 100) return "Satisfactory";
  if (rounded <= 200) return "Moderate";
  if (rounded <= 300) return "Poor";
  if (rounded <= 400) return "Very Poor";
  return "Severe";
}

export function getAqiCategoryBadgeClass(category: IndianAqiCategory | undefined): string {
  switch (category) {
    case "Good":
      return "bg-[#dcfce7] text-[#14532d] border-[#86efac] dark:bg-[#143522] dark:text-[#bbf7d0] dark:border-[#166534]";
    case "Satisfactory":
      return "bg-[#ecfccb] text-[#365314] border-[#bef264] dark:bg-[#243310] dark:text-[#d9f99d] dark:border-[#4d7c0f]";
    case "Moderate":
      return "bg-[#fef9c3] text-[#713f12] border-[#fde047] dark:bg-[#382b0c] dark:text-[#fef08a] dark:border-[#a16207]";
    case "Poor":
      return "bg-[#ffedd5] text-[#7c2d12] border-[#fdba74] dark:bg-[#3b1f0d] dark:text-[#fed7aa] dark:border-[#c2410c]";
    case "Very Poor":
      return "bg-[#fee2e2] text-[#7f1d1d] border-[#fca5a5] dark:bg-[#3b1414] dark:text-[#fecaca] dark:border-[#b91c1c]";
    case "Severe":
      return "bg-[#fecaca] text-[#450a0a] border-[#f87171] dark:bg-[#450d0d] dark:text-[#fecaca] dark:border-[#991b1b]";
    default:
      return "bg-[var(--vs-neutral-bg)] text-[var(--vs-neutral-text)] border-[var(--vs-neutral-border)]";
  }
}
