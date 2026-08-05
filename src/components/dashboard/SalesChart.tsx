"use client";

import React from "react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { TrendingUp, TrendingDown } from "lucide-react";
import { MOCK_SALES_DATA } from "@/lib/data/dashboard-mock";

/** Local tooltip prop shape (kept version-independent of recharts internals). */
interface ChartTooltipProps {
  active?: boolean;
  payload?: Array<{ dataKey?: string | number; value?: number | string }>;
  label?: string | number;
}

/**
 * Custom tooltip for the sales analytics chart.
 * Styled as a clean white card that matches the dashboard theme.
 */
function ChartTooltip({ active, payload, label }: ChartTooltipProps) {
  if (!active || !payload || payload.length === 0) return null;

  const revenue = payload.find((p) => p.dataKey === "revenue")?.value as
    | number
    | undefined;
  const orders = payload.find((p) => p.dataKey === "orders")?.value as
    | number
    | undefined;

  return (
    <div className="bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-700 rounded-lg shadow-lg p-3 text-xs">
      <p className="font-semibold text-gray-900 dark:text-white mb-2">
        {label} 2026
      </p>
      <div className="space-y-1">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-red-500" />
          <span className="text-gray-500 dark:text-slate-400">Revenue:</span>
          <span className="font-bold text-gray-900 dark:text-white">
            GH₵ {revenue?.toLocaleString()}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-slate-400" />
          <span className="text-gray-500 dark:text-slate-400">Orders:</span>
          <span className="font-bold text-gray-900 dark:text-white">
            {orders?.toLocaleString()}
          </span>
        </div>
      </div>
    </div>
  );
}

/**
 * Sales Analytics chart section.
 *
 * Renders a smooth area chart of monthly revenue with an overlaid orders
 * trend line, plus summary stats (total revenue, total orders, growth).
 * Uses recharts for smooth entrance animations and a responsive layout.
 */
export function SalesChart() {
  const totalRevenue = MOCK_SALES_DATA.reduce((sum, d) => sum + d.revenue, 0);
  const totalOrders = MOCK_SALES_DATA.reduce((sum, d) => sum + d.orders, 0);

  // Compare last month vs previous month for growth indicator
  const last = MOCK_SALES_DATA[MOCK_SALES_DATA.length - 1];
  const prev = MOCK_SALES_DATA[MOCK_SALES_DATA.length - 2];
  const revenueGrowth = prev
    ? ((last.revenue - prev.revenue) / prev.revenue) * 100
    : 0;
  const ordersGrowth = prev
    ? ((last.orders - prev.orders) / prev.orders) * 100
    : 0;

  return (
    <div className="bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded-xl p-5 lg:p-6 shadow-sm">
      {/* Header + summary stats */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div>
          <h2 className="text-base font-bold text-gray-900 dark:text-white">
            Sales Analytics
          </h2>
          <p className="text-xs text-gray-500 dark:text-slate-400 mt-0.5">
            Revenue and order volume · 2026
          </p>
        </div>
        <div className="flex items-center gap-5">
          <div>
            <p className="text-[10px] uppercase tracking-wider font-semibold text-gray-500 dark:text-slate-400">
              Total Revenue
            </p>
            <div className="flex items-center gap-1.5">
              <p className="text-lg font-bold text-gray-900 dark:text-white">
                GH₵ {totalRevenue.toLocaleString()}
              </p>
              <span
                className={`flex items-center text-[11px] font-semibold ${
                  revenueGrowth >= 0 ? "text-green-500" : "text-red-500"
                }`}
              >
                {revenueGrowth >= 0 ? (
                  <TrendingUp size={12} />
                ) : (
                  <TrendingDown size={12} />
                )}
                {Math.abs(revenueGrowth).toFixed(1)}%
              </span>
            </div>
          </div>
          <div className="h-8 w-px bg-gray-200 dark:bg-slate-700" />
          <div>
            <p className="text-[10px] uppercase tracking-wider font-semibold text-gray-500 dark:text-slate-400">
              Total Orders
            </p>
            <div className="flex items-center gap-1.5">
              <p className="text-lg font-bold text-gray-900 dark:text-white">
                {totalOrders.toLocaleString()}
              </p>
              <span
                className={`flex items-center text-[11px] font-semibold ${
                  ordersGrowth >= 0 ? "text-green-500" : "text-red-500"
                }`}
              >
                {ordersGrowth >= 0 ? (
                  <TrendingUp size={12} />
                ) : (
                  <TrendingDown size={12} />
                )}
                {Math.abs(ordersGrowth).toFixed(1)}%
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Chart */}
      <div className="w-full h-64">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={MOCK_SALES_DATA}
            margin={{ top: 10, right: 10, left: 0, bottom: 0 }}
          >
            <defs>
              <linearGradient id="revenueGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#ef4444" stopOpacity={0.3} />
                <stop offset="100%" stopColor="#ef4444" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="ordersGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#64748b" stopOpacity={0.15} />
                <stop offset="100%" stopColor="#64748b" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid
              strokeDasharray="3 3"
              stroke="currentColor"
              className="text-gray-200 dark:text-slate-800"
              vertical={false}
            />
            <XAxis
              dataKey="month"
              tick={{ fontSize: 11, fill: "currentColor" }}
              className="text-gray-400 dark:text-slate-500"
              tickLine={false}
              axisLine={false}
            />
            <YAxis
              tick={{ fontSize: 11, fill: "currentColor" }}
              className="text-gray-400 dark:text-slate-500"
              tickLine={false}
              axisLine={false}
              tickFormatter={(v: number) => `${v / 1000}k`}
            />
            <Tooltip
              content={<ChartTooltip />}
              cursor={{
                stroke: "#ef4444",
                strokeWidth: 1,
                strokeDasharray: "4 4",
              }}
            />
            <Area
              type="monotone"
              dataKey="revenue"
              stroke="#ef4444"
              strokeWidth={2.5}
              fill="url(#revenueGradient)"
              animationDuration={1200}
            />
            <Area
              type="monotone"
              dataKey="orders"
              stroke="#64748b"
              strokeWidth={2}
              fill="url(#ordersGradient)"
              animationDuration={1400}
              animationBegin={200}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Legend */}
      <div className="flex items-center gap-5 mt-4 pt-4 border-t border-gray-100 dark:border-slate-800">
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-red-500" />
          <span className="text-xs font-medium text-gray-600 dark:text-slate-300">
            Revenue (GH₵)
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-slate-400" />
          <span className="text-xs font-medium text-gray-600 dark:text-slate-300">
            Orders
          </span>
        </div>
      </div>
    </div>
  );
}
