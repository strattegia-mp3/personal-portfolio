import { Redis } from "@upstash/redis";
import { NextResponse } from "next/server";

type RateLimitPolicy = {
  namespace: string;
  limit: number;
  windowMs: number;
  requirePersistentInProduction?: boolean;
};

type MemoryBucket = { count: number; resetAt: number };

const redis =
  process.env.UPSTASH_REDIS_REST_URL && process.env.UPSTASH_REDIS_REST_TOKEN
    ? Redis.fromEnv()
    : null;

const memoryBuckets = new Map<string, MemoryBucket>();

function clientAddress(request: Request) {
  return (
    request.headers.get("x-vercel-forwarded-for") ??
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    request.headers.get("x-real-ip") ??
    "unknown"
  );
}

async function hashedAddress(request: Request) {
  const bytes = new TextEncoder().encode(clientAddress(request));
  const digest = await crypto.subtle.digest("SHA-256", bytes);
  return Array.from(new Uint8Array(digest), (byte) =>
    byte.toString(16).padStart(2, "0"),
  )
    .join("")
    .slice(0, 32);
}

function cleanExpiredBuckets(now: number) {
  if (memoryBuckets.size < 1_000) return;
  for (const [key, bucket] of memoryBuckets) {
    if (bucket.resetAt <= now) memoryBuckets.delete(key);
  }
}

async function consumeMemoryBucket(key: string, policy: RateLimitPolicy) {
  const now = Date.now();
  cleanExpiredBuckets(now);
  const bucket = memoryBuckets.get(key);

  if (!bucket || bucket.resetAt <= now) {
    memoryBuckets.set(key, { count: 1, resetAt: now + policy.windowMs });
    return { allowed: true, retryAfter: Math.ceil(policy.windowMs / 1000) };
  }

  bucket.count += 1;
  return {
    allowed: bucket.count <= policy.limit,
    retryAfter: Math.max(1, Math.ceil((bucket.resetAt - now) / 1000)),
  };
}

/** Limits a public endpoint without storing a visitor's raw IP address. */
export async function enforceRateLimit(
  request: Request,
  policy: RateLimitPolicy,
) {
  const identity = await hashedAddress(request);
  const key = `rate-limit:${policy.namespace}:${identity}`;

  if (!redis && policy.requirePersistentInProduction && process.env.NODE_ENV === "production") {
    return NextResponse.json(
      { error: "service_unavailable" },
      { status: 503, headers: { "Cache-Control": "no-store" } },
    );
  }

  try {
    const result = redis
      ? await (async () => {
          const count = await redis.incr(key);
          if (count === 1) {
            await redis.expire(key, Math.ceil(policy.windowMs / 1000));
          }
          return {
            allowed: count <= policy.limit,
            retryAfter: Math.ceil(policy.windowMs / 1000),
          };
        })()
      : await consumeMemoryBucket(key, policy);

    if (result.allowed) return null;

    return NextResponse.json(
      { error: "rate_limited" },
      {
        status: 429,
        headers: {
          "Cache-Control": "no-store",
          "Retry-After": result.retryAfter.toString(),
        },
      },
    );
  } catch {
    if (policy.requirePersistentInProduction && process.env.NODE_ENV === "production") {
      return NextResponse.json(
        { error: "service_unavailable" },
        { status: 503, headers: { "Cache-Control": "no-store" } },
      );
    }

    // The local fallback keeps development usable if Redis is temporarily unavailable.
    const result = await consumeMemoryBucket(key, policy);
    if (result.allowed) return null;
    return NextResponse.json(
      { error: "rate_limited" },
      {
        status: 429,
        headers: {
          "Cache-Control": "no-store",
          "Retry-After": result.retryAfter.toString(),
        },
      },
    );
  }
}

export async function readJsonBody(request: Request, maxBytes: number) {
  const contentLength = Number(request.headers.get("content-length") ?? 0);
  if (contentLength > maxBytes) return { error: "payload_too_large" as const };

  const text = await request.text();
  if (new TextEncoder().encode(text).byteLength > maxBytes) {
    return { error: "payload_too_large" as const };
  }

  try {
    return { data: JSON.parse(text) as unknown };
  } catch {
    return { error: "invalid_json" as const };
  }
}
