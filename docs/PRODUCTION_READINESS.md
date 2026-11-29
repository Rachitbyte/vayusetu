# VayuSetu (वायुसेतु) — Production Readiness Summary

**Live Production URL:** https://vayusetu2026.vercel.app/  
**Last Verified:** 2026-11-29

## 1. Project Purpose & Target Users

VayuSetu is a bilingual (English + Hindi), privacy-first urban air-quality web assistant designed for Indian households, daily commuters, parents, students, and outdoor workers. Its core goal is converting verified nearby monitoring station observations into practical 10-second daily guidance—without requiring user accounts, collecting medical profiles, storing exact GPS coordinates, or fabricating air-quality numbers when data is unavailable.

## 2. Key Implemented Capabilities

- **4-Step Visual Onboarding (`OnboardingFlow`):** Skippable selection for personal air focus, household group, home equipment (`AC`, `HEPA purifier`, `kitchen exhaust`), and location, stored as non-sensitive UI preferences under `vayusetu_profile_v1` in `localStorage`.
- **10-Second `Today` Dashboard (`TodayView`):** Explicit **Use my location** button (browser Geolocation requested only on click) plus manual city/area search; Haversine matching within `25 km` prioritizing data freshness (`fresh <= 2h`, `delayed 2–6h`, `stale > 6h`), official CPCB source availability, distance, and pollutant completeness, with expandable `AqiScaleBar`, `PollutantBreakdown`, `HealthPrecautionsCard`, nearby station comparison, and `SmartAirPlanner`.
- **Home Air Assistant (`IndoorAirView` + `indoorFocusPlan.ts`):** Separates outdoor AQI context from inside-home air (`indoorAqiMeasured: false`), presents one immediate sentence plus up to 3 equipment-aware home actions, notes explicitly that standard ACs do not filter `PM2.5`, and tucks equipment myths (avoiding ozone generators; houseplant limits) behind collapsed `aria-expanded` panels.
- **Better Choices (`BetterChoicesView` + `choicesFocusPlan.ts`):** Highlights 1 primary choice + 2 practical alternatives distinguishing city-wide emission reduction from personal respiratory exposure—automatically withholding open walking/cycling when outdoor air is unhealthy or unverified—with an optional **Why this choice?** disclosure.
- **Learn & About Data (`LearnView`, `AboutDataDialog`):** Bilingual reference guide for CPCB National AQI categories (`0–500`), all 7 core pollutants labeled explicitly as `CPCB Sub-Index` (never raw `µg/m³`), monitoring limitations, FAQs, and live `/api/health` diagnostics.

## 3. Technology Stack & Architecture

- **Frontend:** React 19 + TypeScript + Vite 8 + Tailwind CSS v4 (responsive SPA across desktop, tablet, and `320px+` phones; light/dark theme tokens; lazy-loaded chunks for `IndoorAirView`, `BetterChoicesView`, `LearnView`, and `hi` dictionary).
- **Backend (Vercel Serverless Functions in `bom1`):** Node.js ESM handlers under `api/*.ts` backed by shared modules in `api/_lib/` (`/api/health`, `/api/air/nearby`, `/api/air/search`, `/api/air/station/[id]`).
- **Asset Caching:** Static hashed assets under `/assets/*` are served with `Cache-Control: public, max-age=31536000, immutable` configured in `vercel.json`.

## 4. Verified Data Sources & Limitations

- **Primary Provider:** Government of India Open Government Data (`data.gov.in`) CPCB real-time resource `3b01bcb8-0b14-4abf-b6f2-c1bfd384ba69`, delivering `0–500` CPCB pollutant sub-indices (`min_value`, `max_value`, `avg_value`) with `+05:30` IST timestamp parsing and `"NA"` handling. Server isolates cache India-wide snapshots (`8m` TTL + `30m` stale-if-error grace + edge `s-maxage=300` on healthy responses).
- **Secondary Provider:** Optional `OpenAQ v3` adapter (`OPENAQ_API_KEY`); cleanly reports `unconfigured` when unset and preserves raw concentration units separate from CPCB AQI when enabled.
- **Honest Limitations:**
  - Smaller Indian towns without a CPCB monitor within `25 km` (verified live on Rishikesh: `status: "limited_data"`, `selectedStation: null`) receive honest unavailable notices rather than fabricated estimates.
  - Station values measure ambient neighborhood air, not roadside micro-environments or indoor room air, and stations do not provide hourly future AQI forecasts.
  - `data.gov.in` `avg_value` rows contain CPCB sub-indices rather than raw `µg/m³` concentrations.
  - No Gemini / AI endpoint is active in production; all recommendations run deterministically in TypeScript.

## 5. Privacy & Security Measures

- **Privacy by Default:** No accounts, no login, no medical profiles, no `sessionStorage`, no tracking cookies, and zero persistent GPS coordinate storage. Outbound and echoed API coordinates round to `3` decimal places (`~110 m`).
- **Security Controls:** API keys (`DATA_GOV_IN_API_KEY`, optional `OPENAQ_API_KEY`) stay strictly server-side in Vercel Environment Variables (`process.env`); zero `VITE_` secrets exist. HTTP headers enforce `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy: no-referrer`, and `Permissions-Policy: camera=(), microphone=(), geolocation=(self)`. API routes enforce input validation and per-IP rate limiting (`60 req/min`), returning sanitized JSON errors without stack traces.

## 6. Known Operational Notes

- `OPENAQ_API_KEY` is optional and currently unconfigured in Vercel production (the secondary adapter reports `unconfigured` cleanly while primary CPCB live data serves requests).
- Rate-limiting (`api/_lib/rateLimit.ts`) and dataset caching (`api/_lib/cache.ts`) are in-memory per serverless isolate paired with Vercel Edge CDN caching (`s-maxage=300`).
