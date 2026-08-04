"use client";

import React, { useMemo } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Eye, AlertTriangle } from "lucide-react";
import { StatCard } from "@/components/ui/StatCard";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { QuickActionButton } from "@/components/ui/QuickActionButton";
import { SalesChart } from "@/components/dashboard/SalesChart";
import { InventoryStatus } from "@/components/dashboard/InventoryStatus";
import { ExpiryAlerts } from "@/components/dashboard/ExpiryAlerts";
import { TopMedicines } from "@/components/dashboard/TopMedicines";
import {
  MOCK_STATS,
  MOCK_RECENT_ORDERS,
  MOCK_LOW_STOCK,
  MOCK_QUICK_ACTIONS,
} from "@/lib/data/dashboard-mock";
import { cn } from "@/lib/utils/cn";

/**
 * Dashboard Homepage
 *
 * A premium pharmacy admin overview composed of:
 * - KPI stat cards
 * - Sales analytics (recharts) + inventory status
 * - Recent orders table + low stock & expiry alerts
 * - Top-selling medicines + quick actions
 *
 * All data is currently sourced from mock data and will be connected
 * to Supabase in a later phase.
 */

// Staggered entrance animation variants
const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.08 },
  },
};

const item = {
  hidden: { opacity: 0, y: 16 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: "easeOut" as const },
  },
};

/** Time-of-day greeting for the dashboard header. */
function getGreeting() {
  const hour = new Date().getHours();
  if (hour < 12) return "Good morning";
  if (hour < 18) return "Good afternoon";
  return "Good evening";
}

export default function DashboardPage() {
  const greeting = useMemo(() => getGreeting(), []);
  const today = useMemo(
    () =>
      new Date().toLocaleDateString("en-GB", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric",
      }),
    []
  );

  return (
    <motion.div
      variants={container}
      initial="hidden"
      animate="show"
      className="space-y-6"
    >
      {/* ─── Greeting Header ─── */}
      <motion.div variants={item} className="flex items-end justify-between">
        <div>
          <h1 className="text-xl sm:text-2xl font-extrabold tracking-tight text-gray-900 dark:text-white">
            {greeting}, Admin 👋
          </h1>
          <p className="text-xs text-gray-500 dark:text-slate-400 mt-1">
            {today}
          </p>
        </div>
      </motion.div>

      {/* ─── KPI Stat Cards ─── */}
      <motion.div
        variants={item}
        className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-6 gap-4"
      >
        {MOCK_STATS.map((stat) => (
          <StatCard key={stat.label} data={stat} />
        ))}
      </motion.div>

      {/* ─── Row: Sales Analytics + Inventory Status ─── */}
      <motion.div
        variants={item}
        className="grid grid-cols-1 xl:grid-cols-3 gap-6"
      >
        <div className="xl:col-span-2">
          <SalesChart />
        </div>
        <div>
          <InventoryStatus />
        </div>
      </motion.div>

      {/* ─── Row: Recent Orders + Alerts ─── */}
      <motion.div
        variants={item}
        className="grid grid-cols-1 xl:grid-cols-3 gap-6"
      >
        {/* Recent Orders — takes 2 columns */}
        <div className="xl:col-span-2 bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded-xl overflow-hidden shadow-sm">
          <div className="flex items-center justify-between p-5 border-b border-gray-100 dark:border-slate-800">
            <div>
              <h2 className="text-base font-bold text-gray-900 dark:text-white">
                Recent Orders
              </h2>
              <p className="text-xs text-gray-500 dark:text-slate-400 mt-0.5">
                Latest customer order activity
              </p>
            </div>
            <Link
              href="/orders"
              className="text-xs font-semibold text-red-600 dark:text-red-400 hover:underline flex items-center gap-1 transition-colors"
            >
              <span>View All</span>
              <ArrowUpRight size={12} />
            </Link>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-gray-100 dark:border-slate-800 text-[11px] text-gray-500 dark:text-slate-400 font-semibold uppercase tracking-wider bg-gray-50 dark:bg-slate-800/50">
                  <th className="px-5 py-3">Order</th>
                  <th className="px-5 py-3">Customer</th>
                  <th className="px-5 py-3">Items</th>
                  <th className="px-5 py-3">Total</th>
                  <th className="px-5 py-3">Status</th>
                  <th className="px-5 py-3">Rx</th>
                  <th className="px-5 py-3">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 dark:divide-slate-800">
                {MOCK_RECENT_ORDERS.map((order) => (
                  <tr
                    key={order.id}
                    className="group hover:bg-gray-50 dark:hover:bg-slate-800/50 transition-colors"
                  >
                    <td className="px-5 py-3.5">
                      <Link
                        href={`/orders/${order.id}`}
                        className="font-bold text-gray-400 dark:text-slate-500 text-xs group-hover:text-red-600 dark:group-hover:text-red-400 transition-colors"
                      >
                        #{order.id.slice(0, 8)}
                      </Link>
                    </td>
                    <td className="px-5 py-3.5">
                      <Link href={`/orders/${order.id}`} className="block">
                        <span className="font-semibold text-gray-900 dark:text-white text-xs block">
                          {order.customerName}
                        </span>
                        <span className="text-[11px] text-gray-500 dark:text-slate-400">
                          {order.customerPhone}
                        </span>
                      </Link>
                    </td>
                    <td className="px-5 py-3.5 text-xs text-gray-500 dark:text-slate-400">
                      {order.items}
                    </td>
                    <td className="px-5 py-3.5 font-bold text-gray-900 dark:text-white text-xs">
                      GH₵ {order.total.toFixed(2)}
                    </td>
                    <td className="px-5 py-3.5">
                      <StatusBadge variant={order.status} />
                    </td>
                    <td className="px-5 py-3.5">
                      {order.prescription ? (
                        <Eye
                          size={14}
                          className="text-amber-500"
                          aria-label="Prescription required"
                        />
                      ) : (
                        <span className="text-gray-300 dark:text-slate-600 text-[11px]">
                          —
                        </span>
                      )}
                    </td>
                    <td className="px-5 py-3.5 text-xs text-gray-500 dark:text-slate-400">
                      {new Date(order.date).toLocaleDateString("en-GB", {
                        day: "2-digit",
                        month: "short",
                      })}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Alerts column: Low Stock + Expiry stacked */}
        <div className="space-y-6">
          {/* Low Stock */}
          <div className="bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded-xl p-5 lg:p-6 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-lg bg-orange-50 dark:bg-orange-950/40 flex items-center justify-center">
                  <AlertTriangle
                    size={18}
                    className="text-orange-600 dark:text-orange-400"
                  />
                </div>
                <div>
                  <h2 className="text-base font-bold text-gray-900 dark:text-white">
                    Low Stock
                  </h2>
                  <p className="text-xs text-gray-500 dark:text-slate-400 mt-0.5">
                    Below threshold
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              {MOCK_LOW_STOCK.map((item) => {
                const percentage = Math.min(
                  (item.currentStock / item.threshold) * 100,
                  100
                );
                return (
                  <div
                    key={item.id}
                    className="p-3 rounded-lg bg-gray-50 dark:bg-slate-800/50 border border-gray-100 dark:border-slate-800"
                  >
                    <div className="flex items-start justify-between mb-2">
                      <div className="min-w-0">
                        <p className="text-xs font-semibold text-gray-900 dark:text-white truncate">
                          {item.name}
                        </p>
                        <p className="text-[10px] text-gray-500 dark:text-slate-400 mt-0.5">
                          {item.brand} · {item.category}
                        </p>
                      </div>
                      <StatusBadge
                        variant="low_stock"
                        label={`${item.currentStock} left`}
                      />
                    </div>
                    <div className="w-full h-1.5 bg-gray-200 dark:bg-slate-700 rounded-full overflow-hidden">
                      <div
                        className={cn(
                          "h-full rounded-full transition-all duration-700",
                          percentage < 20
                            ? "bg-red-500"
                            : percentage < 50
                            ? "bg-orange-500"
                            : "bg-yellow-500"
                        )}
                        style={{ width: `${percentage}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </motion.div>

      {/* ─── Row: Expiry Alerts ─── */}
      <motion.div variants={item}>
        <ExpiryAlerts />
      </motion.div>

      {/* ─── Row: Top Medicines + Quick Actions ─── */}
      <motion.div
        variants={item}
        className="grid grid-cols-1 xl:grid-cols-2 gap-6"
      >
        <TopMedicines />

        {/* Quick Actions */}
        <div className="bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded-xl p-5 lg:p-6 shadow-sm">
          <div className="mb-5">
            <h2 className="text-base font-bold text-gray-900 dark:text-white">
              Quick Actions
            </h2>
            <p className="text-xs text-gray-500 dark:text-slate-400 mt-0.5">
              Common administrative tasks
            </p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {MOCK_QUICK_ACTIONS.map((action) => (
              <QuickActionButton key={action.label} action={action} />
            ))}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
