interface RateWindow {
  count: number;
  resetAtMs: number;
}

const MAX_TRACKED_KEYS = 2000;
const buckets = new Map<string, RateWindow>();

export interface RateLimitDecision {
  allowed: boolean;
  retryAfterSeconds: number;
}

export function extractClientIp(request: Request): string {
  const vercelForwarded = request.headers.get("x-vercel-forwarded-for");
  if (vercelForwarded) {
    const first = vercelForwarded.split(",")[0]?.trim();
    if (first) return first;
  }
  const realIp = request.headers.get("x-real-ip")?.trim();
  if (realIp) return realIp;
  const xff = request.headers.get("x-forwarded-for");
  if (xff) {
    const first = xff.split(",")[0]?.trim();
    if (first) return first;
  }
  return "anonymous";
}

export function checkRateLimit(
  key: string,
  limit = 60,
  windowMs = 60_000,
  nowMs = Date.now()
): RateLimitDecision {
  const existing = buckets.get(key);
  if (!existing || nowMs >= existing.resetAtMs) {
    if (buckets.size >= MAX_TRACKED_KEYS && !buckets.has(key)) {
      const oldest = buckets.keys().next().value;
      if (oldest !== undefined) buckets.delete(oldest);
    }
    buckets.set(key, { count: 1, resetAtMs: nowMs + windowMs });
    return { allowed: true, retryAfterSeconds: 0 };
  }

  if (existing.count >= limit) {
    const retryAfterSeconds = Math.max(1, Math.ceil((existing.resetAtMs - nowMs) / 1000));
    return { allowed: false, retryAfterSeconds };
  }

  existing.count += 1;
  return { allowed: true, retryAfterSeconds: 0 };
}
