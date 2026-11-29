import type { AirSearchResponse, NearbyAirResponse } from "../../types/air";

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

async function parseErrorResponse(response: Response): Promise<AirApiError> {
  let code: AirApiError["code"] = "service_unavailable";
  if (response.status === 429) code = "rate_limited";
  else if (response.status === 400) code = "invalid_input";

  try {
    const body = (await response.json()) as { message?: string };
    return new AirApiError(code, body.message || `HTTP ${response.status}`, response.status);
  } catch {
    return new AirApiError(code, `HTTP ${response.status}`, response.status);
  }
}

export async function fetchNearbyAir(
  latitude: number,
  longitude: number,
  signal?: AbortSignal
): Promise<NearbyAirResponse> {
  const params = new URLSearchParams({
    lat: latitude.toFixed(4),
    lon: longitude.toFixed(4),
  });

  let response: Response;
  try {
    response = await fetch(`/api/air/nearby?${params.toString()}`, { signal });
  } catch (err) {
    if (err instanceof Error && err.name === "AbortError") throw err;
    throw new AirApiError("network", "Network request failed.");
  }

  if (!response.ok) {
    throw await parseErrorResponse(response);
  }

  return (await response.json()) as NearbyAirResponse;
}

export async function searchAirLocations(
  query: string,
  signal?: AbortSignal
): Promise<AirSearchResponse> {
  const params = new URLSearchParams({ q: query.trim() });

  let response: Response;
  try {
    response = await fetch(`/api/air/search?${params.toString()}`, { signal });
  } catch (err) {
    if (err instanceof Error && err.name === "AbortError") throw err;
    throw new AirApiError("network", "Network request failed.");
  }

  if (!response.ok) {
    throw await parseErrorResponse(response);
  }

  return (await response.json()) as AirSearchResponse;
}
