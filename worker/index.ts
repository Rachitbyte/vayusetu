import type { HealthResponse } from "../src/types/air";

export interface AssetsBinding {
  fetch(request: Request): Promise<Response>;
}

export interface Env {
  ASSETS?: AssetsBinding;
  APP_ENV?: string;
}

const APP_VERSION = "0.1.0";

function jsonResponse<T>(data: T, status = 200): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff",
    },
  });
}

export async function handleRequest(request: Request, env: Env): Promise<Response> {
  const url = new URL(request.url);

  if (url.pathname === "/api/health" && request.method === "GET") {
    const payload: HealthResponse = {
      status: "ok",
      service: "vayusetu",
      version: APP_VERSION,
      environment: env.APP_ENV ?? "development",
      timestamp: new Date().toISOString(),
    };
    return jsonResponse(payload, 200);
  }

  if (url.pathname.startsWith("/api/")) {
    return jsonResponse(
      {
        error: "not_found",
        message: "The requested API endpoint is not available.",
      },
      404
    );
  }

  if (env.ASSETS) {
    return env.ASSETS.fetch(request);
  }

  return new Response("Not Found", { status: 404 });
}

export default {
  fetch: handleRequest,
};
