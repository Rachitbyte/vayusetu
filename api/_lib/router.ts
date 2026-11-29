import type { HealthResponse } from "../../src/types/air.js";
import type { ServerEnv } from "./env.js";
import { checkRateLimit, extractClientIp } from "./rateLimit.js";
import { AirDataService } from "./stationService.js";
import { parseCoordinates, parseSearchQuery } from "./validation.js";

const APP_VERSION = "0.1.0";

function jsonResponse<T>(
  data: T,
  status = 200,
  extraHeaders: Record<string, string> = {}
): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff",
      ...extraHeaders,
    },
  });
}

function errorResponse(status: number, error: string, message: string, retryAfter?: number) {
  const headers: Record<string, string> = {};
  if (retryAfter !== undefined) {
    headers["Retry-After"] = String(retryAfter);
  }
  return jsonResponse({ error, message }, status, headers);
}

export async function handleApiRequest(request: Request, env: ServerEnv): Promise<Response> {
  const url = new URL(request.url);

  if (url.pathname === "/api/health") {
    if (request.method !== "GET") {
      return errorResponse(
        405,
        "method_not_allowed",
        "Only GET requests are supported on this endpoint."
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

  if (url.pathname.startsWith("/api/air/")) {
    if (request.method !== "GET") {
      return errorResponse(
        405,
        "method_not_allowed",
        "Only GET requests are supported on air-quality endpoints."
      );
    }

    const clientIp = extractClientIp(request);
    const rateDecision = checkRateLimit(`air:${clientIp}`, 60, 60_000);
    if (!rateDecision.allowed) {
      return errorResponse(
        429,
        "rate_limit_exceeded",
        "Too many requests. Please wait a moment before refreshing.",
        rateDecision.retryAfterSeconds
      );
    }

    const service = new AirDataService(env);
    const edgeCacheHeaders = {
      "Cache-Control": "public, s-maxage=300, stale-while-revalidate=300",
    };

    if (url.pathname === "/api/air/nearby") {
      const coords = parseCoordinates(url.searchParams.get("lat"), url.searchParams.get("lon"));
      if (!coords) {
        return errorResponse(
          400,
          "invalid_coordinates",
          "Valid numeric lat (-90 to 90) and lon (-180 to 180) parameters are required."
        );
      }

      const nearby = await service.getNearby(coords);
      const primaryOk = nearby.providerStatuses.some(
        (p) => p.provider === "cpcb_datagov" && p.status === "ok"
      );
      const httpStatus = nearby.status === "unavailable" ? 503 : 200;
      return jsonResponse(
        nearby,
        httpStatus,
        httpStatus === 200 && primaryOk ? edgeCacheHeaders : { "Cache-Control": "no-store" }
      );
    }

    if (url.pathname === "/api/air/search") {
      const query = parseSearchQuery(url.searchParams.get("q"));
      if (!query) {
        return errorResponse(
          400,
          "invalid_query",
          "Search query q must be between 2 and 80 characters."
        );
      }

      const searchResult = await service.searchLocations(query);
      const primaryOk = searchResult.providerStatuses.some(
        (p) => p.provider === "cpcb_datagov" && p.status === "ok"
      );
      return jsonResponse(
        searchResult,
        200,
        primaryOk ? edgeCacheHeaders : { "Cache-Control": "no-store" }
      );
    }

    if (url.pathname.startsWith("/api/air/station/")) {
      const rawEncoded = url.pathname.slice("/api/air/station/".length);
      let decodedId = "";
      try {
        decodedId = decodeURIComponent(rawEncoded);
      } catch {
        return errorResponse(400, "invalid_station_id", "Malformed station identifier.");
      }

      const detail = await service.getStationDetail(decodedId);
      if (!detail) {
        return errorResponse(
          400,
          "invalid_station_id",
          "Station identifier must be in provider:station-id format."
        );
      }

      const httpStatus =
        detail.status === "not_found" ? 404 : detail.status === "unavailable" ? 503 : 200;
      return jsonResponse(
        detail,
        httpStatus,
        httpStatus === 200 ? edgeCacheHeaders : { "Cache-Control": "no-store" }
      );
    }
  }

  return errorResponse(404, "not_found", "The requested API endpoint is not available.");
}
