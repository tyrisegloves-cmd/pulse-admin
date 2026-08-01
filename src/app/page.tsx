"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/hooks/useAuth";

/**
 * Root page — redirects to /dashboard or /login based on auth state.
 * This page intentionally has no visible UI; it acts as a router guard.
 */
export default function HomePage() {
  const router = useRouter();
  const { isLoading, isAuthenticated, isAdmin } = useAuth();

  useEffect(() => {
    if (isLoading) return; // Wait for auth resolution

    if (isAuthenticated && isAdmin) {
      router.replace("/dashboard");
    } else if (isAuthenticated && !isAdmin) {
      router.replace("/unauthorized");
    } else {
      router.replace("/login");
    }
  }, [isLoading, isAuthenticated, isAdmin, router]);

  // Loading screen while auth is resolving
  return (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <div className="text-center">
        <div className="w-10 h-10 border-4 border-primary/20 border-t-primary rounded-full animate-spin mx-auto mb-4" />
        <p className="text-sm text-muted-foreground">Loading...</p>
      </div>
    </div>
  );
}
