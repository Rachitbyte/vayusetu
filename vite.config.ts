import { defineConfig, loadEnv, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import type { ServerEnv } from "./api/_lib/env.js";
import { nodeRequestToWebRequest, sendWebResponse } from "./api/_lib/vercelAdapter.ts";

function localApiDevPlugin(mode: string): Plugin {
  return {
    name: "vayusetu-local-api",
    configureServer(server) {
      // Load local server-only secrets (.env.local) for API middleware; never exposed to browser bundle
      const localEnv = loadEnv(mode, process.cwd(), "");

      server.middlewares.use(async (req, res, next) => {
        if (!req.url || !req.url.startsWith("/api/")) {
          next();
          return;
        }

        try {
          const mod = (await server.ssrLoadModule("/api/_lib/router.ts")) as {
            handleApiRequest: (request: Request, env: ServerEnv) => Promise<Response>;
          };
          const adapterMod = (await server.ssrLoadModule("/api/_lib/vercelAdapter.ts")) as {
            readServerEnv: () => ServerEnv;
          };
          const processEnv = adapterMod.readServerEnv();
          const mergedEnv: ServerEnv = {
            APP_ENV: processEnv.APP_ENV || localEnv.APP_ENV,
            VERCEL_ENV: processEnv.VERCEL_ENV || localEnv.VERCEL_ENV,
            GEMINI_API_KEY: processEnv.GEMINI_API_KEY || localEnv.GEMINI_API_KEY,
            GEMINI_MODEL: processEnv.GEMINI_MODEL || localEnv.GEMINI_MODEL,
            DATA_GOV_IN_API_KEY: processEnv.DATA_GOV_IN_API_KEY || localEnv.DATA_GOV_IN_API_KEY,
            OPENAQ_API_KEY: processEnv.OPENAQ_API_KEY || localEnv.OPENAQ_API_KEY,
          };

          const webReq = await nodeRequestToWebRequest(req);
          const webRes = await mod.handleApiRequest(webReq, mergedEnv);
          await sendWebResponse(webRes, res);
        } catch (err) {
          next(err);
        }
      });
    },
  };
}

export default defineConfig(({ mode }) => ({
  plugins: [react(), tailwindcss(), localApiDevPlugin(mode)],
}));
