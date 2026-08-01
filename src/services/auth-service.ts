import { createServerClientApp } from "@/lib/supabase/server";
import { isAdminRole, type UserRole } from "@/types/auth";
import type { UserProfile } from "@/types/auth";

/**
 * Result of a server-side admin access check.
 * `status` tells the caller which redirect (if any) to perform.
 */
export type AdminAccessStatus =
  | "loading" // no session — should go to /login
  | "forbidden" // session exists but role is not admin — go to public site
  | "authorized"; // admin user — allow access

export interface AdminAccessResult {
  status: AdminAccessStatus;
  profile: UserProfile | null;
}

/**
 * Server-side check used by middleware AND Server Components.
 *
 * Reads the session from cookies (no client JS involved) and fetches
 * the user's profile row to verify the role. This is the source of
 * truth for route protection — the client-side AdminGuard is only a
 * secondary defense for client-side navigation.
 *
 * Returns:
 *  - "loading"     → no session, redirect to /login
 *  - "forbidden"   → session exists but role is not admin, redirect to public site
 *  - "authorized"  → allow access
 */
export async function checkAdminAccess(): Promise<AdminAccessResult> {
  const supabase = await createServerClientApp();

  const {
    data: { session },
  } = await supabase.auth.getSession();

  // No session → unauthenticated
  if (!session?.user) {
    return { status: "loading", profile: null };
  }

  // Fetch the user's profile to check the role
  const { data: profileRow } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", session.user.id)
    .single();

  const profile = (profileRow as UserProfile | null) ?? null;
  const role = profile?.role as UserRole | undefined;

  if (!isAdminRole(role)) {
    return { status: "forbidden", profile };
  }

  return { status: "authorized", profile };
}

/**
 * The public website URL. Customers (and any non-admin session) are
 * redirected here instead of being shown the admin portal.
 *
 * Falls back to "/" if not configured.
 */
export const PUBLIC_SITE_URL =
  process.env.NEXT_PUBLIC_PUBLIC_SITE_URL || "/";
