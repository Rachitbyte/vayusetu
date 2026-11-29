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
