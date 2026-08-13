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
                <div className="relative flex items-center gap-3">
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
              <span className="text-[10px] uppercase font-bold text-red-600 dark:text-red-400 tracking-wider">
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
                aria-current={active ? "page" : undefined}
                className={cn(
                  "relative flex items-center gap-3 rounded-xl font-medium text-sm transition-all duration-200 group",
                  collapsed ? "justify-center px-0 py-2.5" : "px-3 py-2.5",
                  active
                    ? "bg-red-600 text-white"
                    : "text-slate-600 hover:text-slate-900 hover:bg-slate-100 dark:text-slate-400 dark:hover:text-white dark:hover:bg-slate-800"
                )}
              >
                {Icon && (
                    <Icon
                    size={18}
                    className={cn(
                      "flex-shrink-0 transition-colors",
                      active
                        ? "text-white"
                        : "text-slate-600 group-hover:text-slate-900 dark:text-slate-400 dark:group-hover:text-white"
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
                      ? "bg-purple-500/20 border-purple-400/30 text-purple-600 dark:text-purple-300"
                      : "bg-red-500/20 border-red-400/30 text-red-600 dark:text-red-300"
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
            "w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white transition-colors",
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
          "hidden lg:flex flex-col border-r border-border transition-all duration-300 flex-shrink-0 bg-card dark:bg-slate-900",
          collapsed ? "w-[72px]" : "w-64",
          className
        )}
      >
        {navContent}

        {/* Collapse toggle — desktop only */}
        <button
          onClick={onToggle}
          className="absolute top-1/2 -translate-y-1/2 -right-4 w-8 h-8 bg-slate-100 border border-slate-200 rounded-full flex items-center justify-center text-slate-600 hover:text-slate-900 hover:bg-slate-200 dark:bg-slate-800 dark:border-slate-700 dark:text-slate-300 dark:hover:text-white dark:hover:bg-slate-700 transition-colors z-10"
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
        >
          <ChevronLeft
            size={14}
            className={cn(
              "transition-transform duration-300",
              collapsed && "rotate-180"
            )}
          />
        </button>
      </aside>

      {/* Mobile sidebar overlay */}
      <AnimatePresence>
        {/* Backdrop */}
        {onMobileClose && (
          <motion.div
            key="mobile-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 lg:hidden"
            onClick={onMobileClose}
          />
        )}

        {/* Drawer */}
        {onMobileClose && (
          <motion.aside
            key="mobile-drawer"
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="fixed left-0 top-0 bottom-0 w-64 bg-card dark:bg-slate-900 border-r border-border z-50 lg:hidden"
          >
            {navContent}
          </motion.aside>
        )}
      </AnimatePresence>
    </>
  );
}
