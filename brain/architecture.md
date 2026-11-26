# VayuSetu — Architecture

> **Last Updated:** 2026-11-26 (Phase 1 — Vercel Deployment Architecture)

## 1. High-Level System Architecture

```text
Phone / Tablet / Desktop Browser
          |
          | HTTPS
          v
Vercel Edge / Routing (vercel.json)
   |                         |
   | serves Vite dist/ SPA   | /api/* -> Serverless Functions (api/*.ts)
   v                         v
React + Vite + TS UI    api/_lib/router.ts & Validation
                             |
                 +-----------+------------+
                 |           |            |
                 v           v            v
             data.gov.in   OpenAQ       Gemini API
             CPCB feed     API v3       explanations
```

## 2. Architectural Boundaries

- **Frontend (`src/`):** Pure presentation, state, localization dictionaries, and client-side `localStorage` preferences/action log. Never holds API keys or calls Gemini/external AQI providers directly.
- **Serverless API (`api/*.ts` + `api/_lib/`):** Public endpoints reside in `api/*.ts` (e.g., `api/health.ts`) while shared helpers, adapters, schemas, deterministic rules, and Gemini proxy logic reside in `api/_lib/` (ignored as standalone routes by Vercel so Hobby function limits stay clean).
- **Local Dev Parity (`vite.config.ts`):** `localApiDevPlugin` forwards `/api/*` requests during `npm run dev` to `api/_lib/router.ts` using Vite's `ssrLoadModule`.
- **Shared Contracts (`src/types/`):** Normalized interfaces (`MonitoringStation`, `AirQualitySnapshot`, `PollutantReading`, `HealthResponse`) ensure frontend and backend share identical data shapes.

## 3. Planned API Endpoints

- `GET /api/health` (`api/health.ts`) — Service health & app metadata (Phase 0/1)
- `GET /api/air/nearby?lat=&lon=` (`api/air/nearby.ts`) — Nearby station discovery & normalized snapshot (Phases 3–4)
- `GET /api/air/search?q=` (`api/air/search.ts`) — Manual city/area/station search (Phase 4)
- `GET /api/air/station/[id]` (`api/air/station/[id].ts`) — Station details & latest observations (Phases 3–4)
- `POST /api/recommendations/explain` (`api/recommendations/explain.ts`) — Server-side Gemini explanation for validated rules (Phase 7)
- `GET /api/content/aqi-guide` (`api/content/aqi-guide.ts`) — Reviewed static AQI guidance (Phases 5/8)

## 4. Storage Strategy (v1)

- **Server:** No user database in v1. Transient response caching only (`Cache-Control` / in-memory or edge cache headers where appropriate).
- **Client (`localStorage`):** Only `language`, `theme`, optional non-precise `preferredArea`, non-sensitive `activityPreferences`, and `LocalActionEvent[]`. No exact GPS coordinates persisted by default.
