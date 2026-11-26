# VayuSetu (वायुसेतु)

A bilingual (English + Hindi), privacy-first, AI-assisted urban air-quality web application for Indian families and communities.

VayuSetu turns verified nearby monitoring data into transparent daily guidance—helping households decide when to exercise outdoors, plan commutes, ventilate rooms, and reduce indoor pollution—without fabricated readings, mandatory login, or medical claims.

## Architecture

- **Frontend:** React + Vite + TypeScript + Tailwind CSS (responsive single web app for desktop, tablet, and mobile)
- **Backend API & Runtime:** Web-standard `/api/*` request router (`worker/index.ts`), served on **Render** via the Node.js Web Service adapter (`server/index.ts`) and also compatible with Cloudflare Workers (`wrangler.jsonc`)
- **Air-Quality Sources (Phases 2–3):**
  - `data.gov.in` (CPCB Real-time Air Quality Index)
  - OpenAQ API v3
- **AI Layer (Phase 7):** Server-side Gemini API for constrained, grounded explanations of deterministic recommendations (never a source of AQI numbers or medical advice)
- **Local Storage:** Browser `localStorage` only for non-sensitive preferences (language, theme) and local action log

## Local Development

```bash
npm install
npm run dev
```

Copy `.env.example` to `.dev.vars` (or `.env`) when configuring server-side API keys in Phase 2+. Never commit `.dev.vars` or `.env` files.

## Verification Commands

```bash
npm run typecheck
npm run lint
npm run format:check
npm run build
```

## Deploying on Render (Web Service)

Deploy as a **Web Service** (not a Static Site) so `/api/*` endpoints and server-side API keys remain protected on the server:

- **Runtime:** Node (`>=20`, `22` recommended via `NODE_VERSION=22`)
- **Build Command:** `npm ci && npm run build`
- **Start Command:** `npm start`
- **Health Check Path:** `/api/health`
- **Environment Variables:**
  - `APP_ENV=production`
  - `GEMINI_MODEL=gemini-2.5-flash`
  - `GEMINI_API_KEY=` _(set in Phase 7)_
  - `DATA_GOV_IN_API_KEY=` _(set in Phase 2)_
  - `OPENAQ_API_KEY=` _(set in Phase 2)_

A matching [render.yaml](./render.yaml) Blueprint is also included in the repository root.

## Project Documentation

- [master.md](./master.md) — Product blueprint, architecture, safety rules, and phase plan
- [brain/](./brain/) — Living project memory (`master-memory.md`, `architecture.md`, `patterns.md`, `decisions.md`, `mistakes.md`)
