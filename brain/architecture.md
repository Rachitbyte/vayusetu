# VayuSetu — Architecture

> **Last Updated:** 2026-11-29 (Phase 10 — Vercel Production Validation)

## 1. High-Level System Architecture

```text
Phone / Tablet / Desktop Browser
          |
          | HTTPS (Security headers + immutable /assets/* cache in vercel.json)
          v
Vercel Edge / Routing (bom1 Serverless + CDN)
   |                         |
   | serves Vite dist/ SPA   | /api/* -> Serverless Functions (api/*.ts)
   v                         v
React + Vite + TS UI    api/_lib/router.ts & Validation
                             |
                 +-----------+------------+
                 |                        |
                 v                        v
             data.gov.in              OpenAQ v3
             CPCB feed                (optional fallback)
```

## 2. Architectural Boundaries

- **Frontend (`src/`):** Pure presentation, state (`useAirLocation`, `usePreferences`), deterministic rule engines (`src/lib/planner/personalizedActions.ts`, `src/lib/planner/recommendationEngine.ts`, `src/lib/indoor/indoorCoachEngine.ts`, `src/lib/indoor/indoorFocusPlan.ts`, `src/lib/choices/choicesEngine.ts`, `src/lib/choices/choicesFocusPlan.ts`), 4-step visual onboarding (`src/components/onboarding/OnboardingFlow.tsx`), 10-second concise `TodayView`, `IndoorAirView`, and `BetterChoicesView` with progressive disclosure (`aria-expanded`), localization dictionaries (`enDictionary` eager + `hiDictionary` lazy-loaded), code-split views (`IndoorAirView`, `BetterChoicesView`, `LearnView` via `React.lazy` + `Suspense`), formatting/a11y helpers (`src/lib/format/airFormat.ts`, `src/lib/a11y/motion.ts`), and client-side `localStorage` preferences/profile/daily checklist. Calls `/api/health`, `/api/air/nearby`, and `/api/air/search` via `src/features/air-data/airApi.ts` with `15s` timeouts, response validation, `3`-decimal (`~110m`) GPS rounding, and `AbortController` cancellation. Never holds API keys, calls external AQI providers/Gemini directly, or persists exact GPS coordinates.
- **Serverless API (`api/*.ts` + `api/_lib/`):** Public endpoints reside in `api/*.ts` (e.g., `api/health.ts`) while shared helpers, adapters, schemas, deterministic rules, and Gemini proxy logic reside in `api/_lib/` (ignored as standalone routes by Vercel so Hobby function limits stay clean).
- **Local Dev Parity (`vite.config.ts`):** `localApiDevPlugin` forwards `/api/*` requests during `npm run dev` to `api/_lib/router.ts` using Vite's `ssrLoadModule`.
- **Shared Contracts (`src/types/`):** Normalized interfaces (`MonitoringStation`, `AirQualitySnapshot`, `PollutantReading`, `HealthResponse`) ensure frontend and backend share identical data shapes.

## 3. API Endpoints (Vercel Serverless + Local Dev Middleware)

- `GET /api/health` (`api/health.ts`) — Service health & app metadata (Phase 0/1)
- `GET /api/air/nearby?lat=&lon=` (`api/air/nearby.ts`) — Nearby station discovery (<=25 km), freshness/distance scoring & normalized snapshots (Phase 3)
- `GET /api/air/search?q=` (`api/air/search.ts`) — Manual city/area/station search (Phase 3)
- `GET /api/air/station/[id]` (`api/air/station/[id].ts`) — Station details & latest observations by `provider:station-id` (Phase 3)
- `POST /api/recommendations/explain` (`api/recommendations/explain.ts`) — Server-side Gemini explanation for validated rules (Phase 7)
- `GET /api/content/aqi-guide` (`api/content/aqi-guide.ts`) — Reviewed static AQI guidance (Phases 5/8)

### Phase 3 Backend Modules (`api/_lib/`)

- `api/_lib/providers/types.ts` — Provider-neutral `AirQualityProvider` interface
- `api/_lib/providers/datagovAdapter.ts` — Primary CPCB/`data.gov.in` adapter (`min_value`/`max_value`/`avg_value` as CPCB sub-indices, `OZONE` -> `o3`, `+05:30` IST parsing, `"NA"` safety)
- `api/_lib/providers/openaqAdapter.ts` — Secondary OpenAQ v3 adapter (returns `unconfigured` cleanly when `OPENAQ_API_KEY` is unset; preserves concentration units separate from CPCB AQI)
- `api/_lib/stationService.ts` — Multi-provider orchestration, freshness-first deterministic ranking, honest `limited_data`/`unavailable` handling
- `api/_lib/cache.ts` & `api/_lib/rateLimit.ts` — TTL + in-flight deduplication + stale-if-error grace cache, and per-IP rate limiting
- `api/_lib/validation.ts`, `api/_lib/distance.ts`, `api/_lib/freshness.ts`, `api/_lib/cpcbAqi.ts` — Strict input/payload validation, Haversine distance, IST parsing, freshness/confidence classification, and CPCB minimum-3-pollutant AQI derivation

## 4. Storage Strategy (v1)

- **Server:** No user database in v1. Transient response caching only (`Cache-Control` / in-memory or edge cache headers where appropriate).
- **Client (`localStorage`):** Only `language`, `theme`, optional non-precise `preferredArea`, non-sensitive `activityPreferences`, and `LocalActionEvent[]`. No exact GPS coordinates persisted by default.
