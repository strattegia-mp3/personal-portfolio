import { NextRequest, NextResponse } from "next/server";
import * as Sentry from "@sentry/nextjs";
import { Redis } from "@upstash/redis";
import { getPosts } from "@/utils/utils";
import { enforceRateLimit, readJsonBody } from "@/utils/apiSecurity";

/**
 * Blog post view counter using Upstash Redis.
 */

const redis =
  process.env.UPSTASH_REDIS_REST_URL && process.env.UPSTASH_REDIS_REST_TOKEN
    ? Redis.fromEnv()
    : null;

function isKnownSlug(slug: unknown): slug is string {
  return (
    typeof slug === "string" &&
    /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug) &&
    getPosts(["src", "app", "blog", "posts"]).some((post) => post.slug === slug)
  );
}

export async function GET(req: NextRequest) {
  const slug = req.nextUrl.searchParams.get("slug");

  if (!isKnownSlug(slug)) {
    return NextResponse.json({ error: "post not found" }, { status: 404 });
  }

  const rateLimitResponse = await enforceRateLimit(req, {
    namespace: "blog-views-read",
    limit: 120,
    windowMs: 60 * 1000,
  });
  if (rateLimitResponse) {
    return rateLimitResponse;
  }

  try {
    if (!redis) {
      // Fallback para desenvolvimento local
      return NextResponse.json({ slug, views: 0 });
    }

    const views = (await redis.get<number>(`blog:views:${slug}`)) ?? 0;
    return NextResponse.json(
      { slug, views },
      {
        headers: {
          "Cache-Control":
            "public, max-age=60, s-maxage=60, stale-while-revalidate=300",
        },
      },
    );
  } catch (error) {
    console.error("[Redis GET Error]:", error);
    Sentry.captureException(error, {
      level: "warning",
      tags: { endpoint: "blog-views", operation: "read" },
    });
    return NextResponse.json({ slug, views: 0 });
  }
}

export async function POST(req: NextRequest) {
  const rateLimitResponse = await enforceRateLimit(req, {
    namespace: "blog-views-write",
    limit: 10,
    windowMs: 60 * 60 * 1000,
  });
  if (rateLimitResponse) return rateLimitResponse;

  const parsed = await readJsonBody(req, 1_000);
  const slug =
    "data" in parsed && parsed.data && typeof parsed.data === "object"
      ? (parsed.data as { slug?: unknown }).slug
      : undefined;

  if (!isKnownSlug(slug)) {
    return NextResponse.json({ error: "post not found" }, { status: 404 });
  }

  try {
    if (!redis) {
      // Fallback para desenvolvimento local
      return NextResponse.json({ slug, views: 1 });
    }

    // O comando 'incr' do Redis é atômico, o que garante que
    // visualizações simultâneas não se atropelem.
    const views = await redis.incr(`blog:views:${slug}`);
    return NextResponse.json({ slug, views });
  } catch (error) {
    console.error("[Redis POST Error]:", error);
    Sentry.captureException(error, {
      level: "warning",
      tags: { endpoint: "blog-views", operation: "write" },
    });
    return NextResponse.json({ slug, views: 1 });
  }
}
