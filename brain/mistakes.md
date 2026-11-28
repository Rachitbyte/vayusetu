# VayuSetu — Mistakes, Quirks & Prevention Notes

> **Last Updated:** 2026-11-25 (Phase 0)

This log records bugs, provider quirks, failed approaches, root causes, and prevention rules discovered during development.

## Entries

### 2026-11-28 — Vercel `FUNCTION_INVOCATION_FAILED` due to extensionless ESM imports in `api/`

- **Symptom:** `https://vayusetu2026.vercel.app/` rendered `API Health: Unavailable` in the footer, and `GET /api/health` returned HTTP `500` with `X-Vercel-Error: FUNCTION_INVOCATION_FAILED`.
- **Root Cause:** `package.json` sets `"type": "module"`, while `api/health.ts` and `api/_lib/*` used extensionless relative imports (`./_lib/router`, `./env`) permitted by `moduleResolution: "bundler"`. On Vercel's Node.js ESM runtime, relative imports without `.js` extensions fail module resolution before handler execution (`ERR_MODULE_NOT_FOUND`).
- **Fix:** Switched `tsconfig.api.json` to `"module": "NodeNext"` and `"moduleResolution": "NodeNext"`, and updated all relative imports in `api/` to explicit `.js` extensions (`./_lib/router.js`, `./_lib/vercelAdapter.js`, `./env.js`, `../../src/types/air.js`).
- **Prevention:** Keep `tsconfig.api.json` on `NodeNext` so TypeScript enforces `.js` relative import extensions on every future `api/` endpoint before pushing to Vercel.
