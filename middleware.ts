import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const securityHeaders: Record<string, string> = {
  "X-Content-Type-Options": "nosniff",
  "X-Frame-Options": "DENY",
  "X-XSS-Protection": "1; mode=block",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "Permissions-Policy": "camera=(), microphone=(), geolocation=()",
  "Content-Security-Policy": [
    "default-src 'self'",
    "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://fonts.googleapis.com",
    "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
    "font-src 'self' https://fonts.gstatic.com",
    "img-src 'self' data: https:",
    "connect-src 'self'",
    "frame-ancestors 'none'",
    "base-uri 'self'",
    "form-action 'self'",
  ].join("; "),
};

function applyHeaders(res: NextResponse) {
  Object.entries(securityHeaders).forEach(([k, v]) => res.headers.set(k, v));
}

export function middleware(req: NextRequest) {
  const isProd = process.env.NODE_ENV === "production";
  const isHttps = req.nextUrl.protocol === "https:";

  if (isProd && !isHttps) {
    const url = req.nextUrl.clone();
    url.protocol = "https:";
    const res = NextResponse.redirect(url, 301);
    applyHeaders(res);
    return res;
  }

  const res = NextResponse.next();
  applyHeaders(res);
  if (isProd && isHttps) {
    res.headers.set("Strict-Transport-Security", "max-age=31536000; includeSubDomains; preload");
  }
  return res;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
