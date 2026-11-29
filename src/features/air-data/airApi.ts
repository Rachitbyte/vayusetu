import type { AirSearchResponse, NearbyAirResponse } from "../../types/air";

const API_TIMEOUT_MS = 15_000;

export class AirApiError extends Error {
  readonly code: "rate_limited" | "invalid_input" | "service_unavailable" | "network";
  readonly status?: number;

  constructor(
    code: "rate_limited" | "invalid_input" | "service_unavailable" | "network",
    message: string,
    status?: number
  ) {
    super(message);
    this.code = code;
    this.status = status;
  }
}

async function fetchWithTimeout(input: string, externalSignal?: AbortSignal): Promise<Response> {
  const controller = new AbortController();
  let timedOut = false;

  const onExternalAbort = () => controller.abort();
  if (externalSignal) {
    if (externalSignal.aborted) {
      controller.abort();
    } else {
      externalSignal.addEventListener("abort", onExternalAbort, { once: true });
    }
  }

  const timer = globalThis.setTimeout(() => {
    timedOut = true;
    controller.abort();
  }, API_TIMEOUT_MS);

  try {
    return await fetch(input, { signal: controller.signal });
  } catch (err) {
    if (err instanceof Error && err.name === "AbortError") {
      if (timedOut && !externalSignal?.aborted) {
        throw new AirApiError("network", "Request timed out.");
      }
      throw err;
    }
    throw new AirApiError("network", "Network request failed.");
  } finally {
    globalThis.clearTimeout(timer);
    externalSignal?.removeEventListener("abort", onExternalAbort);
  }
}

async function parseErrorResponse(response: Response): Promise<AirApiError> {
  let code: AirApiError["code"] = "service_unavailable";
  if (response.status === 429) code = "rate_limited";
  else if (response.status === 400) code = "invalid_input";

  try {
    const body = (await response.json()) as { message?: unknown };
    const safeMsg = typeof body.message === "string" ? body.message : `HTTP ${response.status}`;
    return new AirApiError(code, safeMsg, response.status);
  } catch {
    return new AirApiError(code, `HTTP ${response.status}`, response.status);
  }
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

export async function fetchNearbyAir(
  latitude: number,
  longitude: number,
  signal?: AbortSignal
): Promise<NearbyAirResponse> {
  // Round outbound query coordinates to 3 decimals (~110m city-block precision)
  // so exact street/home locations are not transmitted or cached in URLs.
  const params = new URLSearchParams({
    lat: latitude.toFixed(3),
    lon: longitude.toFixed(3),
  });

  const response = await fetchWithTimeout(`/api/air/nearby?${params.toString()}`, signal);
  if (!response.ok) {
    throw await parseErrorResponse(response);
  }

  let data: unknown;
  try {
    data = await response.json();
  } catch {
    throw new AirApiError("service_unavailable", "Invalid JSON payload from nearby endpoint.");
  }

  if (
    !isRecord(data) ||
    !Array.isArray(data.nearbyStations) ||
    typeof data.selectionReason !== "string"
  ) {
    throw new AirApiError(
      "service_unavailable",
      "Unexpected response format from nearby endpoint."
    );
  }

  return data as unknown as NearbyAirResponse;
}

export async function searchAirLocations(
  query: string,
  signal?: AbortSignal
): Promise<AirSearchResponse> {
  const params = new URLSearchParams({ q: query.trim() });

  const response = await fetchWithTimeout(`/api/air/search?${params.toString()}`, signal);
  if (!response.ok) {
    throw await parseErrorResponse(response);
  }

  let data: unknown;
  try {
    data = await response.json();
  } catch {
    throw new AirApiError("service_unavailable", "Invalid JSON payload from search endpoint.");
  }

  if (!isRecord(data) || !Array.isArray(data.results)) {
    throw new AirApiError(
      "service_unavailable",
      "Unexpected response format from search endpoint."
    );
  }

  return data as unknown as AirSearchResponse;
}
