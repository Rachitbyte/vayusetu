import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import type { ServerEnv } from "./api/_lib/env";
import { nodeRequestToWebRequest, sendWebResponse } from "./api/_lib/vercelAdapter.ts";

function localApiDevPlugin(): Plugin {
  return {
    name: "vayusetu-local-api",
    configureServer(server) {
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
          const webReq = await nodeRequestToWebRequest(req);
          const webRes = await mod.handleApiRequest(webReq, adapterMod.readServerEnv());
          await sendWebResponse(webRes, res);
        } catch (err) {
          next(err);
        }
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), localApiDevPlugin()],
});
