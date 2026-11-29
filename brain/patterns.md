# VayuSetu — Engineering & UI Patterns

> **Last Updated:** 2026-11-25 (Phase 0)

## 1. TypeScript & Validation

- Enable `strict: true`, `noUnusedLocals`, and `noUnusedParameters` in TypeScript.
- Validate all API inputs and external provider payloads at the `api/` serverless boundary. Reject `NaN`, `Infinity`, negative concentrations, invalid coordinates, and malformed timestamps.
- Never overwrite `observedAt` (source timestamp) with `fetchedAt` (retrieval timestamp).
- Keep shared backend helpers inside `api/_lib/` (underscore-prefixed) so Vercel does not deploy helper modules as public Serverless Functions.
- `tsconfig.api.json` uses `"module": "NodeNext"` and `"moduleResolution": "NodeNext"` to match `"type": "module"` in `package.json`. Always use explicit `.js` extensions on relative imports inside `api/` (e.g., `./_lib/router.js`).

## 2. Security & Secrets

- Secrets (`GEMINI_API_KEY`, `DATA_GOV_IN_API_KEY`, `OPENAQ_API_KEY`) live only in Vercel Project Environment Variables / local `.env.local`.
- Never use `VITE_` prefix for any sensitive value.
- Never log raw API keys, exact user coordinates, or full upstream error bodies in production responses.

## 3. UI, Accessibility & Responsiveness

- **No fake placeholders:** Loading states use structural skeletons or explicit loading text—never placeholder AQI numbers (e.g., no `AQI 120` mock).
- **Semantic HTML:** Use `<header>`, `<nav>`, `<main>`, `<footer>`, proper heading hierarchy, and a skip-to-content link.
- **Responsive design:** Mobile-first layout supporting `320px` through `1920px` with zero horizontal overflow and ≥ `44 × 44px` touch targets on interactive controls.
- **Color + Text + Icon:** Never communicate AQI category or warning state by color alone.
- **Bilingual safety:** Keep all critical UI text, warnings, and labels in reviewed dictionaries (`en` / `hi`), with reliable Devanagari font fallback.
- **Decoupled recommendation logic:** Keep deterministic domain rules (such as `src/lib/planner/recommendationEngine.ts`) strictly separate from React UI components; return typed semantic state/variant keys (`PlannerActivityVariantKey`, `TimeOfDayVariantKey`, etc.) resolved at render time via `src/i18n/en.ts` and `src/i18n/hi.ts` so TypeScript enforces full EN/HI coverage.
- **Resilient network & motion boundaries:** Every client `fetch` enforces an explicit timeout + JSON structure check + retry trigger; every modal traps keyboard focus and restores prior focus on close (`AboutDataDialog`); scroll animations respect `prefers-reduced-motion` via `getPreferredScrollBehavior()`.
- **Keep user-facing phase status & source copy current:** Ensure `About Data`, `Learn` FAQs, and `README.md` reflect real deployed behavior (never leaving Phase 1 "Planned" or placeholder messaging live in production).
- **10-Second Rule & Progressive Disclosure:** Surface location/change controls, overall local AQI status, one short condition meaning, data freshness/reliability, and 2–3 prioritized personalized actions above the fold; keep technical pollutant breakdowns, provenance metadata, and multi-section planners inside accessible collapsed panels (`aria-expanded`). Personalization changes ordering/relevance only—never AQI thresholds or indoor vs. outdoor safety boundaries.

## 4. Testing Conventions

- Unit tests live under `tests/unit/` (and/or colocated only when appropriate; prefer `tests/` structure per `master.md`).
- Every deterministic calculation (Haversine, freshness, scoring, AQI breakpoints, rule engine) must have boundary tests.
- Never claim tests pass unless run after the latest edit.
