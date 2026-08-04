import React from "react";
import { Boxes, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils/cn";
import { MOCK_INVENTORY_STATUS } from "@/lib/data/dashboard-mock";

/**
 * Inventory Status section.
 *
 * Shows the health of stock across medicine categories, each with a
 * progress bar coloured by stock level (green / amber / red).
 * Includes an overall health summary at the top.
 */
export function InventoryStatus() {
  const totalUnits = MOCK_INVENTORY_STATUS.reduce(
    (sum, c) => sum + c.total,
    0
  );
  const totalInStock = MOCK_INVENTORY_STATUS.reduce(
    (sum, c) => sum + c.inStock,
    0
  );
  const overallPct = Math.round((totalInStock / totalUnits) * 100);

  const healthLabel =
    overallPct >= 80
      ? "Healthy"
      : overallPct >= 60
      ? "Moderate"
      : "Low Stock";
  const healthColor =
    overallPct >= 80
      ? "text-green-600 bg-green-50 dark:bg-green-950/40 dark:text-green-400"
      : overallPct >= 60
      ? "text-amber-600 bg-amber-50 dark:bg-amber-950/40 dark:text-amber-400"
      : "text-red-600 bg-red-50 dark:bg-red-950/40 dark:text-red-400";

  return (
    <div className="bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded-xl p-5 lg:p-6 shadow-sm">
      {/* Header */}
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-lg bg-violet-50 dark:bg-violet-950/40 flex items-center justify-center">
            <Boxes size={18} className="text-violet-600 dark:text-violet-400" />
          </div>
          <div>
            <h2 className="text-base font-bold text-gray-900 dark:text-white">
              Inventory Status
            </h2>
            <p className="text-xs text-gray-500 dark:text-slate-400 mt-0.5">
              Stock health by category
            </p>
          </div>
        </div>
        <span
          className={cn(
            "text-[11px] font-bold uppercase tracking-wide px-2.5 py-1 rounded-full",
            healthColor
          )}
        >
          {healthLabel}
        </span>
      </div>

      {/* Overall summary */}
      <div className="flex items-center justify-between mb-5 pb-5 border-b border-gray-100 dark:border-slate-800">
        <div>
          <p className="text-2xl font-bold text-gray-900 dark:text-white">
            {totalInStock.toLocaleString()}
            <span className="text-sm font-medium text-gray-400 dark:text-slate-500">
              {" "}
              / {totalUnits.toLocaleString()}
            </span>
          </p>
          <p className="text-[11px] text-gray-500 dark:text-slate-400 mt-0.5">
            Units in stock · {overallPct}% available
          </p>
        </div>
        <div className="w-16 h-16 relative">
          <svg className="w-full h-full -rotate-90" viewBox="0 0 36 36">
            <circle
              cx="18"
              cy="18"
              r="15.5"
              fill="none"
              strokeWidth="3"
              className="stroke-gray-100 dark:stroke-slate-800"
            />
            <circle
              cx="18"
              cy="18"
              r="15.5"
              fill="none"
              strokeWidth="3"
              stroke="#ef4444"
              strokeLinecap="round"
              strokeDasharray={`${overallPct} 100`}
              pathLength={100}
            />
          </svg>
          <span className="absolute inset-0 flex items-center justify-center text-xs font-bold text-gray-900 dark:text-white">
            {overallPct}%
          </span>
        </div>
      </div>

      {/* Category list */}
      <div className="space-y-4">
        {MOCK_INVENTORY_STATUS.map((cat) => {
          const barColor =
            cat.percentage >= 60
              ? "bg-green-500"
              : cat.percentage >= 30
              ? "bg-amber-500"
              : "bg-red-500";

          return (
            <div key={cat.name}>
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-xs font-semibold text-gray-700 dark:text-slate-200">
                  {cat.name}
                </span>
                <span className="text-[11px] text-gray-500 dark:text-slate-400">
                  {cat.inStock}/{cat.total}{" "}
                  <span className="text-gray-400 dark:text-slate-500">
                    ({cat.percentage}%)
                  </span>
                </span>
              </div>
              <div className="w-full h-2 bg-gray-100 dark:bg-slate-800 rounded-full overflow-hidden">
                <div
                  className={cn(
                    "h-full rounded-full transition-all duration-700",
                    barColor
                  )}
                  style={{ width: `${cat.percentage}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>

      <Link
        href="/inventory"
        className="mt-5 flex items-center justify-center gap-1 text-xs font-semibold text-red-600 dark:text-red-400 hover:underline"
      >
        <span>Manage Inventory</span>
        <ArrowUpRight size={12} />
      </Link>
    </div>
  );
}
