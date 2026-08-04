import React from "react";
import { Trophy, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils/cn";
import { MOCK_TOP_MEDICINES } from "@/lib/data/dashboard-mock";

/**
 * Top-Selling Medicines section.
 *
 * Ranked list of best-performing medicines by units sold, each with a
 * relative percentage bar. The top 3 receive accent-coloured rank badges.
 */
export function TopMedicines() {
  return (
    <div className="bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded-xl p-5 lg:p-6 shadow-sm">
      {/* Header */}
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-lg bg-red-50 dark:bg-red-950/40 flex items-center justify-center">
            <Trophy size={18} className="text-red-600 dark:text-red-400" />
          </div>
          <div>
            <h2 className="text-base font-bold text-gray-900 dark:text-white">
              Top-Selling Medicines
            </h2>
            <p className="text-xs text-gray-500 dark:text-slate-400 mt-0.5">
              Best performers this month
            </p>
          </div>
        </div>
      </div>

      {/* Ranked list */}
      <div className="space-y-3">
        {MOCK_TOP_MEDICINES.map((med, index) => {
          const rank = index + 1;
          // Top 3 get medal-style colours, others are neutral
          const rankClasses = cn(
            "w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold flex-shrink-0",
            rank === 1 &&
              "bg-amber-100 text-amber-700 dark:bg-amber-950/50 dark:text-amber-300",
            rank === 2 &&
              "bg-slate-200 text-slate-700 dark:bg-slate-700 dark:text-slate-200",
            rank === 3 &&
              "bg-orange-100 text-orange-700 dark:bg-orange-950/50 dark:text-orange-300",
            rank > 3 &&
              "bg-gray-100 text-gray-500 dark:bg-slate-800 dark:text-slate-400"
          );

          return (
            <div key={med.id} className="flex items-center gap-3">
              <span className={rankClasses}>{rank}</span>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2 mb-1">
                  <p className="text-xs font-semibold text-gray-900 dark:text-white truncate">
                    {med.name}
                  </p>
                  <span className="text-[11px] font-bold text-gray-700 dark:text-slate-200 flex-shrink-0">
                    {med.sold.toLocaleString()} sold
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="flex-1 h-1.5 bg-gray-100 dark:bg-slate-800 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-red-500 rounded-full transition-all duration-700"
                      style={{ width: `${med.percentage}%` }}
                    />
                  </div>
                  <span className="text-[10px] text-gray-400 dark:text-slate-500 w-16 text-right">
                    GH₵ {med.revenue.toLocaleString()}
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <Link
        href="/reports"
        className="mt-5 flex items-center justify-center gap-1 text-xs font-semibold text-red-600 dark:text-red-400 hover:underline"
      >
        <span>View Full Report</span>
        <ArrowUpRight size={12} />
      </Link>
    </div>
  );
}
