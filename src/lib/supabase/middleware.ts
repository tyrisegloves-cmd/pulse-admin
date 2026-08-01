import { createServerClient, type CookieOptions } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import { ADMIN_ROLES, type UserRole } from "@/types/auth";

/**
 * Create a Supabase client bound to the middleware request/response.
 *
 * The cookies helpers forward auth cookies back onto the response so the
 * refreshed session token is stored in the browser automatically.
 */
export function createMiddlewareClient(request: NextRequest) {
  const response = NextResponse.next({ request });

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!supabaseUrl || !supabaseAnonKey) {
    throw new Error(
      "[Supabase] Missing NEXT_PUBLIC_SUPABASE_URL or NEXT_PUBLIC_SUPABASE_ANON_KEY."
    );
  }

  const client = createServerClient(supabaseUrl, supabaseAnonKey, {
    cookies: {
      getAll() {
        return request.cookies.getAll();
      },
      setAll(cookiesToSet: { name: string; value: string; options: CookieOptions }[]) {
        cookiesToSet.forEach(({ name, value, options }) => {
          request.cookies.set(name, value);
          response.cookies.set(name, value, options);
        });
      },
    },
  });

  return { client, response };
}

/**
 * Resolve the role for a session by reading the profiles row.
 * Returns null if the profile cannot be read (e.g. RLS blocks it)
 * or if the role is not a known admin role.
 */
export async function getUserRole(
  client: ReturnType<typeof createMiddlewareClient>["client"],
  userId: string
): Promise<UserRole | null> {
  const { data } = await client
    .from("profiles")
    .select("role")
    .eq("id", userId)
    .single();

  const role = data?.role as UserRole | undefined;
  if (role && (ADMIN_ROLES as string[]).includes(role)) {
    return role;
  }
  return null;
}
