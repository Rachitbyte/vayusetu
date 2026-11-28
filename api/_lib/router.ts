import type { HealthResponse } from "../../src/types/air.js";
import type { ServerEnv } from "./env.js";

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

export async function handleApiRequest(request: Request, env: ServerEnv): Promise<Response> {
  const url = new URL(request.url);

  if (url.pathname === "/api/health") {
    if (request.method !== "GET") {
      return jsonResponse(
        {
          error: "method_not_allowed",
          message: "Only GET requests are supported on this endpoint.",
        },
        405
      );
    }

    const payload: HealthResponse = {
      status: "ok",
      service: "vayusetu",
      version: APP_VERSION,
      environment: env.APP_ENV ?? env.VERCEL_ENV ?? "development",
      timestamp: new Date().toISOString(),
    };
    return jsonResponse(payload, 200);
  }

  return jsonResponse(
    {
      error: "not_found",
      message: "The requested API endpoint is not available.",
    },
    404
  );
}
