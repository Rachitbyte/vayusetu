# VayuSetu (वायुसेतु)

A bilingual (English + Hindi), privacy-first urban air-quality web application for Indian families and communities.

**Live Production URL:** https://vayusetu2026.vercel.app/

VayuSetu turns verified nearby monitoring data into transparent daily guidance—helping households check official CPCB AQI and pollutant sub-indices, plan daily activities, improve indoor ventilation, and adopt lower-emission choices—without fabricated readings, mandatory login, or medical claims.

## Architecture & Key Features

- **Frontend (`src/`):** React + TypeScript + Tailwind CSS v4 + Vite 8 responsive web app (`Today`, `Indoor Air`, `Better Choices`, `Learn`) with English + Hindi localization, light/dark themes, keyboard-accessible modal focus trapping, reduced-motion support, and route/dictionary lazy loading.
- **Backend API & Hosting (Vercel `bom1`):** Static Vite SPA (`dist/`) served alongside Node.js Serverless Functions in `api/*.ts` backed by shared modules in `api/_lib/`:
  - `GET /api/health` — Service health & metadata
  - `GET /api/air/nearby?lat=&lon=` — Nearby monitoring station discovery (`<= 25 km`), freshness-first ranking & CPCB AQI derivation
  - `GET /api/air/search?q=` — City, area, or station search
  - `GET /api/air/station/[id]` — Individual station detail & pollutant sub-indices
- **Data Sources:**
  - **Primary:** Government of India Open Government Data (`data.gov.in`) CPCB real-time resource (`3b01bcb8-0b14-4abf-b6f2-c1bfd384ba69`) providing `0–500` pollutant sub-indices.
  - **Secondary Fallback:** Optional `OpenAQ v3` adapter (`OPENAQ_API_KEY`), cleanly marked `unconfigured` when absent and kept separate with raw concentration units when enabled.
- **Deterministic Guidance Engines (`src/lib/`):** Pure TypeScript engines for Smart Air Day Planner, Indoor Air Coach, and Better Choices—never inventing readings, forecasts, or unsupported percentages.
- **Privacy & Security:** Outbound GPS coordinates round to `~110 m` (`3` decimals) in memory only; `localStorage` stores only `language`, `theme`, and optional today-only checklist completion. Vercel security headers enforce `nosniff`, `DENY` framing, `no-referrer`, and `Permissions-Policy`.

## Local Development

```bash
npm install
npm run dev
```

Copy `.env.example` to `.env.local` and set server-side keys (`DATA_GOV_IN_API_KEY`, optional `OPENAQ_API_KEY`). Never commit `.env` or `.env.local`, and never prefix secrets with `VITE_`.

## Verification Commands

```bash
npm run typecheck
npm run lint
npm run format:check
npm run build
```

## Deploying on Vercel

Configured via [vercel.json](./vercel.json):

- **Framework Preset:** `Vite`
- **Build Command:** `npm run build`
- **Output Directory:** `dist`
- **Function Region:** `bom1` (Mumbai, India)
- **Node.js Version:** `20.x` or `22.x` (`engines.node >= 20.0.0`)

### Server-Side Environment Variables (Vercel Project Settings)

Configure in **Vercel Dashboard → Project → Settings → Environment Variables** (never use a `VITE_` prefix):

- `APP_ENV` = `production` _(optional; falls back to `VERCEL_ENV`)_
- `DATA_GOV_IN_API_KEY` = _(required for primary live CPCB data)_
- `OPENAQ_API_KEY` = _(optional secondary raw-concentration coverage)_

## Project Documentation

- [master.md](./master.md) — Original product blueprint, safety rules, and phase plan
- [docs/PRODUCTION_READINESS.md](./docs/PRODUCTION_READINESS.md) — Verified Phase 10 production readiness summary, architecture, limitations, and live checks
