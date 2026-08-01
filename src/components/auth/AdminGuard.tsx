"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/hooks/useAuth";

/**
 * Admin Route Guard — client-side protection for admin pages.
 *
 * This is the SECOND layer of defense alongside the server middleware:
 * - Middleware handles the initial request (redirects before render)
 * - AdminGuard handles client-side navigation and session expiry
 *
 * Shows a loading screen while auth is resolving, then redirects
 * if the user is not authenticated or lacks admin privileges.
 */
export function AdminGuard({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const { isLoading, isAuthenticated, isAdmin } = useAuth();

  useEffect(() => {
    if (isLoading) return; // Still resolving auth state

    if (!isAuthenticated) {
      router.replace("/login");
    } else if (!isAdmin) {
      router.replace("/unauthorized");
    }
  }, [isLoading, isAuthenticated, isAdmin, router]);

  // Show loading while auth is being resolved
  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-center">
          <div className="w-10 h-10 border-4 border-primary/20 border-t-primary rounded-full animate-spin mx-auto mb-4" />
          <p className="text-sm text-muted-foreground">Verifying access...</p>
        </div>
      </div>
    );
  }

  // Don't render children until we confirm auth + admin
  if (!isAuthenticated || !isAdmin) {
    return null; // Redirect is in progress via useEffect
  }

  return <>{children}</>;
}
