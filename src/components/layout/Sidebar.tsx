"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  LayoutDashboard,
  Package,
  ClipboardList,
  Users,
  FileText,
  BarChart3,
  Settings,
  ChevronLeft,
  LogOut,
  Tags,
  Warehouse,
  FileBarChart,
  ShieldCheck,
  User,
  type LucideIcon,
} from "lucide-react";
import { LogoPulse } from "@/components/LogoPulse";
import { cn } from "@/lib/utils/cn";
import { useAuth } from "@/hooks/useAuth";
import { ADMIN_NAV_ITEMS, type NavItem } from "@/types/navigation";

/** Map icon names to Lucide components */
const ICON_MAP: Record<string, LucideIcon> = {
  LayoutDashboard,
  Package,
  ClipboardList,
  Users,
  FileText,
  BarChart3,
  Settings,
  Tags,
  Warehouse,
  FileBarChart,
  ShieldCheck,
  User,
};

interface SidebarProps {
  collapsed: boolean;
  onToggle: () => void;
  onMobileClose?: () => void;
  className?: string;
}

/**
 * Responsive sidebar navigation.
 *
 * - Collapsible on desktop (icon-only mode)
 * - Full overlay on mobile with backdrop
 * - Shows active route highlight
 * - Displays user role badge at the bottom
 * - Supports light and dark themes via CSS variables
 */
export function Sidebar({
  collapsed,
  onToggle,
  onMobileClose,
  className,
}: SidebarProps) {
  const pathname = usePathname();
  const { profile, signOut } = useAuth();

  const isActive = (item: NavItem) =>
    pathname === item.href || pathname.startsWith(item.href + "/");

  const handleSignOut = async () => {
    await signOut();
  };

  const navContent = (
    <div className="flex flex-col h-full">
      {/* Brand header */}
      <div
        className={cn(
          "relative flex items-center border-b border-border p-4",
          collapsed ? "justify-center" : "gap-3"
        )}
      >
        {/* Crimson glow behind the brand mark */}
        <div
          aria-hidden
          className="pointer-events-none absolute -top-10 left-1/2 -translate-x-1/2 w-40 h-40 rounded-full blur-3xl opacity-50"
          style={{
            background:
              "radial-gradient(circle, rgba(220,38,38,0.22) 0%, transparent 70%)",
          }}
        />
        <div className="relative z-10 flex items-center gap-3">
        <LogoPulse size={collapsed ? 32 : 36} />
        <AnimatePresence>
          {!collapsed && (
            <motion.div
              initial={{ opacity: 0, width: 0 }}
              animate={{ opacity: 1, width: "auto" }}
              exit={{ opacity: 0, width: 0 }}
              className="overflow-hidden whitespace-nowrap"
            >
              <h2 className="font-extrabold text-base text-foreground tracking-tight leading-none">
                Pulse Pharma
              </h2>
              <span className="text-[10px] uppercase font-bold text-primary tracking-wider">
                Admin Console
              </span>
            </motion.div>
          )}
        </AnimatePresence>
        </div>
      </div>

      {/* Navigation links */}
      <nav className="flex-1 overflow-y-auto p-3 space-y-1">
        {ADMIN_NAV_ITEMS.map((item) => {
          const Icon = ICON_MAP[item.icon];
          const active = isActive(item);

          return (
            <React.Fragment key={item.href}>
              {item.divider === "before" && (
                <div className="h-px bg-border my-2 mx-1" />
              )}
              <Link
                href={item.href}
                onClick={onMobileClose}
                title={collapsed ? item.label : undefined}
                className={cn(
                  "relative flex items-center gap-3 px-3 py-2.5 rounded-xl font-medium text-sm transition-all duration-200 group",
                  active
                    ? "bg-brand-grad text-white shadow-[var(--shadow-glow)]"
                    : "text-muted-foreground hover:bg-accent hover:text-accent-foreground hover:translate-x-0.5"
                )}
              >
                {/* Active left accent bar */}
                {active && (
                  <span
                    aria-hidden
                    className="absolute -left-3 top-1/2 -translate-y-1/2 h-6 w-1 rounded-full bg-primary shadow-[0_0_12px_2px_rgba(220,38,38,0.6)]"
                  />
                )}
                {Icon && (
                  <Icon
                    size={18}
                    className={cn(
                      "flex-shrink-0 transition-colors",
                      active
                        ? "text-white"
                        : "text-muted-foreground group-hover:text-accent-foreground"
                    )}
                  />
                )}
                <AnimatePresence>
                  {!collapsed && (
                    <motion.span
                      initial={{ opacity: 0, width: 0 }}
                      animate={{ opacity: 1, width: "auto" }}
                      exit={{ opacity: 0, width: 0 }}
                      className="overflow-hidden whitespace-nowrap"
                    >
                      {item.label}
                    </motion.span>
                  )}
                </AnimatePresence>
              </Link>
              {item.divider === "after" && (
                <div className="h-px bg-border my-2 mx-1" />
              )}
            </React.Fragment>
          );
        })}
      </nav>

      {/* User context footer */}
      <div className="border-t border-border p-4 space-y-3">
        {/* User info */}
        <AnimatePresence>
          {!collapsed && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-1"
            >
              <p className="text-[10px] text-muted-foreground uppercase tracking-widest font-semibold">
                Logged In
              </p>
              <p className="text-xs font-bold text-foreground truncate">
                {profile?.full_name || "Admin User"}
              </p>
              {profile?.role && (
                <span
                  className={cn(
                    "inline-block text-[9px] px-1.5 py-0.5 rounded font-bold uppercase border",
                    profile.role === "super_admin"
                      ? "bg-purple-950/50 border-purple-800/30 text-purple-400 dark:bg-purple-950/50 dark:border-purple-800/30 dark:text-purple-400"
                      : "bg-primary/10 border-primary/20 text-primary dark:bg-primary/10 dark:border-primary/20 dark:text-primary"
                  )}
                >
                  {profile.role.replace("_", " ")}
                </span>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Sign out */}
        <button
          onClick={handleSignOut}
          title={collapsed ? "Sign Out" : undefined}
          className={cn(
            "w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-muted-foreground hover:bg-destructive/10 hover:text-destructive transition-colors",
            collapsed && "justify-center"
          )}
        >
          <LogOut size={16} className="flex-shrink-0" />
          <AnimatePresence>
            {!collapsed && (
              <motion.span
                initial={{ opacity: 0, width: 0 }}
                animate={{ opacity: 1, width: "auto" }}
                exit={{ opacity: 0, width: 0 }}
                className="overflow-hidden whitespace-nowrap"
              >
                Sign Out
              </motion.span>
            )}
          </AnimatePresence>
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop sidebar */}
      <aside
        className={cn(
          "hidden lg:flex flex-col border-r border-border transition-all duration-300 flex-shrink-0 glass",
          collapsed ? "w-[72px]" : "w-64",
          className
        )}
      >
        {navContent}

        {/* Collapse toggle — desktop only */}
        <button
          onClick={onToggle}
          className="absolute top-1/2 -translate-y-1/2 -right-3 w-6 h-6 bg-muted border border-border rounded-full flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-accent transition-colors z-10"
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
        >
          <ChevronLeft
            size={12}
            className={cn(
              "transition-transform duration-300",
              collapsed && "rotate-180"
            )}
          />
        </button>
      </aside>

      {/* Mobile sidebar overlay */}
      <AnimatePresence>
        {onMobileClose && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 lg:hidden"
              onClick={onMobileClose}
            />

            {/* Drawer */}
            <motion.aside
              initial={{ x: -280 }}
              animate={{ x: 0 }}
              exit={{ x: -280 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="fixed left-0 top-0 bottom-0 w-64 glass border-r border-border z-50 lg:hidden"
            >
              {navContent}
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
