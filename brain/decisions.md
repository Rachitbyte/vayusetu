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

- **Decision:** Add a zero-dependency Node.js server adapter (`server/index.ts` + `render.yaml`) that serves `dist/client/` static assets and routes `/api/*` directly to `handleRequest()` in `worker/index.ts`. Shift routine phase checks to `typecheck`, `lint`, `format:check`, and `build`, with the owner testing live Render deployments on real devices after each GitHub push.
- **Reason:** Render Static Sites cannot run server-side `/api/*` proxies for secret API keys; a Render Web Service preserves the exact security boundary while keeping the `handleRequest` contract portable across both Node (Render) and Cloudflare Workers. Skipping routine automated `test` / local Playwright runs speeds iteration per owner preference.
