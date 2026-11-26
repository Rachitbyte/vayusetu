# VayuSetu (वायुसेतु)

A bilingual (English + Hindi), privacy-first, AI-assisted urban air-quality web application for Indian families and communities.

VayuSetu turns verified nearby monitoring data into transparent daily guidance—helping households decide when to exercise outdoors, plan commutes, ventilate rooms, and reduce indoor pollution—without fabricated readings, mandatory login, or medical claims.

## Architecture

- **Frontend:** React + Vite + TypeScript + Tailwind CSS (responsive single web app for desktop, tablet, and mobile)
- **Backend API & Hosting (Vercel):** Static Vite SPA (`dist/`) served alongside Node.js Serverless Functions in `api/*.ts` (shared helper modules live in `api/_lib/` so they do not consume extra serverless function slots)
- **Air-Quality Sources (Phases 2–3):**
  - `data.gov.in` (CPCB Real-time Air Quality Index)
  - OpenAQ API v3
- **AI Layer (Phase 7):** Server-side Gemini API (`api/recommendations/explain.ts`) for constrained, grounded explanations of deterministic recommendations (never a source of AQI numbers or medical advice)
- **Local Storage:** Browser `localStorage` only for non-sensitive preferences (language, theme) and local action log

## Local Development

```bash
npm install
npm run dev
```

For Phase 2+ API integration, copy `.env.example` to `.env.local` and add server-side keys. Never commit `.env` or `.env.local`, and never prefix secrets with `VITE_`.

## Verification Commands

```bash
npm run typecheck
npm run lint
npm run format:check
npm run build
```

## Deploying on Vercel

Connect the GitHub repository to Vercel with the following project settings (also captured in [vercel.json](./vercel.json)):

- **Framework Preset:** `Vite`
- **Root Directory:** `./` (repository root)
- **Install Command:** `npm ci` _(or Vercel default)_
- **Build Command:** `npm run build`
- **Output Directory:** `dist`
- **Node.js Version:** `20.x` or `22.x` (`engines.node >= 20.0.0`)

### Server-Side Environment Variables (Vercel Project Settings)

Configure these in **Vercel Dashboard → Project → Settings → Environment Variables** (never expose them with a `VITE_` prefix):

- `APP_ENV` = `production` _(optional; falls back to `VERCEL_ENV`)_
- `GEMINI_MODEL` = `gemini-2.5-flash` _(Phase 7)_
- `GEMINI_API_KEY` = _(Phase 7)_
- `DATA_GOV_IN_API_KEY` = _(Phase 2)_
- `OPENAQ_API_KEY` = _(Phase 2)_

> **Note on Vercel Hobby Plan:** Review Vercel's current Hobby vs. Pro terms before opening a public commercial launch, as Hobby plans carry non-commercial restrictions.

## Project Documentation

- [master.md](./master.md) — Product blueprint, architecture, safety rules, and phase plan
- [brain/](./brain/) — Living project memory (`master-memory.md`, `architecture.md`, `patterns.md`, `decisions.md`, `mistakes.md`)
