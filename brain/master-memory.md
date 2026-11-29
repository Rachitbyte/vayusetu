# VayuSetu (वायुसेतु) — Master Memory

> **Product Name:** VayuSetu (वायुसेतु) — supersedes earlier working title `SaansSaathi` in `master.md`
> **Last Updated:** 2026-11-29
> **Current Phase:** Phase 10 complete — awaiting live owner review & Green signal for Phase 11

## 1. Product Purpose & Core Promise

VayuSetu is a bilingual (English + Hindi), location-aware, privacy-first urban air-quality assistant for Indian families, commuters, students, and outdoor workers. It converts verified nearby monitoring data into practical daily decisions ("Given the air quality near me right now, what should I do today?").

## 2. Non-Negotiable Constraints

1. **Real product, no mock data:** Never hardcode sample AQI values, invent stations, or ask Gemini to generate measurements. If live data is unavailable, say so clearly.
2. **One responsive web app:** Desktop, tablet, and phone served from one codebase (no separate native apps).
3. **Explicit user location:** Request browser Geolocation only after user taps **Use my location**; always support manual city/area search.
4. **Trust & provenance over false precision:** Always display station name, distance, source, observation time, freshness (`fresh` / `delayed` / `stale` / `unknown`), and confidence label.
5. **Measurement integrity:** Never label raw pollutant concentrations (`µg/m³`) or US EPA AQI as Indian CPCB AQI.
6. **Bilingual (English + Hindi):** Critical UI labels, AQI categories, and safety guidance live in reviewed translation dictionaries (`src/i18n/en.ts`, `src/i18n/hi.ts`).
7. **Deterministic rules first, Gemini second:** Rules run deterministically in code. Gemini runs server-side only (`POST /api/recommendations/explain`) with strict schema validation and reviewed static fallbacks.
8. **Free-first & privacy by default:** No login, no medical profiles, no exact GPS coordinates stored or logged by default.
9. **Build in phases:** Implement and verify phase by phase; never skip tests or commit secrets.

## 3. Project Status by Phase

- [x] **Phase 0:** Repository & Project Foundation (completed & verified)
- [x] **Phase 1:** Design System & Responsive Shell (completed & verified)
- [x] **Phase 2:** Provider Research & API Verification (`data.gov.in` live-verified across Ahmedabad & 290 Indian cities with sanitized fixtures; OpenAQ v3 spec documented, live test optional/pending `OPENAQ_API_KEY`)
- [x] **Phase 3:** Provider Adapters & Normalized Data Layer (completed & verified live on Vercel `bom1`)
- [x] **Phase 4:** Location Detection & Station Matching (completed & verified)
- [x] **Phase 5:** AQI & Pollutant Interpretation (completed & verified live)
- [x] **Phase 6:** Deterministic Recommendation Engine (completed & verified live APIs)
- [x] **Phase 7:** Indoor Air Coach (completed & verified live)
- [x] **Phase 8:** Better Choices (completed & verified live APIs)
- [x] **Phase 9:** Reliability, Privacy, Security & Accessibility (completed & verified live)
- [x] **Phase 10:** Vercel Production Validation & Real-User Readiness (completed & ready for live owner review)
- [ ] **Phase 11:** Challenge Submission

## 4. Key Commands

- `npm run dev` — Start Vite dev server with local `/api/*` middleware
- `npm run typecheck` — TypeScript check across client, api, and node configs
- `npm run lint` — ESLint check
- `npm run format:check` — Prettier formatting check
- `npm run build` — Build Vite static SPA (`dist/`) for Vercel

## 5. Routine Verification Policy

Per product-owner workflow (updated 2026-11-26):

- Run only `typecheck`, `lint`, `format:check`, and `build` for routine phase verification.
- Skip automated `npm run test` and local Playwright/browser verification unless explicitly requested; the owner tests the live Vercel deployment across desktop, tablet, and mobile devices after each GitHub push.

## 6. Next Steps

Push Phase 10 production validation fixes (`vercel.json` immutable `/assets/*` caching, accurate `Learn` FAQ & `About Data` EN/HI copy, `README.md`, and `docs/PRODUCTION_READINESS.md`) to `main`, verify live on `https://vayusetu2026.vercel.app/`, and await explicit owner Green signal before **Phase 11**.
