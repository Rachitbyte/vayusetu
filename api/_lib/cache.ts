export interface CacheEntry<T> {
  value: T;
  fetchedAtMs: number;
  expiresAtMs: number;
  staleUntilMs: number;
}

export interface CacheLookupResult<T> {
  value: T;
  cached: boolean;
  staleFallback: boolean;
}

/**
 * In-isolate TTL cache with in-flight request deduplication and bounded stale-if-error fallback.
 */
export class TtlDedupeCache<T> {
  private readonly store = new Map<string, CacheEntry<T>>();
  private readonly inflight = new Map<string, Promise<CacheLookupResult<T>>>();
  private readonly maxEntries: number;

  constructor(maxEntries = 200) {
    this.maxEntries = maxEntries;
  }

  getFresh(key: string, nowMs = Date.now()): CacheEntry<T> | null {
    const entry = this.store.get(key);
    if (!entry) return null;
    if (nowMs <= entry.expiresAtMs) {
      return entry;
    }
    return null;
  }

  getStaleAllowed(key: string, nowMs = Date.now()): CacheEntry<T> | null {
    const entry = this.store.get(key);
    if (!entry) return null;
    if (nowMs <= entry.staleUntilMs) {
      return entry;
    }
    this.store.delete(key);
    return null;
  }

  set(key: string, value: T, ttlMs: number, staleGraceMs: number, nowMs = Date.now()): void {
    if (this.store.size >= this.maxEntries && !this.store.has(key)) {
      const oldestKey = this.store.keys().next().value;
      if (oldestKey !== undefined) {
        this.store.delete(oldestKey);
      }
    }
    this.store.set(key, {
      value,
      fetchedAtMs: nowMs,
      expiresAtMs: nowMs + ttlMs,
      staleUntilMs: nowMs + ttlMs + staleGraceMs,
    });
  }

  async getOrFetch(
    key: string,
    ttlMs: number,
    staleGraceMs: number,
    fetcher: () => Promise<T>,
    nowMs = Date.now()
  ): Promise<CacheLookupResult<T>> {
    const fresh = this.getFresh(key, nowMs);
    if (fresh) {
      return { value: fresh.value, cached: true, staleFallback: false };
    }

    const pending = this.inflight.get(key);
    if (pending) {
      return pending;
    }

    const promise = (async (): Promise<CacheLookupResult<T>> => {
      try {
        const value = await fetcher();
        this.set(key, value, ttlMs, staleGraceMs, Date.now());
        return { value, cached: false, staleFallback: false };
      } catch (err) {
        const stale = this.getStaleAllowed(key, Date.now());
        if (stale) {
          return { value: stale.value, cached: true, staleFallback: true };
        }
        throw err;
      } finally {
        this.inflight.delete(key);
      }
    })();

    this.inflight.set(key, promise);
    return promise;
  }

  clear(): void {
    this.store.clear();
    this.inflight.clear();
  }
}
