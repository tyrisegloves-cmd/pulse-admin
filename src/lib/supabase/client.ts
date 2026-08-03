import { createBrowserClient } from "@supabase/ssr";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error(
    "[Supabase] Missing NEXT_PUBLIC_SUPABASE_URL or NEXT_PUBLIC_SUPABASE_ANON_KEY in environment variables."
  );
}

/**
 * Browser-side Supabase client (SSR-compatible).
 *
 * IMPORTANT: this MUST use @supabase/ssr's createBrowserClient (not the plain
 * createClient from @supabase/supabase-js). createBrowserClient persists the
 * session in COOKIES, which the middleware and Server Components read via the
 * matching createServerClient. With the plain client the session lands only in
 * localStorage, the server never sees it, and the user bounces endlessly
 * between /login and /dashboard (appears to hang on a loading spinner).
 */
export const supabase = createBrowserClient(supabaseUrl, supabaseAnonKey);
