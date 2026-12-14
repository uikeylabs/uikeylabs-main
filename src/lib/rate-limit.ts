interface RateLimitRecord {
  timestamps: number[];
}

const MAX_STORE_ENTRIES = 5000;
const store = new Map<string, RateLimitRecord>();

function touchLru(key: string, record: RateLimitRecord) {
  if (store.has(key)) {
    store.delete(key);
  } else if (store.size >= MAX_STORE_ENTRIES) {
    const oldestKey = store.keys().next().value;
    if (oldestKey) store.delete(oldestKey);
  }
  store.set(key, record);
}

/**
 * Synchronous in-memory LRU sliding-window rate limiter.
 */
export function checkRateLimit(
  ip: string,
  routeKey: string,
  maxRequests = 5,
  windowMs = 60_000
): { allowed: boolean; remaining: number; resetAt: number } {
  const now = Date.now();
  const key = `${routeKey}:${ip}`;
  const cutoff = now - windowMs;

  const existing = store.get(key) ?? { timestamps: [] };
  const recent = existing.timestamps.filter((ts) => ts > cutoff);

  if (recent.length >= maxRequests) {
    const oldest = recent[0] ?? now;
    touchLru(key, { timestamps: recent });
    return {
      allowed: false,
      remaining: 0,
      resetAt: oldest + windowMs,
    };
  }

  recent.push(now);
  touchLru(key, { timestamps: recent });

  return {
    allowed: true,
    remaining: Math.max(0, maxRequests - recent.length),
    resetAt: now + windowMs,
  };
}

/**
 * Edge-safe distributed sliding-window / fixed-window check via Upstash Redis REST API
 * when UPSTASH_REDIS_REST_URL & UPSTASH_REDIS_REST_TOKEN are set, with LRU fallback.
 */
export async function checkDistributedRateLimit(
  ip: string,
  routeKey: string,
  maxRequests: number,
  windowMs: number
): Promise<{ allowed: boolean; remaining: number; resetAt: number }> {
  const redisUrl = process.env.UPSTASH_REDIS_REST_URL?.trim().replace(/\/+$/, "");
  const redisToken = process.env.UPSTASH_REDIS_REST_TOKEN?.trim();

  if (!redisUrl || !redisToken) {
    return checkRateLimit(ip, routeKey, maxRequests, windowMs);
  }

  const windowSec = Math.max(1, Math.ceil(windowMs / 1000));
  const bucket = Math.floor(Date.now() / windowMs);
  const key = `rl:${routeKey}:${ip}:${bucket}`;

  try {
    const res = await fetch(`${redisUrl}/pipeline`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${redisToken}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify([
        ["INCR", key],
        ["EXPIRE", key, windowSec],
      ]),
    });

    if (!res.ok) {
      return checkRateLimit(ip, routeKey, maxRequests, windowMs);
    }

    const data = (await res.json()) as Array<{ result?: number }>;
    const count = Number(data?.[0]?.result ?? 1);
    const resetAt = (bucket + 1) * windowMs;

    return {
      allowed: count <= maxRequests,
      remaining: Math.max(0, maxRequests - count),
      resetAt,
    };
  } catch {
    return checkRateLimit(ip, routeKey, maxRequests, windowMs);
  }
}

/**
 * Enforces both per-minute (5/min) and per-hour (20/hr) caps on mutation endpoints.
 */
export async function checkMutationRateLimit(
  ip: string,
  routeKey: string,
  maxPerMin = 5,
  maxPerHour = 20
): Promise<{ allowed: boolean; retryAfterSec: number }> {
  const minRes = await checkDistributedRateLimit(ip, `${routeKey}:1m`, maxPerMin, 60_000);
  if (!minRes.allowed) {
    return {
      allowed: false,
      retryAfterSec: Math.max(1, Math.ceil((minRes.resetAt - Date.now()) / 1000)),
    };
  }

  const hrRes = await checkDistributedRateLimit(ip, `${routeKey}:1h`, maxPerHour, 3_600_000);
  if (!hrRes.allowed) {
    return {
      allowed: false,
      retryAfterSec: Math.max(1, Math.ceil((hrRes.resetAt - Date.now()) / 1000)),
    };
  }

  return { allowed: true, retryAfterSec: 0 };
}

export function getClientIp(headers: Headers): string {
  const cfIp = headers.get("cf-connecting-ip")?.trim();
  if (cfIp) return cfIp;
  const forwarded = headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) return first;
  }
  return headers.get("x-real-ip")?.trim() || "127.0.0.1";
}
