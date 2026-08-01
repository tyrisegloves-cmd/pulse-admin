import { redirect } from "next/navigation";
import { checkAdminAccess, PUBLIC_SITE_URL } from "@/services/auth-service";
import { AdminGuard } from "@/components/auth/AdminGuard";
import { AdminShell } from "@/components/layout/AdminShell";

/**
 * Admin Route Group Layout (SERVER COMPONENT)
 *
 * This is the PRIMARY server-side gate. It runs on every request to any
 * page under src/app/(admin)/, BEFORE the page renders.
 *
 *  1. No session           → redirect to /login
 *  2. Session but non-admin → redirect to the public website
 *  3. Admin session        → render the admin shell
 *
 * The client-side <AdminGuard /> below is a SECONDARY defense that also
 * handles client-side navigation and session expiry after the initial load.
 *
 * The (admin) route group does NOT add "/admin" to the URL.
 * Pages render at: /dashboard, /medicines, /orders, etc.
 */
export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { status } = await checkAdminAccess();

  if (status === "loading") {
    redirect("/login");
  }

  if (status === "forbidden") {
    // Non-admin (e.g. customer) — bounce to the public website
    redirect(PUBLIC_SITE_URL);
  }

  return (
    <AdminGuard>
      <AdminShell>{children}</AdminShell>
    </AdminGuard>
  );
}
