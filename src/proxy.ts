import { NextRequest, NextResponse } from "next/server";
import { resolveLocaleRoute } from "@/utils/localeRoute";

const PAGE_CACHE_CONTROL = "private, no-store";

function contentSecurityPolicy(nonce: string) {
  const scriptSources = [
    "'self'",
    `'nonce-${nonce}'`,
    "'strict-dynamic'",
    "https://www.googletagmanager.com",
    "https://pagead2.googlesyndication.com",
    ...(process.env.NODE_ENV === "development" ? ["'unsafe-eval'"] : []),
  ];

  return [
    "default-src 'self'",
    `script-src ${scriptSources.join(" ")}`,
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data: blob: https://www.google-analytics.com https://www.googletagmanager.com https://*.googlesyndication.com https://*.doubleclick.net",
    "font-src 'self' data:",
    "connect-src 'self' https://www.google-analytics.com https://analytics.google.com https://www.googletagmanager.com https://vitals.vercel-insights.com https://va.vercel-scripts.com https://*.googlesyndication.com https://*.doubleclick.net",
    "frame-src https://googleads.g.doubleclick.net https://*.googlesyndication.com",
    "media-src 'self'",
    "worker-src 'self' blob:",
    "manifest-src 'self'",
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "frame-ancestors 'none'",
    "upgrade-insecure-requests",
  ].join("; ");
}

function withSecurityHeaders(response: NextResponse, csp: string) {
  response.headers.set("Cache-Control", PAGE_CACHE_CONTROL);
  response.headers.set("Content-Security-Policy", csp);
  return response;
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const localeRoute = resolveLocaleRoute(pathname);
  const nonce = btoa(crypto.randomUUID());
  const csp = contentSecurityPolicy(nonce);
  const requestHeaders = new Headers(request.headers);
  requestHeaders.set("x-nonce", nonce);
  requestHeaders.set("Content-Security-Policy", csp);

  if (!localeRoute.locale) {
    return withSecurityHeaders(
      NextResponse.next({ request: { headers: requestHeaders } }),
      csp,
    );
  }

  requestHeaders.set("x-portfolio-locale", localeRoute.locale);

  // Constructing a new URL keeps the public locale prefix in the browser
  // while routing the request to the matching unprefixed App Router page.
  const destination = new URL(localeRoute.destination, request.url);

  return withSecurityHeaders(
    NextResponse.rewrite(destination, { request: { headers: requestHeaders } }),
    csp,
  );
}

export const config = {
  matcher: ["/((?!api|sentry-tunnel|_next|favicon.ico).*)"],
};
