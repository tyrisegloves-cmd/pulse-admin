"use client";

import React from "react";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowUpRight,
  Eye,
} from "lucide-react";
import { StatCard } from "@/components/ui/StatCard";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { QuickActionButton } from "@/components/ui/QuickActionButton";
import {
  MOCK_STATS,
  MOCK_RECENT_ORDERS,
  MOCK_LOW_STOCK,
  MOCK_RECENT_CUSTOMERS,
  MOCK_QUICK_ACTIONS,
} from "@/lib/data/dashboard-mock";
import { cn } from "@/lib/utils/cn";

/**
 * Dashboard Homepage
 *
 * The main admin dashboard showing:
 * - KPI stat cards (medicines, customers, orders, prescriptions, revenue)
 * - Quick action buttons
 * - Recent orders table
 * - Low stock alerts
 * - Recent customer registrations
 *
 * All data is currently sourced from mock data and will be connected
 * to Supabase in a later phase.
 */

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      {/* ─── KPI Stat Cards ─── */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {MOCK_STATS.map((stat) => (
          <StatCard key={stat.label} data={stat} />
        ))}
      </div>

      {/* ─── Quick Actions ─── */}
      <section>
        <h2 className="text-base font-bold text-foreground mb-3">
          Quick Actions
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {MOCK_QUICK_ACTIONS.map((action) => (
            <QuickActionButton key={action.label} action={action} />
          ))}
        </div>
      </section>

      {/* ─── Two-Column Layout: Orders + Low Stock ─── */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Recent Orders — takes 2 columns */}
        <div className="xl:col-span-2 bg-white dark:bg-card border border-gray-200 dark:border-border rounded-xl overflow-hidden shadow-sm">
          <div className="flex items-center justify-between p-5 border-b border-border">
            <div>
              <h2 className="text-base font-bold text-foreground">
                Recent Orders
              </h2>
              <p className="text-xs text-muted-foreground mt-0.5">
                Latest customer order activity
              </p>
            </div>
            <Link
              href="/orders"
              className="text-xs font-medium text-primary hover:underline flex items-center gap-1 transition-colors"
            >
              <span>View All</span>
              <ArrowUpRight size={12} />
            </Link>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-border text-[11px] text-gray-500 dark:text-muted-foreground font-semibold uppercase tracking-wider bg-gray-50 dark:bg-muted/30">
                  <th className="px-5 py-3">Order</th>
                  <th className="px-5 py-3">Customer</th>
                  <th className="px-5 py-3">Items</th>
                  <th className="px-5 py-3">Total</th>
                  <th className="px-5 py-3">Status</th>
                  <th className="px-5 py-3">Rx</th>
                  <th className="px-5 py-3">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {MOCK_RECENT_ORDERS.map((order) => (
                  <tr key={order.id} className="group hover:bg-gray-50 dark:hover:bg-accent/40 transition-colors">
                    <td className="px-5 py-3.5">
                      <Link
                        href={`/orders/${order.id}`}
                        className="font-bold text-muted-foreground text-xs group-hover:text-primary transition-colors"
                      >
                        #{order.id.slice(0, 8)}
                      </Link>
                    </td>
                    <td className="px-5 py-3.5">
                      <Link
                        href={`/orders/${order.id}`}
                        className="block"
                      >
                        <span className="font-semibold text-foreground text-xs block">
                          {order.customerName}
                        </span>
                        <span className="text-[11px] text-muted-foreground">
                          {order.customerPhone}
                        </span>
                      </Link>
                    </td>
                    <td className="px-5 py-3.5 text-xs text-muted-foreground">
                      {order.items}
                    </td>
                    <td className="px-5 py-3.5 font-bold text-foreground text-xs">
                      GH₵ {order.total.toFixed(2)}
                    </td>
                    <td className="px-5 py-3.5">
                      <StatusBadge variant={order.status} />
                    </td>
                    <td className="px-5 py-3.5">
                      {order.prescription ? (
                        <Eye size={14} className="text-amber-500" />
                      ) : (
                        <span className="text-muted-foreground text-[11px]">—</span>
                      )}
                    </td>
                    <td className="px-5 py-3.5 text-xs text-muted-foreground">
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

        {/* Low Stock Alerts — takes 1 column */}
        <div className="bg-white dark:bg-card border border-gray-200 dark:border-border rounded-xl overflow-hidden shadow-sm">
          <div className="flex items-center justify-between p-5 border-b border-border">
            <div>
              <h2 className="text-base font-bold text-foreground flex items-center gap-2">
                <AlertTriangle size={16} className="text-orange-500" />
                Low Stock
              </h2>
              <p className="text-xs text-muted-foreground mt-0.5">
                Medicines below threshold
              </p>
            </div>
            <Link
              href="/medicines"
              className="text-xs font-medium text-primary hover:underline flex items-center gap-1 transition-colors"
            >
              <span>View All</span>
              <ArrowUpRight size={12} />
            </Link>
          </div>

          <div className="p-4 space-y-3">
            {MOCK_LOW_STOCK.map((item) => {
              const percentage = Math.min(
                (item.currentStock / item.threshold) * 100,
                100
              );

              return (
                <div
                  key={item.id}
                  className="p-3 rounded-xl bg-muted/30 border border-border hover:border-primary/40 transition-colors"
                >
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <p className="text-xs font-bold text-foreground leading-tight">
                        {item.name}
                      </p>
                      <p className="text-[10px] text-muted-foreground mt-0.5">
                        {item.brand} · {item.category}
                      </p>
                    </div>
                    <StatusBadge
                      variant="low_stock"
                      label={`${item.currentStock} left`}
                    />
                  </div>

                  {/* Stock level bar */}
                  <div className="w-full h-1.5 bg-muted rounded-full overflow-hidden">
                    <div
                      className={cn(
                        "h-full rounded-full transition-all",
                        percentage < 20
                          ? "bg-red-500"
                          : percentage < 50
                          ? "bg-orange-500"
                          : "bg-yellow-500"
                      )}
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                  <p className="text-[10px] text-muted-foreground mt-1">
                    Threshold: {item.threshold} units
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* ─── Revenue Overview ─── */}
      <div className="bg-white dark:bg-card border border-gray-200 dark:border-border rounded-xl p-6 shadow-sm">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-base font-bold text-foreground">
              Revenue Overview
            </h2>
            <p className="text-xs text-muted-foreground mt-0.5">
              Monthly revenue breakdown
            </p>
          </div>
          <Link
            href="/reports"
            className="text-xs font-medium text-primary hover:underline flex items-center gap-1 transition-colors"
          >
            <span>Full Analytics</span>
            <ArrowUpRight size={12} />
          </Link>
        </div>

        {/* Simple bar chart placeholder */}
        <div className="grid grid-cols-12 gap-2 items-end h-32">
          {[
            { month: "Jan", value: 55 },
            { month: "Feb", value: 72 },
            { month: "Mar", value: 65 },
            { month: "Apr", value: 80 },
            { month: "May", value: 68 },
            { month: "Jun", value: 90 },
            { month: "Jul", value: 85 },
            { month: "Aug", value: 78 },
            { month: "Sep", value: 95 },
            { month: "Oct", value: 88 },
            { month: "Nov", value: 70 },
            { month: "Dec", value: 100 },
          ].map((bar) => (
            <div
              key={bar.month}
              className="flex flex-col items-center gap-1.5"
            >
              <div
                  className="w-full relative rounded-t-md overflow-hidden bg-gray-100 dark:bg-muted group/bar"
                style={{ height: `${bar.value * 1.2}px` }}
              >
                <div
                  className="absolute inset-0 bg-red-500 hover:bg-red-600 rounded-t-md transition-colors duration-300 group-hover/bar:bg-red-600"
                  style={{ height: `${bar.value}%` }}
                />
              </div>
              <span className="text-[9px] text-muted-foreground font-medium">
                {bar.month}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* ─── Recent Customer Registrations ─── */}
      <div className="bg-white dark:bg-card border border-gray-200 dark:border-border rounded-xl overflow-hidden shadow-sm">
        <div className="flex items-center justify-between p-5 border-b border-border">
          <div>
            <h2 className="text-base font-bold text-foreground">
              Recent Registrations
            </h2>
            <p className="text-xs text-muted-foreground mt-0.5">
              Newly registered customers
            </p>
          </div>
          <Link
            href="/customers"
            className="text-xs font-medium text-primary hover:underline flex items-center gap-1 transition-colors"
          >
            <span>View All</span>
            <ArrowUpRight size={12} />
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
                <tr className="border-b border-border text-[11px] text-gray-500 dark:text-muted-foreground font-semibold uppercase tracking-wider bg-gray-50 dark:bg-muted/30">
                <th className="px-5 py-3">Customer</th>
                <th className="px-5 py-3">Contact</th>
                <th className="px-5 py-3">Registered</th>
                <th className="px-5 py-3">Orders</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {MOCK_RECENT_CUSTOMERS.map((customer) => (
                <tr key={customer.id} className="group hover:bg-accent/40 transition-colors">
                  <td className="px-5 py-3.5">
                    <Link
                      href={`/customers/${customer.id}`}
                      className="flex items-center gap-3"
                    >
                      <div className="w-8 h-8 rounded-full bg-brand-grad flex items-center justify-center text-xs font-bold text-white flex-shrink-0 shadow-sm shadow-primary/30">
                        {customer.name.charAt(0)}
                      </div>
                      <div>
                        <span className="font-semibold text-foreground text-xs block group-hover:text-primary transition-colors">
                          {customer.name}
                        </span>
                        <span className="text-[11px] text-muted-foreground">
                          {customer.email}
                        </span>
                      </div>
                    </Link>
                  </td>
                  <td className="px-5 py-3.5 text-xs text-muted-foreground">
                    {customer.phone}
                  </td>
                  <td className="px-5 py-3.5 text-xs text-muted-foreground">
                    {new Date(customer.date).toLocaleDateString("en-GB", {
                      day: "2-digit",
                      month: "short",
                      year: "numeric",
                    })}
                  </td>
                  <td className="px-5 py-3.5">
                    <span
                      className={cn(
                        "text-xs font-bold",
                        customer.orders === 0
                          ? "text-muted-foreground"
                          : "text-foreground"
                      )}
                    >
                      {customer.orders}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
