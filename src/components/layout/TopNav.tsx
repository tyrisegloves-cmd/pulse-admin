"use client";

import React, { useState, useRef, useEffect } from "react";
import {
  Menu,
  Sun,
  Moon,
  Bell,
  Search,
  X,
  Check,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils/cn";
import { useAuth } from "@/hooks/useAuth";
import { UserMenu } from "./UserMenu";

interface TopNavProps {
  onMobileMenuOpen: () => void;
  theme: "light" | "dark";
  onToggleTheme: () => void;
  className?: string;
}

interface Notification {
  id: string;
  title: string;
  description: string;
  time: string;
  read: boolean;
  type: "order" | "prescription" | "stock" | "system";
}

/**
 * Placeholder notifications for the notifications area.
 * These will be replaced with real data from Supabase.
 */
const NOTIFICATIONS: Notification[] = [
  {
    id: "n1",
    title: "New order received",
    description: "Order #ord_8842 placed by Ama Mensah",
    time: "2 min ago",
    read: false,
    type: "order",
  },
  {
    id: "n2",
    title: "Prescription pending",
    description: "Dr. Owusu uploaded a new prescription",
    time: "18 min ago",
    read: false,
    type: "prescription",
  },
  {
    id: "n3",
    title: "Low stock alert",
    description: "Amoxicillin 500mg is below threshold",
    time: "1 hour ago",
    read: false,
    type: "stock",
  },
  {
    id: "n4",
    title: "Backup complete",
    description: "Nightly database backup finished",
    time: "5 hours ago",
    read: true,
    type: "system",
  },
];

/**
 * Top navigation bar.
 *
 * - Mobile hamburger menu trigger
 * - Global search bar
 * - Theme toggle (dark/light)
 * - Notification bell with dropdown
 * - User profile menu
 */
export function TopNav({
  onMobileMenuOpen,
  theme,
  onToggleTheme,
  className,
}: TopNavProps) {
  const { profile } = useAuth();
  const [notifOpen, setNotifOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const notifRef = useRef<HTMLDivElement>(null);

  const unreadCount = NOTIFICATIONS.filter((n) => !n.read).length;

  // Close notification dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (notifRef.current && !notifRef.current.contains(e.target as Node)) {
        setNotifOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Close search on Escape
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSearchOpen(false);
    };
    document.addEventListener("keydown", handleEsc);
    return () => document.removeEventListener("keydown", handleEsc);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-30 flex items-center justify-between h-16 px-4 lg:px-6 border-b border-border backdrop-blur-xl",
        "bg-[var(--color-topnav-bg)]",
        className
      )}
    >
      {/* ── Left section: mobile menu + search ── */}
      <div className="flex items-center gap-3 flex-1 min-w-0">
        {/* Mobile menu button */}
        <button
          onClick={onMobileMenuOpen}
          className="lg:hidden p-2 rounded-lg text-muted-foreground hover:bg-accent hover:text-accent-foreground transition-colors"
          aria-label="Open menu"
        >
          <Menu size={20} />
        </button>

        {/* Search bar — desktop */}
        <div className="relative hidden md:flex items-center max-w-md w-full">
          <Search
            size={16}
            className="absolute left-3 text-muted-foreground pointer-events-none"
          />
          <input
            type="text"
            placeholder="Search medicines, orders, customers..."
            className="w-full h-9 bg-muted/60 border border-border rounded-lg pl-9 pr-4 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent transition-all"
          />
        </div>

        {/* Search icon — mobile (opens overlay) */}
        <button
          onClick={() => setSearchOpen(true)}
          className="md:hidden p-2 rounded-lg text-muted-foreground hover:bg-accent hover:text-accent-foreground transition-colors"
          aria-label="Search"
        >
          <Search size={18} />
        </button>
      </div>

      {/* ── Right section ── */}
      <div className="flex items-center gap-2">
        {/* Theme toggle */}
        <button
          onClick={onToggleTheme}
          className="p-2 rounded-lg text-muted-foreground hover:bg-accent hover:text-accent-foreground transition-colors"
          aria-label={
            theme === "dark" ? "Switch to light mode" : "Switch to dark mode"
          }
          title={theme === "dark" ? "Light mode" : "Dark mode"}
        >
          {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
        </button>

        {/* Notifications */}
        <div className="relative" ref={notifRef}>
          <button
            onClick={() => setNotifOpen(!notifOpen)}
            className="relative p-2 rounded-lg text-muted-foreground hover:bg-accent hover:text-accent-foreground transition-colors"
            aria-label="Notifications"
          >
            <Bell size={18} />
            {unreadCount > 0 && (
              <span className="absolute top-1 right-1 min-w-[16px] h-4 px-1 bg-primary text-primary-foreground rounded-full text-[9px] font-bold flex items-center justify-center ring-2 ring-background">
                {unreadCount}
              </span>
            )}
          </button>

          <AnimatePresence>
            {notifOpen && (
              <motion.div
                initial={{ opacity: 0, y: 8, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 8, scale: 0.96 }}
                transition={{ duration: 0.15 }}
                className="absolute right-0 top-full mt-2 w-80 bg-popover border border-border rounded-xl shadow-2xl shadow-black/10 overflow-hidden z-50"
              >
                <div className="flex items-center justify-between p-4 border-b border-border">
                  <div>
                    <p className="text-sm font-bold text-foreground">
                      Notifications
                    </p>
                    <p className="text-[11px] text-muted-foreground">
                      {unreadCount} unread
                    </p>
                  </div>
                  <button className="text-[11px] font-semibold text-primary hover:underline">
                    Mark all read
                  </button>
                </div>
                <div className="max-h-80 overflow-y-auto divide-y divide-border">
                  {NOTIFICATIONS.map((n) => (
                    <div
                      key={n.id}
                      className={cn(
                        "p-4 hover:bg-accent/50 transition-colors cursor-pointer flex gap-3",
                        !n.read && "bg-primary/5"
                      )}
                    >
                      <div className="flex-shrink-0 mt-0.5">
                        {n.read ? (
                          <div className="w-2 h-2 rounded-full bg-muted-foreground/40" />
                        ) : (
                          <div className="w-2 h-2 rounded-full bg-primary" />
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-bold text-foreground truncate">
                          {n.title}
                        </p>
                        <p className="text-[11px] text-muted-foreground mt-0.5 line-clamp-2">
                          {n.description}
                        </p>
                        <p className="text-[10px] text-muted-foreground/70 mt-1">
                          {n.time}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="p-3 border-t border-border">
                  <button className="w-full text-center text-xs font-semibold text-primary hover:underline py-1">
                    View all notifications
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* User avatar + info — shown inline on desktop, in UserMenu otherwise */}
        <div className="flex items-center gap-2.5 ml-2 pl-2 border-l border-border">
          <UserMenu />
          <div className="hidden sm:block">
            <p className="text-xs font-semibold text-foreground leading-tight">
              {profile?.full_name || "Admin User"}
            </p>
            <p className="text-[10px] text-muted-foreground capitalize">
              {profile?.role?.replace("_", " ") || "Admin"}
            </p>
          </div>
        </div>
      </div>

      {/* ── Mobile search overlay ── */}
      <AnimatePresence>
        {searchOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-background/80 backdrop-blur-sm md:hidden"
            onClick={() => setSearchOpen(false)}
          >
            <motion.div
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -20, opacity: 0 }}
              className="bg-popover border-b border-border p-4"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center gap-2">
                <div className="relative flex-1">
                  <Search
                    size={16}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                  />
                  <input
                    autoFocus
                    type="text"
                    placeholder="Search..."
                    className="w-full h-10 bg-muted/60 border border-border rounded-lg pl-9 pr-4 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                  />
                </div>
                <button
                  onClick={() => setSearchOpen(false)}
                  className="p-2 rounded-lg text-muted-foreground hover:bg-accent"
                  aria-label="Close search"
                >
                  <X size={20} />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
