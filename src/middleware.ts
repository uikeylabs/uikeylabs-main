import { NextResponse, type NextRequest } from "next/server";
import {
  checkDistributedRateLimit,
  checkMutationRateLimit,
  getClientIp,
} from "@/lib/rate-limit";

const ALLOWED_ORIGINS = new Set([
  "https://uikeylabs.com",
  "https://www.uikeylabs.com",
  "http://localhost:3000",
  "http://127.0.0.1:3000",
]);

function isAllowedOrigin(origin: string): boolean {
  if (ALLOWED_ORIGINS.has(origin)) return true;
  try {
    const parsed = new URL(origin);
    if (parsed.hostname.endsWith(".vercel.app") && parsed.protocol === "https:") {
      return true;
    }
    if (
      (parsed.hostname === "uikeylabs.com" || parsed.hostname.endsWith(".uikeylabs.com")) &&
      parsed.protocol === "https:"
    ) {
      return true;
    }
  } catch {
    return false;
  }
  return false;
}

export async function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;
  const method = req.method.toUpperCase();
  const ip = getClientIp(req.headers);

  // Skip User-Agent / Origin enforcement for third-party gateway webhooks (Razorpay & PayPal)
  const isWebhook = pathname.startsWith("/api/webhooks/");

  if (!isWebhook && ["POST", "PUT", "DELETE", "PATCH"].includes(method)) {
    const ua = req.headers.get("user-agent")?.trim() || "";
    if (!ua || ua.length < 4) {
      return NextResponse.json(
        { ok: false, error: "Request rejected: missing User-Agent." },
        { status: 400 }
      );
    }

    const origin = req.headers.get("origin")?.trim();
    if (origin && !isAllowedOrigin(origin)) {
      return NextResponse.json(
        { ok: false, error: "Forbidden cross-origin request." },
        { status: 403 }
      );
    }
  }

  // Mutation endpoints: 5 req/min and 20 req/hr per IP
  const isMutationEndpoint =
    pathname.startsWith("/api/payments/") ||
    pathname.startsWith("/api/booking") ||
    pathname.startsWith("/api/orders") ||
    pathname.startsWith("/api/inquiry") ||
    pathname.startsWith("/api/contact") ||
    pathname.startsWith("/api/auth");

  if (isMutationEndpoint && ["POST", "PUT", "DELETE"].includes(method)) {
    const mutRes = await checkMutationRateLimit(ip, `mw:mut:${pathname}`, 5, 20);
    if (!mutRes.allowed) {
      return NextResponse.json(
        { ok: false, error: "Too many requests. Please wait before trying again." },
        {
          status: 429,
          headers: { "Retry-After": String(mutRes.retryAfterSec) },
        }
      );
    }
  }

  // General API burst limit: 60 req/min per IP
  const burst = await checkDistributedRateLimit(ip, "mw:api:burst", 60, 60_000);
  if (!burst.allowed) {
    const retryAfter = Math.max(1, Math.ceil((burst.resetAt - Date.now()) / 1000));
    return NextResponse.json(
      { ok: false, error: "Rate limit exceeded. Please slow down." },
      {
        status: 429,
        headers: { "Retry-After": String(retryAfter) },
      }
    );
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/api/:path*"],
};
