"use client";

import React, { useState } from "react";
import { useTheme } from "@/hooks/useTheme";
import { usePathname } from "next/navigation";
import { Sidebar } from "./Sidebar";
import { TopNav } from "./TopNav";
import { Breadcrumbs } from "./Breadcrumbs";
import { Footer } from "./Footer";
import { ADMIN_NAV_ITEMS } from "@/types/navigation";

/**
 * Admin Dashboard Shell
 *
 * The main layout wrapper for all authenticated admin pages.
 * Combines: Sidebar + TopNav + Breadcrumbs + Main Content + Footer
 *
 * Features:
 * - Collapsible sidebar (desktop)
 * - Slide-in sidebar (mobile)
 * - Dark/light theme toggle
 * - Auto-generated page title from route
 * - Responsive grid layout
 */
export function AdminShell({ children }: { children: React.ReactNode }) {
  const { theme, toggleTheme, isReady } = useTheme({ forceDark: true });
  const pathname = usePathname();

  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Get current page title from nav config
  const currentNav = ADMIN_NAV_ITEMS.find(
    (item) => item.href === pathname || pathname.startsWith(item.href + "/")
  );

  const pageTitle = currentNav?.label || "Dashboard";
  const pageDescription =
    pathname === "/dashboard"
      ? "Overview of your pharmacy operations"
      : `Manage your ${pageTitle.toLowerCase()}`;

  // Prevent flash of wrong theme
  if (!isReady) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="w-8 h-8 border-4 border-primary/20 border-t-primary rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="flex h-screen overflow-hidden bg-gray-50 dark:bg-background text-foreground">
      {/* ── Sidebar ── */}
      <div className="relative z-20">
        <Sidebar
          collapsed={sidebarCollapsed}
          onToggle={() => setSidebarCollapsed(!sidebarCollapsed)}
          onMobileClose={
            mobileMenuOpen ? () => setMobileMenuOpen(false) : undefined
          }
        />
      </div>

      {/* ── Main content area ── */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden relative z-10">
        {/* Top navigation */}
        <TopNav
          onMobileMenuOpen={() => setMobileMenuOpen(true)}
          theme={theme}
          onToggleTheme={toggleTheme}
        />

        {/* Page content */}
        <main className="flex-1 overflow-y-auto">
          <div className="p-6 lg:p-8 space-y-6">
            {/* Page header with breadcrumbs */}
            <div>
              <Breadcrumbs />
              <div className="flex items-center justify-between">
                <div>
                  <h1 className="text-2xl lg:text-3xl font-extrabold tracking-tight text-foreground border-l-4 border-red-600 pl-3">
                    {pageTitle}
                  </h1>
                  <p className="text-sm text-muted-foreground mt-1">
                    {pageDescription}
                  </p>
                </div>
              </div>
            </div>

            {/* Page content (child routes render here) */}
            <div className="relative z-10">{children}</div>
          </div>

          {/* Footer */}
          <Footer />
        </main>
      </div>
    </div>
  );
}
