interface RateEntry {
  timestamps: number[];
}

const globalStore = globalThis as typeof globalThis & {
  __portfolioChatRateLimit?: Map<string, RateEntry>;
};

const store =
  globalStore.__portfolioChatRateLimit ??
  (globalStore.__portfolioChatRateLimit = new Map<string, RateEntry>());

export interface RateLimitResult {
  allowed: boolean;
  remaining: number;
  retryAfterSeconds: number;
}

/**
 * In-memory sliding-window rate limiter per client IP.
 */
export function checkRateLimit(
  key: string,
  limit = 12,
  windowMs = 60_000
): RateLimitResult {
  const now = Date.now();
  const cutoff = now - windowMs;

  const entry = store.get(key) ?? { timestamps: [] };
  entry.timestamps = entry.timestamps.filter((ts) => ts > cutoff);

  if (entry.timestamps.length >= limit) {
    const oldest = entry.timestamps[0] ?? now;
    const retryAfterSeconds = Math.max(
      1,
      Math.ceil((oldest + windowMs - now) / 1000)
    );
    store.set(key, entry);
    return {
      allowed: false,
      remaining: 0,
      retryAfterSeconds,
    };
  }

  entry.timestamps.push(now);
  store.set(key, entry);

  // Periodic cleanup to keep memory bounded
  if (store.size > 1000) {
    for (const [k, v] of store.entries()) {
      const active = v.timestamps.filter((ts) => ts > cutoff);
      if (active.length === 0) store.delete(k);
    }
  }

  return {
    allowed: true,
    remaining: Math.max(0, limit - entry.timestamps.length),
    retryAfterSeconds: 0,
  };
}
