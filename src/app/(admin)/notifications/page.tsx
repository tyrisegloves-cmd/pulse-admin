"use client";

import React, { useState } from "react";
import {
  Bell,
  Package,
  FileText,
  AlertTriangle,
  CheckCircle2,
} from "lucide-react";
import { cn } from "@/lib/utils/cn";

interface NotificationItem {
  id: string;
  title: string;
  description: string;
  time: string;
  read: boolean;
  type: "order" | "prescription" | "stock" | "system";
}

const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  {
    id: "n1",
    title: "New order received",
    description: "Order #ord_8842 placed by Ama Mensah — 3 items, GH₵ 142.50",
    time: "2 min ago",
    read: false,
    type: "order",
  },
  {
    id: "n2",
    title: "Prescription pending verification",
    description: "Dr. Owusu uploaded a new prescription for Kofi Boateng",
    time: "18 min ago",
    read: false,
    type: "prescription",
  },
  {
    id: "n3",
    title: "Low stock alert",
    description: "Amoxicillin 500mg is below the minimum threshold (8 units left)",
    time: "1 hour ago",
    read: false,
    type: "stock",
  },
  {
    id: "n4",
    title: "Backup complete",
    description: "Nightly database backup finished successfully",
    time: "5 hours ago",
    read: true,
    type: "system",
  },
  {
    id: "n5",
    title: "New customer registered",
    description: "Efua Thompson created an account via the mobile app",
    time: "6 hours ago",
    read: true,
    type: "system",
  },
  {
    id: "n6",
    title: "Order delivered",
    description: "Order #ord_m3n4 delivered to Abena Osei — signed at gate",
    time: "Yesterday",
    read: true,
    type: "order",
  },
];

const TYPE_ICON: Record<NotificationItem["type"], typeof Bell> = {
  order: Package,
  prescription: FileText,
  stock: AlertTriangle,
  system: CheckCircle2,
};

const TYPE_COLOR: Record<NotificationItem["type"], string> = {
  order: "text-blue-400 bg-blue-950/50 border-blue-800/30",
  prescription: "text-amber-400 bg-amber-950/50 border-amber-800/30",
  stock: "text-orange-400 bg-orange-950/50 border-orange-800/30",
  system: "text-emerald-400 bg-emerald-950/50 border-emerald-800/30",
};

/**
 * Full notifications page.
 *
 * Displays all notifications with mark-as-read and bulk actions.
 * Data is local state; will be replaced with Supabase-backed queries.
 */
export default function NotificationsPage() {
  const [notifications, setNotifications] = useState(INITIAL_NOTIFICATIONS);

  const unreadCount = notifications.filter((n) => !n.read).length;

  const markAllRead = () =>
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));

  const markRead = (id: string) =>
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    );

  return (
    <div className="space-y-6">
      {/* Header bar */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-brand-grad flex items-center justify-center shadow-[var(--shadow-glow)]">
            <Bell size={18} className="text-white" />
          </div>
          <div>
            <h2 className="text-sm font-bold text-foreground">
              {unreadCount > 0
                ? `${unreadCount} unread notification${unreadCount > 1 ? "s" : ""}`
                : "All caught up"}
            </h2>
            <p className="text-xs text-muted-foreground">
              {notifications.length} total
            </p>
          </div>
        </div>

        {unreadCount > 0 && (
          <button
            onClick={markAllRead}
            className="text-xs font-semibold text-primary hover:underline"
          >
            Mark all as read
          </button>
        )}
      </div>

      {/* Notification list */}
      <div className="bg-white dark:bg-card border border-gray-200 dark:border-border rounded-xl shadow-sm overflow-hidden divide-y divide-border">
        {notifications.map((n) => {
          const Icon = TYPE_ICON[n.type];

          return (
            <button
              key={n.id}
              onClick={() => markRead(n.id)}
              className={cn(
                "w-full flex items-start gap-4 p-5 text-left transition-colors hover:bg-accent/40",
                !n.read && "bg-primary/[0.03]"
              )}
            >
              <div
                className={cn(
                  "flex-shrink-0 w-9 h-9 rounded-xl flex items-center justify-center border transition-transform",
                  TYPE_COLOR[n.type]
                )}
              >
                <Icon size={16} />
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p
                      className={cn(
                        "text-sm font-semibold text-foreground leading-tight",
                        !n.read && "font-bold"
                      )}
                    >
                      {n.title}
                    </p>
                    <p className="text-xs text-muted-foreground mt-1 leading-relaxed">
                      {n.description}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 flex-shrink-0 mt-0.5">
                    {!n.read && (
                      <div className="w-2 h-2 rounded-full bg-primary shadow-[0_0_8px_1px_rgba(220,38,38,0.6)]" />
                    )}
                    <span className="text-[11px] text-muted-foreground whitespace-nowrap">
                      {n.time}
                    </span>
                  </div>
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
