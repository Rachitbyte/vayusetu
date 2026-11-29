# VayuSetu (वायुसेतु) — Production Readiness Summary

**Live Production URL:** https://vayusetu2026.vercel.app/
**Validation Date:** 2026-11-29 (Phase 10)

## 1. Project Purpose & Target Users

VayuSetu is a bilingual (English + Hindi), privacy-first urban air-quality web assistant designed for Indian households, daily commuters, parents, students, and outdoor workers. Its core goal is converting verified nearby monitoring station observations into practical daily guidance—without requiring user accounts, collecting medical profiles, storing exact GPS coordinates, or fabricating air-quality numbers when data is unavailable.

## 2. Main Features Implemented (Phases 0–10)

- **Location Detection & Station Matching (`TodayView`):** Explicit **Use my location** button (browser Geolocation requested only on click) plus manual city/area search; Haversine matching within `25 km` prioritizing data freshness (`fresh <= 2h`, `delayed 2–6h`, `stale > 6h`), official CPCB source availability, distance, and pollutant completeness, plus nearby station comparison.
- **CPCB National AQI & Pollutant Interpretation (`AqiScaleBar`, `PollutantBreakdown`, `HealthPrecautionsCard`):** 6-band CPCB National AQI display (`0–500`), dominant pollutant explanation, all 7 CPCB pollutants (`PM2.5`, `PM10`, `NO2`, `SO2`, `CO`, `O3`, `NH3`) labeled explicitly as `CPCB Sub-Index` (never mislabeled as raw `µg/m³` concentrations), explicit `Unavailable (NA)` reporting for missing pollutants, and non-diagnostic CPCB health precautions.
- **Smart Air Day Planner (`SmartAirPlanner` + `recommendationEngine.ts`):** Deterministic daily activity recommendations (6 activities), non-forecast time-of-day routine blocks, low-emission travel habits, and indoor air tips; withholds outdoor `Recommended` statuses when observations are stale (`> 6h`) or official AQI is unavailable.
- **Indoor Air Coach (`IndoorAirView` + `indoorCoachEngine.ts`):** Separates outdoor AQI context from actual inside-home air (`indoorAqiMeasured: false`), deterministic ventilation modes, 6 household pollution source controls, neutral mechanical HEPA/CADR/maintenance guidance (rejecting ozone generators and houseplant purification claims), 5 room-specific guides, and a non-forecast daily routine.
- **Better Choices (`BetterChoicesView` + `choicesEngine.ts`):** Distinguishes city-wide emission reduction from personal exposure safety across 6 commuting alternatives, 7 sustainable habits, 6 cleaner household choices, 6 non-branded consumption principles, and an optional browser-only 5-step daily action checklist (`vayusetu_daily_actions_v1`).
- **Learn & About Data (`LearnView`, `AboutDataDialog`):** Bilingual reference guide for CPCB AQI categories, monitored pollutants, monitoring limitations, FAQs, live backend health status, and retry controls.

## 3. Technology Stack & Architecture

- **Frontend:** React 19 + TypeScript + Vite 8 + Tailwind CSS v4 (single responsive SPA supporting desktop, tablet, and `320px+` mobile; light/dark theme tokens; English + Hindi dictionaries with lazy chunk loading for `IndoorAirView`, `BetterChoicesView`, `LearnView`, and `hiDictionary`).
- **Backend (Vercel Serverless Functions in `bom1`):** Node.js ESM handlers under `api/*.ts` backed by shared modules in `api/_lib/` (`/api/health`, `/api/air/nearby`, `/api/air/search`, `/api/air/station/[id]`).
- **Vite Initial Bundle Footprint:** `dist/assets/index-*.js` at `374.51 kB` (`111.26 kB` gzip) plus lazy chunks for Hindi (`155.59 kB`) and secondary views (`6–17.5 kB` each), with long-lived immutable browser caching for `/assets/*`.

## 4. Verified Data Sources & Limitations

- **Primary Provider:** Government of India Open Government Data (`data.gov.in`) CPCB real-time resource `3b01bcb8-0b14-4abf-b6f2-c1bfd384ba69`, delivering `0–500` CPCB pollutant sub-indices (`min_value`, `max_value`, `avg_value`) with `+05:30` IST timestamp parsing and `"NA"` handling. Server isolates cache India-wide snapshots (`8m` TTL + `30m` stale-if-error grace + edge `s-maxage=300` on healthy responses).
- **Secondary Provider:** Optional `OpenAQ v3` adapter (`OPENAQ_API_KEY`); cleanly reports `unconfigured` when no key is set and preserves raw concentration units separate from CPCB AQI when enabled.
- **Honest Limitations:**
  - Smaller Indian towns without a CPCB monitor within `25 km` (verified live on Rishikesh: `status: "limited_data"`, `selectedStation: null`) receive honest unavailable notices rather than fabricated estimates.
  - Station values measure ambient neighborhood air, not roadside micro-environments or indoor room air, and stations do not provide hourly future AQI forecasts.
  - `data.gov.in` `avg_value` rows contain CPCB sub-indices rather than raw µg/m³ concentrations.
  - No Gemini / AI endpoint is active in production; all recommendations run via deterministic TypeScript rules.

## 5. Privacy & Security Measures

- **Privacy by Default:** No accounts, no login, no medical profiles, no `sessionStorage`, no tracking cookies, and zero persistent GPS coordinate storage. Outbound and echoed API coordinates round to `3` decimal places (`~110 m`). Only non-sensitive preferences (`language`, `theme`) and optional today-only daily checklist ticks stay in `localStorage`.
- **Security Controls:** API keys (`DATA_GOV_IN_API_KEY`, optional `OPENAQ_API_KEY`) stay strictly server-side in Vercel Environment Variables (`process.env`); zero `VITE_` secrets exist. HTTP headers enforce `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy: no-referrer`, and `Permissions-Policy: camera=(), microphone=(), geolocation=(self)`. All API inputs are validated and rate-limited (`60 req/min` per IP), returning sanitized JSON errors without stack traces.

## 6. Known Limitations & Future Improvements

- `OPENAQ_API_KEY` is not currently configured in Vercel production (secondary adapter stays cleanly `unconfigured`).
- Rate-limiting (`api/_lib/rateLimit.ts`) and dataset caching (`api/_lib/cache.ts`) are per-serverless-isolate in-memory structures paired with Vercel Edge caching rather than a distributed store.
- Live screen-reader walkthroughs and real-device GPS permission testing depend on manual device verification.
- Future scope: Optional server-side plain-language explanation endpoint (`POST /api/recommendations/explain`) once reviewed and enabled cleanly in Phase 11/post-MVP.
