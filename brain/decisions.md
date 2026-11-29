# VayuSetu — Architecture & Product Decisions

> **Last Updated:** 2026-11-25 (Phase 0)

## 2026-11-25 — Naming: VayuSetu (वायुसेतु)

- **Decision:** Use **VayuSetu (वायुसेतु)** as the official product name across the repository, UI, and documentation, replacing the working title `SaansSaathi` used in `master.md`.
- **Reason:** Confirmed by product owner at project kickoff. `master.md` remains preserved as the original blueprint reference.

## 2026-11-25 — Frontend & Hosting Stack: React + Vite + TS + Tailwind + Cloudflare Workers

- **Decision:** Use React + Vite + TypeScript + Tailwind CSS, served alongside `/api/*` routes from a single Cloudflare Worker (`@cloudflare/vite-plugin` + `wrangler.jsonc`).
- **Alternatives Considered:** Next.js / Vercel Hobby; separate Express/Node backend.
- **Reason:** App is an interactive dashboard that does not require SSR. Cloudflare Workers provides a single free-first deployment surface for static assets and protected API handlers, avoids Vercel Hobby's non-commercial restriction, and avoids beta Next.js adapter layers (`vinext`).

## 2026-11-25 — No Database in v1

- **Decision:** Store user preferences and action log solely in browser `localStorage`; omit a server database in MVP.
- **Reason:** No accounts or login in v1; reduces privacy surface, operational complexity, and free-tier constraints. Cloudflare D1 remains a clean future upgrade path if cross-device sync is ever needed.

## 2026-11-25 — No Mock AQI Data in Phase 0 Shell

- **Decision:** Phase 0 renders an honest foundation shell stating that live monitoring integration is pending (Phases 2–4), with a live `/api/health` status check.
- **Reason:** Enforces the non-negotiable rule against hardcoded or fabricated air-quality readings from day one.

## 2026-11-26 — Responsive Navigation & Typography System (Phase 1)

- **Decision:** Use a three-tier responsive header/navigation pattern: compact top bar + fixed 4-tab bottom bar on phones (`<768px`), top bar + dedicated horizontal nav strip on tablets (`768px–1023px`), and single-row inline header on desktop (`1024px+`). Load `Inter` + `Noto Sans Devanagari` with system fallbacks and CSS custom properties (`--vs-*`) for light/dark themes.
- **Reason:** Prevents header crowding at `320px` and `768px` even with longer Hindi (`हिन्दी`) labels, preserves `≥44px` touch targets, and keeps primary location controls visible above the fold on mobile.

## 2026-11-26 — Render Web Service Deployment & Device-First Verification Workflow

- **Decision:** Add a zero-dependency Node.js server adapter (`server/index.ts` + `render.yaml`) that serves `dist/client/` static assets and routes `/api/*` directly to `handleRequest()` in `worker/index.ts`. Shift routine phase checks to `typecheck`, `lint`, `format:check`, and `build`, with the owner testing live deployments on real devices after each GitHub push.
- **Reason:** Keep server-side `/api/*` proxies for secret API keys while letting the owner test real deployments on devices.

## 2026-11-26 — Switch Deployment Platform to Vercel (Vite SPA + Serverless Functions)

- **Decision:** Migrate from Cloudflare Workers / Render to **Vercel** (`vercel.json` + `api/*.ts` serverless routes + `api/_lib/` shared server modules), removing `@cloudflare/vite-plugin`, `@cloudflare/workers-types`, `wrangler`, `wrangler.jsonc`, and Render-specific adapters.
- **Alternatives Considered:** Keeping Cloudflare Workers alongside Vercel; keeping Render Web Service.
- **Reason:** Requested explicitly by the product owner after Cloudflare `npm ci` / deployment friction. Putting shared server logic in `api/_lib/` keeps all API keys server-side via `process.env`, uses pure Web `Request`/`Response` contracts via `vercelAdapter.ts`, avoids extra Vercel function slots, and removes heavy `workerd` dependencies so builds on Vercel are fast and clean. (Note: Vercel Hobby plan non-commercial terms still require review before any commercial public launch.)

## 2026-11-28 — Phase 2 Provider Strategy & Measurement Semantics

- **Decision:**
  1. **Primary (`cpcb_datagov`):** Use `https://api.data.gov.in/resource/3b01bcb8-0b14-4abf-b6f2-c1bfd384ba69` (`api-key` query param, `format=json`). Because this resource has no lat/lon radius filter and returns one row per pollutant per station, cache the grouped Indian station snapshot server-side (5–10 min TTL) and perform Haversine distance matching in `api/_lib/`.
  2. **Secondary (`openaq`):** Use `https://api.openaq.org/v3` (`X-API-Key` header) via `/v3/locations?coordinates={lat},{lon}&radius=25000` + `/v3/locations/{id}/latest` for fallback coverage and station comparison, keeping provenance and license attribution separate.
  3. **Strict AQI vs. Concentration Rule:** OpenAQ `/latest` readings are raw pollutant concentrations, not official CPCB AQI. Never label single-hour OpenAQ readings as CPCB AQI; display concentrations with units unless validated CPCB 24-hr/8-hr averaging and the minimum-3-pollutants rule (including `PM2.5` or `PM10`) are met.
- **Pending Live Verification:** Neither `DATA_GOV_IN_API_KEY` nor `OPENAQ_API_KEY` is configured locally yet (unauthenticated probes returned `400` and `401` respectively). Before writing Phase 3 adapters, live authenticated responses across dense metros and sparse Indian towns must be inspected to confirm `data.gov.in` `pollutant_avg` semantics (sub-index vs. raw concentration), pagination limits, and real station coverage.

## 2026-11-29 — Live `data.gov.in` Verification & Exact Field/AQI Semantics (Phase 2)

- **Verified Endpoint & Resource ID:** `GET https://api.data.gov.in/resource/3b01bcb8-0b14-4abf-b6f2-c1bfd384ba69?api-key=<KEY>&format=json&limit=5000&offset=0` returned `HTTP 200`, `total: 3948` records covering `30` states/UTs, `290` cities, and `564` stations in a single request (`updated_date: 2026-11-28T19:02:33Z`).
- **Actual Live Record Keys:** `country`, `state`, `city`, `station`, `last_update`, `latitude`, `longitude`, `pollutant_id`, `min_value`, `max_value`, `avg_value` (all numeric values arrive as strings; no `id` or `pollutant_unit` field is present in live records).
- **Verified `avg_value` Meaning (CPCB Sub-Index, NOT Raw Concentration):** Across all 3,948 live records (`3,670` numeric, `278` `"NA"`), `avg_value` contains integer values (`decimals: 0`, `maxAvg: 417`, `gt500: 0`). Notably, `CO` reported `avg_value: "165"` in Delhi (Dwarka-Sector 8) and `"78"` in Ahmedabad (Gyaspur)—impossible as raw `mg/m³`, proving `avg_value` is each pollutant's **CPCB AQI sub-index (`0–500`)**.
- **Phase 3/5 Calculation & Display Rule:**
  1. Never display `data.gov.in` `avg_value` as raw `µg/m³` or `mg/m³` concentration; label it explicitly as **CPCB pollutant sub-index (`0–500`)**.
  2. Derive station CPCB AQI deterministically as `max(valid avg_value)` and dominant pollutant as its `pollutant_id` **only** when a station has `>= 3` valid (non-`"NA"`) pollutants including at least one of `PM2.5` or `PM10`.
  3. Parse `last_update` (`DD-MM-YYYY HH:MM:SS`) explicitly as **IST (`+05:30`)** so Vercel UTC servers do not miscompute freshness.
  4. Trim whitespace from `station`/`city`/`state` strings and normalize underscores in `state`.
- **Verified Multi-City Coverage Snapshot (`29-11-2026 00:00:00` IST):** Ahmedabad (`8` stations / `56` rows), Delhi (`406` rows), Bengaluru (`8` stations / `56` rows), Patna (`6` stations / `42` rows), Agartala (`1` station / `7` rows), Leh (`1` station / `7` rows), Rishikesh (`0` rows — confirms sparse/unmonitored towns return empty sets and require honest Haversine radius / limited-data handling).
- **Sanitized Fixtures Saved:** `tests/fixtures/datagov-schema-meta.json`, `tests/fixtures/datagov-ahmedabad.json`, `tests/fixtures/datagov-multi-city.json` (API key stripped).

## 2026-11-29 — Phase 3 Provider Adapters, Caching & API Contracts

- **Decision:** Implement `DataGovCpcbProvider` as primary (`cpcb_datagov`) and `OpenAqProvider` as optional secondary (`openaq`, returning `unconfigured` when `OPENAQ_API_KEY` is absent) behind `AirQualityProvider`, exposed via `/api/air/nearby`, `/api/air/search`, and `/api/air/station/[id]`.
- **Caching & Resilience:** Cache the India-wide `data.gov.in` snapshot in-isolate for `8 minutes` with in-flight promise deduplication and a `30-minute` stale-if-error grace window, paired with Vercel edge caching (`Cache-Control: public, s-maxage=300, stale-while-revalidate=300`) and `60 req/min` per-IP rate limiting.
- **Measurement Integrity:** Tag `data.gov.in` readings with `valueKind: "cpcb_sub_index"` (`unit: "CPCB Sub-Index"`) and OpenAQ readings with `valueKind: "concentration"`, never averaging or mixing the two systems. Only derive overall `india_cpcb` station AQI when `>= 3` valid pollutants including `PM2.5` or `PM10` are present.

## 2026-11-29 — Phase 4 Frontend Location & Station Matching

- **Decision:** Keep browser geolocation coordinates strictly in ephemeral React state (`useAirLocation`) and never write raw `latitude`/`longitude` to `localStorage`. On manual station selection from `/api/air/search`, query `/api/air/nearby` with the selected station's coordinates so the user also sees nearby alternative monitors within `25 km` and can switch between them.
- **Reason:** Satisfies privacy-by-default rules (`master.md` §1.7 & §5.2) while preserving `Refresh`, `AbortController` request cancellation, and cross-tab station persistence during the current browser session.

## 2026-11-29 — Phase 5 CPCB AQI Hardening & Pollutant Interpretation

- **Backend AQI Calculation Audit (`cpcbAqi.ts` & `datagovAdapter.ts`):**
  1. Require a valid observation timestamp (`observedAt`) before deriving overall AQI so undated readings never produce an unverified headline score.
  2. Filter out station pollutant rows whose `last_update` lags more than `6 hours` behind the station's newest observation timestamp before applying the `>= 3` pollutants (including `PM2.5` or `PM10`) CPCB rule.
  3. Apply a deterministic health-impact tie-break (`PM2.5 > PM10 > NO2 > O3 > CO > SO2 > NH3`) when two sub-indices share the maximum value.
- **UI Interpretation (`AqiScaleBar`, `PollutantBreakdown`, `HealthPrecautionsCard`):**
  1. Display the 6 CPCB National AQI bands (`Good`, `Satisfactory`, `Moderately Polluted`, `Poor`, `Very Poor`, `Severe`) while keeping the internal API literal `"Moderate"` backward-compatible.
  2. Render all 7 CPCB pollutants (`PM2.5`, `PM10`, `NO2`, `SO2`, `CO`, `O3`, `NH3`) explicitly—distinguishing `CPCB Sub-Index (0–500)` from raw concentrations and showing `Unavailable (NA)` for missing pollutants rather than hiding them.
  3. Show CPCB category health precautions strictly as non-diagnostic public-health guidance paired with stale-data (`> 6h`), missing-AQI, medical, and outdoor-vs-indoor caveats.

## 2026-11-29 — Phase 6 Smart Air Day Planner (Deterministic Recommendation Engine)

- **Decision:** Implement `buildDailyPlannerPlan(snapshot)` in `src/lib/planner/recommendationEngine.ts` (typed via `src/types/planner.ts`) purely deterministically from verified CPCB AQI categories, pollutant sub-indices, dominant pollutant, and freshness — keeping recommendation rules decoupled from React components and bilingual dictionaries (`src/i18n/en.ts`, `src/i18n/hi.ts`).
- **Safety & Anti-Fabrication Rules:**
  1. Never emit `"recommended"` outdoors or treat missing/stale (`> 6h`) AQI as clean air; downgrade stale outdoor items to `"caution"` (preserving `"avoid"` when last reported AQI was `Poor`/`Very Poor`/`Severe`).
  2. When overall CPCB AQI is unavailable (`< 3` synchronized pollutants or missing `PM2.5`/`PM10`), withhold personalized band claims and inspect individual sub-indices conservatively (escalating to `"caution"` if any reported sub-index exceeds `200`).
  3. Time-of-day blocks (`Morning`, `Afternoon`, `Evening`, `Night`) explicitly explain that monitoring stations do not provide hourly forecasts and never claim a future hour has cleaner air without time-specific data.
  4. Travel options avoid unverified percentage reduction claims; indoor air guidance promotes appropriate HEPA maintenance and smoke/combustion avoidance while explicitly rejecting ozone generators and houseplant air-cleaning myths.

## 2026-11-29 — Phase 7 Indoor Air Coach (Contextual Deterministic Engine & Views)

- **Decision:** Implement `buildIndoorCoachPlan(snapshot)` in `src/lib/indoor/indoorCoachEngine.ts` (typed via `src/types/indoor.ts`) and modular views under `src/components/indoor/`, passing `airLocation.activeSnapshot` from `App.tsx` into `IndoorAirView.tsx`.
- **Measurement & Safety Rules:**
  1. Explicitly keep `indoorAqiMeasured: false` — never infer, estimate, or display an "indoor AQI" number from outdoor monitoring stations; outdoor AQI is used solely as ventilation/dilution context.
  2. Expose 4 explicit deterministic ventilation modes (`open_cross_ventilate`, `cautious_selective`, `keep_closed_vent_cooking`, `uncertain_stale_or_missing`), ensuring missing or `> 6h` stale outdoor data defaults conservatively (while preserving closed-window caution if last reported outdoor air was `Poor`/`Very Poor`/`Severe`).
  3. Cover all 6 household pollution sources, neutral mechanical HEPA/CADR/maintenance guidance (rejecting ozone generators and houseplant cleaning myths), all 5 room guides (`living_room`, `bedroom`, `kitchen`, `children_room`, `work_study`), and a 5-part general household routine with zero hourly air-quality forecasts.

## 2026-11-29 — Phase 8 Better Choices (Emission Reduction vs. Personal Exposure Engine)

- **Decision:** Implement `buildBetterChoicesPlan(snapshot)` in `src/lib/choices/choicesEngine.ts` (typed via `src/types/choices.ts`) composing `buildDailyPlannerPlan(snapshot)` so Personalized Recommendations and Cleaner Commuting align seamlessly with live CPCB AQI, dominant pollutant (`PM2.5`/`PM10`), freshness, and Smart Air Day Planner priorities.
- **Safety & Anti-Fabrication Rules:**
  1. Never conflate community emission reduction with personal exposure safety: open-air walking (`walk_short`) and cycling (`cycle_practical`) switch to `"avoid"` during `Poor`–`Severe` outdoor air (or when an individual sub-index exceeds `200`) and `"unverified"` when station data is stale or unavailable.
  2. Never invent emission-reduction percentages, never recommend commercial product brands, and avoid unsupported claims about individual cleaning products or indoor sprays.
  3. Everyday Action Plan (`Morning`, `During commuting`, `At work or school`, `At home`, `Evening`) stores optional today-only completion state strictly in browser `localStorage` (`vayusetu_daily_actions_v1`) with zero accounts or GPS history.

## 2026-11-29 — Phase 9 Hardening (Reliability, Privacy, Security, Accessibility & Code Splitting)

- **Reliability & Provider Fault Tolerance:**
  - `src/features/air-data/airApi.ts` adds `15s` timeouts (`AbortController`), runtime payload shape checks, and error typing (`rate_limited`, `invalid_input`, `service_unavailable`, `network`); `src/app/App.tsx` adds a `10s` timeout and retry support on `/api/health`.
  - `useAirLocation.ts` tracks failed actions (`retryLastAction`) so `LocationControl` and `TodayView` expose inline **Retry** buttons across GPS timeouts/unavailable states, failed searches, and failed refreshes.
  - `api/_lib/stationService.ts` wraps primary and secondary provider calls in isolated `try/catch` guards so one throwing provider never blocks the fallback provider.
- **Privacy & Security:**
  - Outbound GPS coordinates in `airApi.ts` and echoed `query` coordinates in `stationService.ts` round to `3` decimals (`~110m`); no coordinates or personal fields are written to `localStorage`, `sessionStorage`, cookies, or server logs.
  - `vercel.json` sets `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy: no-referrer`, and `Permissions-Policy: camera=(), microphone=(), geolocation=(self)`.
  - `api/_lib/rateLimit.ts` prioritizes `x-vercel-forwarded-for` -> `x-real-ip` -> `x-forwarded-for`; `validation.ts` enforces length caps on coordinate strings (`<= 24` chars).
- **Accessibility & Performance:**
  - `AboutDataDialog.tsx` implements full keyboard `Tab`/`Shift+Tab` focus trapping, focus restoration on close, and body scroll lock.
  - Interactive mobile controls meet `44px` minimum height; `getPreferredScrollBehavior()` enforces reduced-motion compliance.
  - Lazy-loading `IndoorAirView`, `BetterChoicesView`, `LearnView`, and `hiDictionary` (`React.lazy` + `Suspense`) reduced the initial `dist/assets/index-*.js` chunk from `562.12 kB` (`144.39 kB` gzip) to `374.32 kB` (`111.18 kB` gzip) cleanly eliminating Vite's bundle size warning.
- **Known Limitations:** Live interactive device verification (screen readers, real GPS prompts, Hindi chunk transition on slow 3G, and desktop/tablet/mobile light/dark visuals) relies on manual live-site verification because automated test suites are disabled in Phase 9.

## 2026-11-29 — Phase 10 Vercel Production Validation & Real-User Readiness

- **Findings from Live Production Validation (`https://vayusetu2026.vercel.app/`):**
  1. Verified live CPCB `data.gov.in` responses across multiple bands and conditions: Ahmedabad (`84 Satisfactory`, `fresh`), Delhi (`279 Poor`, `fresh`), Bengaluru (`132 Moderately Polluted`, `fresh`), and sparse/unmonitored town Rishikesh (`limited_data`, `selectedStation: null`), plus `/api/air/search`, `/api/air/station/[id]`, `/api/health`, and SPA deep-link rewrites (`/today` -> HTML `200`).
  2. Detected that `/assets/*.js` and `/assets/*.css` were served with `cache-control: public, max-age=0, must-revalidate`. Added explicit `public, max-age=31536000, immutable` header rule for `/assets/(.*)` in `vercel.json` so mobile revisits do not re-download hashed chunks.
  3. Found and corrected obsolete Phase 1/7 wording inside `Learn` FAQs (`faq-why-no-number`, `faq-gemini`) and `About Data` (`aboutModal.points`) in both `en.ts` and `hi.ts`, aligned `README.md`, and published factual `docs/PRODUCTION_READINESS.md`.
- **Known Limitations Verified:** `OPENAQ_API_KEY` is unconfigured in production (`openaq: unconfigured`), caching/rate-limiting remain in-memory per serverless isolate paired with Vercel Edge CDN headers, and interactive device UX/accessibility inspection awaits manual live review prior to Phase 11.

## 2026-11-29 — UX Redesign: The 10-Second Rule & Visual Onboarding Flow

- **Decision:** Redesign the initial homepage (`TodayView.tsx`) and introduce a zero-typing 4-screen onboarding wizard (`OnboardingFlow.tsx`) persisted cleanly under `vayusetu_profile_v1` in `localStorage` via `usePreferences.ts`.
- **Onboarding Design (Screens 1–4):**
  1. Multi-select focus (`indoor_home`, `outdoor_exercise`, `daily_commute`, `family_children`, `outdoor_work`, `local_awareness`), single-select household scope (`just_me`, `family_and_me`, `children`, `older_adults`, `everyone`), multi-select home equipment (`ac`, `purifier`, `kitchen_exhaust`, `none`, `not_sure`), and Screen 4 Location (`Use my location` button + manual city search).
  2. Steps 1–3 are optional/skippable and re-editable anytime via the **Preferences** control; exact GPS coordinates remain strictly in memory (`useAirLocation`) and are never written to `localStorage`.
- **10-Second Dashboard & Personalization Rules (`src/lib/planner/personalizedActions.ts`):**
  - Displays compact location bar, simple CPCB AQI status, one-sentence condition explanation, freshness/confidence indicators, main pollutant chip, and top **2–3 personalized action cards** (`buildConciseDashboardPlan`) ordered deterministically by onboarding choices + live CPCB conditions.
  - Moves pollutant breakdown (`AqiScaleBar`, `PollutantBreakdown`, `HealthPrecautionsCard`), full station provenance/comparison, and recommendation rationale + `SmartAirPlanner` behind accessible progressive-disclosure toggles (`aria-expanded`), while keeping `Indoor Air`, `Better Choices`, and `Learn` as clean supporting destinations.
  - Explicitly notes that ordinary ACs do not remove `PM2.5` and never treats outdoor station AQI as indoor air quality.

## 2026-11-29 — UX Refinement: 10-Second Indoor Air & Better Choices

- **Decision:** Apply the **10-Second Rule** to `IndoorAirView.tsx` (backed by `src/lib/indoor/indoorFocusPlan.ts`) and `BetterChoicesView.tsx` (backed by `src/lib/choices/choicesFocusPlan.ts`), wiring `profile` from `App.tsx` while keeping `indoor.coach` and `choices` engine safety guarantees intact.
- **Indoor Air (`IndoorAirView.tsx`):**
  1. Leads with one clear, simple action sentence based on verified outdoor CPCB air (`open_when_comfortable`, `cautious_selective`, `keep_closed_vent_cooking`) or conservative unverified guidance, plus an explicit boundary badge stating that outdoor stations do not measure indoor air.
  2. Displays at most **3 priority home actions** (windows, purifier maintenance, kitchen exhaust, AC recirculation, damp-dusting/source control) prioritized from `profile.homeEquipment` and household care.
  3. Places background rationale (**"Why this matters"**) and technical equipment limits/myths (**"Learn more"**, explicitly noting standard ACs do not filter `PM2.5`, advising against ozone-generating air cleaners, and clarifying indoor plants do not meaningfully purify room air) behind collapsed-by-default `aria-expanded` toggles.
- **Better Choices (`BetterChoicesView.tsx`):**
  1. Shows **1 primary choice + 2 alternatives** separated cleanly between community emission reduction and personal respiratory exposure safety.
  2. Suppresses outdoor walking/cycling recommendations whenever outdoor air is poor (`Poor`–`Severe` or individual sub-index `> 200`) or unverified (`stale_or_missing`), without inventing emission percentages or brand recommendations.
  3. Places emission-vs-exposure context and concise daily habits inside a single collapsed-by-default **"Why this choice?"** disclosure.
