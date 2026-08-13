import { type NextRequest, NextResponse } from "next/server";
import { createMiddlewareClient, getUserRole } from "@/lib/supabase/middleware";

/**
 * Authentication & Authorization Middleware
 *
 * This is the PRIMARY, server-side layer of route protection.
 * It runs on every matched request, BEFORE any page is rendered.
 *
 * Rules:
 *  1. Unauthenticated users hitting a protected admin route → /login
 *  2. Authenticated NON-admin users hitting a protected admin route
 *     → redirected to the public website (NEXT_PUBLIC_PUBLIC_SITE_URL)
 *  3. Authenticated admins hitting /login or /unauthorized → /dashboard
 *  4. Everything else passes through. Refreshed session cookies are
 *     written back onto the response automatically.
 */

/** Routes that require an authenticated admin session. */
const PROTECTED_PREFIXES = [
  "/dashboard",
  "/medicines",
  "/categories",
  "/inventory",
  "/orders",
  "/customers",
  "/prescriptions",
  "/reports",
  "/administrators",
  "/settings",
  "/profile",
  "/search",
  "/notifications",
];

/** Auth-only routes (login, unauthorized, forgot-password). Logged-in admins skip these. */
const AUTH_ROUTES = ["/login", "/unauthorized", "/forgot-password"];

/** Routes that are always public regardless of session. */
const PUBLIC_ROUTES = ["/"];

const PUBLIC_SITE_URL = process.env.NEXT_PUBLIC_PUBLIC_SITE_URL || "/";

function isProtectedRoute(pathname: string): boolean {
  return PROTECTED_PREFIXES.some(
    (p) => pathname === p || pathname.startsWith(`${p}/`)
  );
}

function isAuthRoute(pathname: string): boolean {
  return AUTH_ROUTES.some(
    (p) => pathname === p || pathname.startsWith(`${p}/`)
  );
}

export async function middleware(request: NextRequest) {
  const { client, response } = createMiddlewareClient(request);
  const pathname = request.nextUrl.pathname;

  // Refresh the session and read the current user. This also rotates
  // the access token cookie when needed (handled by @supabase/ssr).
  const {
    data: { user },
  } = await client.auth.getUser();

  const isAuthenticated = !!user;

  // ── Protected admin route ──
  if (isProtectedRoute(pathname)) {
    if (!isAuthenticated) {
      const loginUrl = request.nextUrl.clone();
      loginUrl.pathname = "/login";
      loginUrl.searchParams.set("redirect", pathname);
      return NextResponse.redirect(loginUrl);
    }

    // Verify admin role from the profiles table
    const role = await getUserRole(client, user.id);

    if (!role) {
      // Authenticated but not an admin → send to the public website
      const publicUrl = new URL(
        PUBLIC_SITE_URL,
        request.nextUrl.origin
      ).toString();
      return NextResponse.redirect(publicUrl, { status: 307 });
    }

    // Admin user — allow through
    return response;
  }

  // ── Auth routes (login / unauthorized) ──
  // Authenticated admins should skip these and land on the dashboard.
  if (isAuthRoute(pathname) && isAuthenticated) {
    const role = await getUserRole(client, user.id);
    if (role) {
      const dashboardUrl = request.nextUrl.clone();
      dashboardUrl.pathname = "/dashboard";
      dashboardUrl.search = "";
      return NextResponse.redirect(dashboardUrl);
    }
  }

  // ── Root route ──
  if (PUBLIC_ROUTES.includes(pathname) && isAuthenticated) {
    const role = await getUserRole(client, user.id);
    if (role) {
      const dashboardUrl = request.nextUrl.clone();
      dashboardUrl.pathname = "/dashboard";
      return NextResponse.redirect(dashboardUrl);
    }
    // Non-admin authenticated users at "/" fall through to the page,
    // which will redirect them to the unauthorized page client-side.
  }

  return response;
}

export const config = {
  /**
   * Run middleware on all routes except:
   *  - Next.js internals (_next/static, _next/image)
   *  - API routes
   *  - Files with an extension (favicon.ico, etc.)
   */
  matcher: ["/((?!_next/static|_next/image|favicon.ico|.*\\.).*)"],
};
