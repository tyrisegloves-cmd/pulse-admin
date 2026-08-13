"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronRight, Home } from "lucide-react";
import { ADMIN_NAV_ITEMS } from "@/types/navigation";

/**
 * Breadcrumb navigation.
 *
 * Auto-generates breadcrumbs from the current URL path
 * using the admin navigation configuration.
 * Falls back to the raw path segment if no nav item matches.
 */
export function Breadcrumbs() {
  const pathname = usePathname();

  // Skip breadcrumbs on the dashboard home
  if (pathname === "/dashboard") return null;

  const segments = pathname.split("/").filter(Boolean);

  // Find matching nav item for the current path
  const navItem = ADMIN_NAV_ITEMS.find(
    (item) => item.href === `/${segments[0]}`
  );

  interface Crumb {
    label: string;
    href: string;
    icon?: React.ComponentType<{ size?: number }>;
  }

  const crumbs: Crumb[] = [
    { label: "Dashboard", href: "/dashboard", icon: Home },
  ];

  if (navItem) {
    crumbs.push({ label: navItem.label, href: pathname });
  } else if (segments.length > 0) {
    // Fallback: use the path segment
    const label = segments
      .map((s) => s.charAt(0).toUpperCase() + s.slice(1))
      .join(" / ");
    crumbs.push({ label, href: pathname });
  }

  return (
    <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-muted-foreground mb-1">
      {crumbs.map((crumb, index) => {
        const isLast = index === crumbs.length - 1;

        return (
          <React.Fragment key={crumb.href}>
            {index > 0 && <ChevronRight size={12} className="text-border" />}
            {isLast ? (
              <span className="font-semibold text-foreground">
                {crumb.label}
              </span>
            ) : (
              <Link
                href={crumb.href}
                className="hover:text-foreground transition-colors flex items-center gap-1"
              >
                {index === 0 && crumb.icon && <crumb.icon size={12} />}
                <span>{crumb.label}</span>
              </Link>
            )}
          </React.Fragment>
        );
      })}
    </nav>
  );
}
