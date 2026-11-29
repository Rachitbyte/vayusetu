# VayuSetu (वायुसेतु)

A bilingual (**English + हिन्दी**), privacy-first urban air-quality web application for Indian families, commuters, and communities.

**Live Production URL:** https://vayusetu2026.vercel.app/

## What Problem VayuSetu Solves

Public air-quality portals often surface dense pollutant tables, inconsistent scales, or generic scores without telling people what to actually do right now. VayuSetu solves this with a **10-second action-first experience**: it translates verified nearby CPCB monitoring data into 2–3 clear daily, indoor, and low-emission decisions—while remaining transparent when stations are missing, delayed, or stale (`> 6 hours`).

## Key Features & User Benefits

- **Optional 4-Step Personalization (`OnboardingFlow`):** Quick visual setup for priorities, household members, home equipment (`AC`, `HEPA purifier`, `kitchen exhaust`), and location—fully skippable and editable anytime without an account.
- **10-Second `Today` Dashboard (`TodayView`):**
  - Explicit **Use my location** button (requests browser GPS only when clicked) alongside instant city/area/station search and `<= 25 km` Haversine matching.
  - Prominent official **CPCB National AQI (`0–500`)** status, one-sentence summary, station provenance (name, distance, observation timestamp in IST, freshness, and confidence), and up to **3 tailored action cards**.
  - Collapsible technical breakdowns (`AqiScaleBar`, `PollutantBreakdown`, `HealthPrecautionsCard`, nearby station comparison, and `SmartAirPlanner`) kept out of the way until needed.
- **Home Air Assistant (`IndoorAirView`):** Delivers one immediate home summary sentence and up to **3 personalized home actions** (windows/ventilation, kitchen exhaust, purifier operation, indoor AC recirculation, smoke & damp-dusting control), explicitly separating outdoor monitoring from indoor air and noting that standard ACs do not filter `PM2.5`.
- **Better Choices (`BetterChoicesView`):** Highlights **1 primary daily choice + 2 practical alternatives** that distinguish city emission reduction from personal respiratory exposure—never advising open walking or cycling when outdoor air is unhealthy or unverified.
- **Learn & Indian AQI Guide (`LearnView`):** Bilingual reference for all 6 CPCB AQI bands, 7 monitored pollutants (`PM2.5`, `PM10`, `NO2`, `SO2`, `CO`, `O3`, `NH3`), monitoring caveats, FAQs, and non-diagnostic health disclaimers.
- **Bilingual, Accessible & Responsive:** Full English and lazy-loaded Hindi (`हिन्दी`) UI, light/dark themes, reduced-motion compliance, keyboard-trapped modals, and responsive navigation across mobile (`320px+`), tablet, and desktop.

## Technology Stack & Architecture

- **Frontend (`src/`):** React 19, TypeScript, Tailwind CSS v4, Vite 8 (code-split views via `React.lazy`, deterministic rule engines in `src/lib/`, `localStorage` used strictly for non-sensitive UI preferences and optional daily checklist state).
- **Backend API & Hosting (`api/` & `vercel.json`):** Static Vite SPA (`dist/`) served alongside Vercel Node.js Serverless Functions in region `bom1` (Mumbai, India):
  - `GET /api/health` — Service health & runtime metadata
  - `GET /api/air/nearby?lat=&lon=` — Nearby station discovery (`<= 25 km`), freshness-first ranking & CPCB AQI derivation
  - `GET /api/air/search?q=` — City, area, and station search across monitored Indian stations
  - `GET /api/air/station/[id]` — Individual station detail & latest observations
- **Deterministic Guidance First:** All daily, indoor, and better-choices guidance runs deterministically in TypeScript from verified station metrics; no AI model guesses air-quality scores or hourly forecasts.

## Data Sources & Integrity Rules

- **Primary Provider (`cpcb_datagov`):** Government of India Open Government Data (`data.gov.in`) CPCB real-time resource (`3b01bcb8-0b14-4abf-b6f2-c1bfd384ba69`), delivering `0–500` pollutant sub-indices (`min_value`, `max_value`, `avg_value`) parsed in IST (`+05:30`). Overall CPCB AQI is derived only when at least 3 valid pollutants (including `PM2.5` or `PM10`) are synchronized.
- **Secondary Fallback (`openaq`):** Optional OpenAQ v3 adapter (`OPENAQ_API_KEY`), cleanly marked `unconfigured` when omitted and strictly separated with raw concentration units (`µg/m³`) rather than mixing scales with CPCB AQI.
- **Zero Fabricated Data & Privacy by Default:** Missing or stale (`> 6h`) stations show explicit notices instead of placeholder values. Outbound GPS coordinates are rounded to `~110 m` (`3` decimals) in memory and are never persisted to storage or committed to logs.

## Running Locally

```bash
npm install
cp .env.example .env.local
npm run dev
```

Set server-side API keys inside `.env.local` (never commit `.env` or `.env.local`, and never prefix secret keys with `VITE_`).

### Verification Scripts

```bash
npm run typecheck
npm run lint
npm run format:check
npm run build
```

## Environment Variables (Names Only)

Configure these in `.env.local` for local development or **Vercel Dashboard → Project → Settings → Environment Variables** for production:

| Variable Name         | Purpose                                                               | Required        |
| --------------------- | --------------------------------------------------------------------- | --------------- |
| `DATA_GOV_IN_API_KEY` | Primary live CPCB station feed (`data.gov.in`)                        | Yes (live data) |
| `OPENAQ_API_KEY`      | Optional secondary OpenAQ v3 raw-concentration fallback               | No              |
| `APP_ENV`             | Runtime environment label (`development`, `preview`, or `production`) | No              |
| `GEMINI_API_KEY`      | Optional reserved key (currently inactive; guidance is deterministic) | No              |
| `GEMINI_MODEL`        | Optional reserved model identifier (currently inactive)               | No              |

## Repository Structure

```text
api/               Vercel Serverless API handlers and shared data/cache/CPCB modules (`api/_lib/`)
brain/             Project memory, architecture decisions, and verified engineering notes
docs/              Production readiness summary and verified limitations
public/            Static public assets (`favicon.svg`)
src/               React + TypeScript SPA (`app/`, `components/`, `features/`, `i18n/`, `lib/`, `types/`)
tests/             Unit tests and sanitized provider response fixtures (no secrets)
vercel.json        Vercel build, SPA rewrites, Mumbai region (`bom1`), cache & security headers
```

## Further Documentation

- [docs/PRODUCTION_READINESS.md](./docs/PRODUCTION_READINESS.md) — Verified production validation summary, security controls, and known limitations
- [master.md](./master.md) — Original product blueprint and safety principles
