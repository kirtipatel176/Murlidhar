import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const WINDOW_MS = 60_000; // 1 minute sliding window
const MAX_REQUESTS_PER_WINDOW = 120;
const MAX_TRACKED_IPS = 2_000;

interface RateLimitEntry {
  count: number;
  resetAt: number;
}

const ipStore = new Map<string, RateLimitEntry>();

const BLOCKED_PROBE_PREFIXES = [
  "/.env",
  "/.git",
  "/wp-admin",
  "/wp-login",
  "/wp-content",
  "/xmlrpc.php",
  "/phpmyadmin",
];

function getClientIp(request: NextRequest): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) return first;
  }
  return request.headers.get("x-real-ip")?.trim() || "unknown";
}

function pruneExpiredEntries(now: number) {
  if (ipStore.size < MAX_TRACKED_IPS) return;
  for (const [key, entry] of ipStore.entries()) {
    if (entry.resetAt <= now) {
      ipStore.delete(key);
    }
  }
  if (ipStore.size >= MAX_TRACKED_IPS) {
    const oldestKey = ipStore.keys().next().value;
    if (oldestKey) ipStore.delete(oldestKey);
  }
}

export function proxy(request: NextRequest) {
  const rawHost =
    request.headers.get("x-forwarded-host") ||
    request.headers.get("host") ||
    "";
  const hostname = rawHost.split(",")[0]?.trim().split(":")[0]?.toLowerCase();

  // Enforce single canonical domain (apex -> https://www.murlidharplyhardware.in) preserving path & query
  if (hostname === "murlidharplyhardware.in") {
    const redirectUrl = request.nextUrl.clone();
    redirectUrl.protocol = "https:";
    redirectUrl.host = "www.murlidharplyhardware.in";
    redirectUrl.port = "";
    return NextResponse.redirect(redirectUrl, 308);
  }

  const pathname = request.nextUrl.pathname.toLowerCase();

  // Block common automated vulnerability scanner probes
  if (
    BLOCKED_PROBE_PREFIXES.some(
      (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`)
    )
  ) {
    return new NextResponse("Not Found", { status: 404 });
  }

  const now = Date.now();
  const clientIp = getClientIp(request);

  pruneExpiredEntries(now);

  const existing = ipStore.get(clientIp);
  let current: RateLimitEntry;

  if (!existing || existing.resetAt <= now) {
    current = { count: 1, resetAt: now + WINDOW_MS };
  } else {
    current = { count: existing.count + 1, resetAt: existing.resetAt };
  }

  ipStore.set(clientIp, current);

  const remaining = Math.max(0, MAX_REQUESTS_PER_WINDOW - current.count);
  const resetSeconds = Math.max(1, Math.ceil((current.resetAt - now) / 1000));

  if (current.count > MAX_REQUESTS_PER_WINDOW) {
    return new NextResponse(
      "Too many requests. Please wait a moment and try again.",
      {
        status: 429,
        headers: {
          "Content-Type": "text/plain; charset=utf-8",
          "Retry-After": String(resetSeconds),
          "X-RateLimit-Limit": String(MAX_REQUESTS_PER_WINDOW),
          "X-RateLimit-Remaining": "0",
          "X-RateLimit-Reset": String(Math.ceil(current.resetAt / 1000)),
          "Cache-Control": "no-store",
        },
      }
    );
  }

  const response = NextResponse.next();
  response.headers.set("X-RateLimit-Limit", String(MAX_REQUESTS_PER_WINDOW));
  response.headers.set("X-RateLimit-Remaining", String(remaining));
  response.headers.set(
    "X-RateLimit-Reset",
    String(Math.ceil(current.resetAt / 1000))
  );
  return response;
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|images/|favicon\\.ico|sitemap\\.xml|robots\\.txt|manifest\\.webmanifest|icon\\.jpg|apple-icon\\.jpg|icon-192\\.png|icon-512\\.png).*)",
  ],
};
