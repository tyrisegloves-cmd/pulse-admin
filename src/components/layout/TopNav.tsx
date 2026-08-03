"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Menu,
  Sun,
  Moon,
  Bell,
  Search,
  X,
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
 * Initial notifications. Held in component state so "Mark all read" can clear
 * the unread count locally. (Will be replaced with real data from Supabase.)
 */
const INITIAL_NOTIFICATIONS: Notification[] = [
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

/** Route each notification type to a relevant admin page. */
const NOTIFICATION_HREF: Record<Notification["type"], string> = {
  order: "/orders",
  prescription: "/prescriptions",
  stock: "/medicines",
  system: "/reports",
};

/**
 * Top navigation bar.
 *
 * - Mobile hamburger menu trigger
 * - Global search bar (submits to /search?q=…)
 * - Theme toggle (dark/light)
 * - Notification bell with dropdown (mark-all-read, per-row links, view-all)
 * - User profile menu
 */
export function TopNav({
  onMobileMenuOpen,
  theme,
  onToggleTheme,
  className,
}: TopNavProps) {
  const router = useRouter();
  const { profile } = useAuth();
  const [notifications, setNotifications] = useState(INITIAL_NOTIFICATIONS);
  const [notifOpen, setNotifOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const notifRef = useRef<HTMLDivElement>(null);

  const unreadCount = notifications.filter((n) => !n.read).length;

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

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const q = searchQuery.trim();
    if (!q) return;
    setSearchOpen(false);
    router.push(`/search?q=${encodeURIComponent(q)}`);
  };

  const markAllRead = () =>
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));

  return (
    <header
      className={cn(
        "sticky top-0 z-30 flex items-center justify-between h-16 px-4 lg:px-6 border-b border-border backdrop-blur-xl",
        "bg-[var(--color-topnav-bg)]",
        // Gradient hairline along the bottom edge
        "after:absolute after:inset-x-0 after:bottom-0 after:h-px",
        "after:bg-gradient-to-r after:from-transparent after:via-primary/40 after:to-transparent",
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
        <form
          onSubmit={handleSearch}
          className="relative hidden md:flex items-center max-w-md w-full group"
        >
          <Search
            size={16}
            className="absolute left-3 text-muted-foreground pointer-events-none group-focus-within:text-primary transition-colors"
          />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search medicines, orders, customers..."
            className="w-full h-9 bg-muted/60 border border-border rounded-lg pl-9 pr-4 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary/40 focus:bg-card transition-all"
          />
        </form>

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
                className="absolute right-0 top-full mt-2 w-80 bg-popover border border-border rounded-xl shadow-[var(--shadow-card-hover)] overflow-hidden z-50"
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
                  <button
                    onClick={markAllRead}
                    className="text-[11px] font-semibold text-primary hover:underline disabled:opacity-50 disabled:no-underline"
                    disabled={unreadCount === 0}
                  >
                    Mark all read
                  </button>
                </div>
                <div className="max-h-80 overflow-y-auto divide-y divide-border">
                  {notifications.map((n) => (
                    <Link
                      key={n.id}
                      href={NOTIFICATION_HREF[n.type]}
                      onClick={() => setNotifOpen(false)}
                      className={cn(
                        "block p-4 hover:bg-accent/50 transition-colors flex gap-3",
                        !n.read && "bg-primary/5"
                      )}
                    >
                      <div className="flex-shrink-0 mt-0.5">
                        {n.read ? (
                          <div className="w-2 h-2 rounded-full bg-muted-foreground/40" />
                        ) : (
                          <div className="w-2 h-2 rounded-full bg-primary shadow-[0_0_8px_1px_rgba(220,38,38,0.6)]" />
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
                    </Link>
                  ))}
                </div>
                <div className="p-3 border-t border-border">
                  <Link
                    href="/notifications"
                    onClick={() => setNotifOpen(false)}
                    className="block w-full text-center text-xs font-semibold text-primary hover:underline py-1"
                  >
                    View all notifications
                  </Link>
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
              <form onSubmit={handleSearch} className="flex items-center gap-2">
                <div className="relative flex-1">
                  <Search
                    size={16}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                  />
                  <input
                    autoFocus
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search..."
                    className="w-full h-10 bg-muted/60 border border-border rounded-lg pl-9 pr-4 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/40"
                  />
                </div>
                <button
                  type="button"
                  onClick={() => setSearchOpen(false)}
                  className="p-2 rounded-lg text-muted-foreground hover:bg-accent"
                  aria-label="Close search"
                >
                  <X size={20} />
                </button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
