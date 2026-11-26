import { describe, expect, it } from "vitest";
import { handleApiRequest } from "../../api/_lib/router";
import type { HealthResponse } from "../../src/types/air";

describe("API routing", () => {
  it("returns ok status and metadata on GET /api/health without secrets", async () => {
    const request = new Request("https://vayusetu.example/api/health", { method: "GET" });
    const response = await handleApiRequest(request, { APP_ENV: "test" });

    expect(response.status).toBe(200);
    expect(response.headers.get("content-type")).toContain("application/json");
    expect(response.headers.get("cache-control")).toBe("no-store");

    const body = (await response.json()) as HealthResponse;
    expect(body.status).toBe("ok");
    expect(body.service).toBe("vayusetu");
    expect(body.environment).toBe("test");
    expect(body.version).toBe("0.1.0");
    expect(Number.isNaN(Date.parse(body.timestamp))).toBe(false);
  });

  it("returns 404 JSON for unknown /api/* routes", async () => {
    const request = new Request("https://vayusetu.example/api/unknown", { method: "GET" });
    const response = await handleApiRequest(request, {});

    expect(response.status).toBe(404);
    const body = (await response.json()) as { error: string };
    expect(body.error).toBe("not_found");
  });
});
