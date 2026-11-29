# VayuSetu — Mistakes, Quirks & Prevention Notes

> **Last Updated:** 2026-11-25 (Phase 0)

This log records bugs, provider quirks, failed approaches, root causes, and prevention rules discovered during development.

## Entries

### 2026-11-28 — Vercel `FUNCTION_INVOCATION_FAILED` due to extensionless ESM imports in `api/`

- **Symptom:** `https://vayusetu2026.vercel.app/` rendered `API Health: Unavailable` in the footer, and `GET /api/health` returned HTTP `500` with `X-Vercel-Error: FUNCTION_INVOCATION_FAILED`.
- **Root Cause:** `package.json` sets `"type": "module"`, while `api/health.ts` and `api/_lib/*` used extensionless relative imports (`./_lib/router`, `./env`) permitted by `moduleResolution: "bundler"`. On Vercel's Node.js ESM runtime, relative imports without `.js` extensions fail module resolution before handler execution (`ERR_MODULE_NOT_FOUND`).
- **Fix:** Switched `tsconfig.api.json` to `"module": "NodeNext"` and `"moduleResolution": "NodeNext"`, and updated all relative imports in `api/` to explicit `.js` extensions (`./_lib/router.js`, `./_lib/vercelAdapter.js`, `./env.js`, `../../src/types/air.js`).
- **Prevention:** Keep `tsconfig.api.json` on `NodeNext` so TypeScript enforces `.js` relative import extensions on every future `api/` endpoint before pushing to Vercel.

### 2026-11-28 — Phase 2 Provider Schema Quirks & Semantic Traps (`data.gov.in` & OpenAQ v3)

- **`data.gov.in` (`3b01bcb8-0b14-4abf-b6f2-c1bfd384ba69`) live field names differ from blog/catalogue names (verified 2026-11-29):** Catalogue metadata maps `name: "pollutant_min" -> id: "min_value"`, `name: "pollutant_max" -> id: "max_value"`, `name: "pollutant_avg" -> id: "avg_value"`. Live JSON records use `min_value`, `max_value`, `avg_value` (all strings), have **no** `id` or `pollutant_unit` property, use `"OZONE"` instead of `"O3"`, and include trailing whitespace on some station names (e.g., `"Dwarka-Sector 8, Delhi - DPCC "`) and underscores in `state` names.
- **`data.gov.in` `"NA"` strings & sub-index semantics (verified 2026-11-29):** `278` of `3,948` live rows had `avg_value: "NA"`. All numeric `avg_value` entries are integer CPCB AQI sub-indices (`0–500`, e.g., `CO` `avg_value = "165"` in Delhi), NOT raw `µg/m³`/`mg/m³` concentrations. Do not mislabel them as concentrations.
- **`data.gov.in` `last_update` has no timezone offset:** Format `"29-11-2026 00:00:00"` is IST (`+05:30`). Parsing with `new Date(...)` on UTC Vercel servers would shift timestamps by 5.5 hours; always parse explicitly as `+05:30`.
- **`data.gov.in` rate-limit headers are unreliable:** Live response returned `x-ratelimit-limit: -1`, `x-ratelimit-remaining: 0` even on `HTTP 200`. Rely on server-side snapshot caching (5–10 min TTL) + request deduplication rather than header math.
- **Vercel default `iad1` region + missing `User-Agent` caused `Unable to reach data.gov.in.` (2026-11-29):** Vercel executed `/api/air/*` in `iad1` (US East) without a `User-Agent` header, and `datagovAdapter.ts` swallowed `fetch` network/TLS `err.cause.code` without logging, while `router.ts` edge-cached failed `200` `/api/air/search` responses (`s-maxage=300`). Pinning Vercel functions to `bom1` (Mumbai, India), sending an explicit `User-Agent`, logging key presence/length + safe error codes server-side, and setting `Cache-Control: no-store` on provider errors resolves both diagnosis and routing.
- **`data.gov.in` lacks coordinate radius search:** Unlike OpenAQ (`coordinates` + `radius<=25000`), `data.gov.in` only filters by `city`/`state`/`station`/`pollutant_id`, so coordinate lookup requires server-side caching + Haversine matching.
- **OpenAQ v3 `/latest` cannot be converted directly into CPCB AQI:** CPCB National AQI mandates 24-hour averages (`PM2.5`, `PM10`, `NO2`, `SO2`, `NH3`, `Pb`), 8-hour averages (`CO`, `O3`), and >= 3 pollutants (including `PM2.5` or `PM10`). Instantaneous/hourly `/latest` readings must be displayed as raw concentrations with units (`µg/m³`), never labeled as Indian AQI.
- **Unauthenticated probe results verified:** `api.data.gov.in` returned HTTP `400` (`Authorization field missing`) and `api.openaq.org/v3` returned HTTP `401` (`Unauthorized`). Multi-city coverage testing remains blocked until `DATA_GOV_IN_API_KEY` and `OPENAQ_API_KEY` are provided.

### 2026-11-29 — Initial Bundle Size Growth (`> 500 kB`) & Modal / Abort Race Prevention (Phase 9)

- **Bundle bloat from eager i18n + views:** Eagerly importing both EN/HI dictionaries and all 4 views pushed `vite build` output to `562.12 kB`. Switching secondary tabs (`IndoorAirView`, `BetterChoicesView`, `LearnView`) to `React.lazy` and dynamically loading `hiDictionary` when `"hi"` is active reduced the initial bundle to `374.32 kB`.
- **Health check abort vs. timeout race:** Canceling an in-flight `/api/health` request during cleanup or retry throws `AbortError` with `controller.signal.aborted === true`. Always distinguish timeout aborts (`timedOut` flag) from manual/cleanup aborts before setting UI error states.

### 2026-11-29 — Stale Onboarding Copy & Asset Cache Headers in Production (Phase 10)

- **Hashed `/assets/*` revalidation:** Without an explicit `/assets/(.*)` header rule in `vercel.json`, Vercel defaulted Vite hashed chunks to `max-age=0, must-revalidate`. Adding `public, max-age=31536000, immutable` for `/assets/(.*)` fixes mobile repeat-visit asset caching while leaving `/` HTML `must-revalidate`.
- **Copy drift in static modal/FAQ dictionaries:** Updating features across phases leaves early Phase 1 `Learn` FAQs and `About Data` bullets describing live features as "planned" or "Phase 1" unless reviewed against the live user journey in validation.

### 2026-11-29 — Duplicate Card Wrapper & Heading Hierarchy in Reused LocationControl (UX Redesign)

- **Nested card / duplicate `<h1>` pitfall:** Reusing `LocationControl` inside both `OnboardingFlow` Step 4 and `TodayView`'s inline change-location drawer created nested bordered cards and multiple `<h1>` elements when left in full-card mode. Adding a `compact` mode prop on `LocationControl` and changing its standalone heading to `<h2>` preserves one semantic `<h1>` per screen and clean card grouping.
