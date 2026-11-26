# VayuSetu — Architecture

> **Last Updated:** 2026-11-25 (Phase 0)

## 1. High-Level System Architecture

```text
Phone / Tablet / Desktop Browser
          |
          | HTTPS
          v
Render Web Service (server/index.ts -> dist/server.mjs)
  [also compatible with Cloudflare Worker via wrangler.jsonc]
   |                         |
   | serves dist/client      | /api/* -> worker/index.ts handleRequest()
   v                         v
React + Vite + TS UI    API Router & Validation
                             |
                 +-----------+------------+
                 |           |            |
                 v           v            v
             data.gov.in   OpenAQ       Gemini API
             CPCB feed     API v3       explanations
```

## 2. Architectural Boundaries

- **Frontend (`src/`):** Pure presentation, state, localization dictionaries, and client-side `localStorage` preferences/action log. Never holds API keys or calls Gemini/external AQI providers directly.
- **Worker (`worker/`):** Handles `/api/*` routes, validates all inputs, fetches and normalizes upstream provider data, enforces timeouts/caching/rate limits, runs deterministic scoring and recommendation rules (Phases 3–6), and proxies constrained Gemini explanation requests (Phase 7).
- **Shared Contracts (`src/types/` or shared types):** Normalized interfaces (`MonitoringStation`, `AirQualitySnapshot`, `PollutantReading`, `HealthResponse`) ensure frontend and backend share identical data shapes.

## 3. Planned API Endpoints

- `GET /api/health` — Service health & app metadata (Phase 0)
- `GET /api/air/nearby?lat=&lon=` — Nearby station discovery & normalized snapshot (Phase 3–4)
- `GET /api/air/search?q=` — Manual city/area/station search (Phase 4)
- `GET /api/air/station/:id` — Station details & latest observations (Phase 3–4)
- `POST /api/recommendations/explain` — Server-side Gemini explanation for validated rules (Phase 7)
- `GET /api/content/aqi-guide` — Reviewed static AQI guidance (Phase 5/8)

## 4. Storage Strategy (v1)

- **Server:** No user database in v1. Transient response caching only (Cloudflare Cache API / in-isolate deduplication).
- **Client (`localStorage`):** Only `language`, `theme`, optional non-precise `preferredArea`, non-sensitive `activityPreferences`, and `LocalActionEvent[]`. No exact GPS coordinates persisted by default.
