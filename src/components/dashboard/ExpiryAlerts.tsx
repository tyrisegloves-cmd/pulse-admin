import React from "react";
import { AlertTriangle, Clock, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils/cn";
import { MOCK_EXPIRY_ALERTS } from "@/lib/data/dashboard-mock";

/**
 * Expiry Alerts section.
 *
 * Lists medicines approaching their expiry date. Items are badged by
 * urgency: critical (<30 days), warning (30–90 days), soon (>90 days).
 */
export function ExpiryAlerts() {
  return (
    <div className="bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded-xl p-5 lg:p-6 shadow-sm">
      {/* Header */}
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-lg bg-amber-50 dark:bg-amber-950/40 flex items-center justify-center">
            <AlertTriangle
              size={18}
              className="text-amber-600 dark:text-amber-400"
            />
          </div>
          <div>
            <h2 className="text-base font-bold text-gray-900 dark:text-white">
              Expiry Alerts
            </h2>
            <p className="text-xs text-gray-500 dark:text-slate-400 mt-0.5">
              Medicines nearing expiration
            </p>
          </div>
        </div>
        <span className="text-[11px] font-bold uppercase tracking-wide px-2.5 py-1 rounded-full text-amber-700 bg-amber-50 dark:bg-amber-950/40 dark:text-amber-400">
          {MOCK_EXPIRY_ALERTS.length} items
        </span>
      </div>

      {/* Alert list */}
      <div className="space-y-2.5">
        {MOCK_EXPIRY_ALERTS.map((item) => {
          const badgeClasses = cn(
            "text-[10px] font-bold px-2 py-0.5 rounded-full inline-flex items-center gap-1",
            item.status === "critical" &&
              "bg-red-100 text-red-700 dark:bg-red-950/50 dark:text-red-300",
            item.status === "warning" &&
              "bg-amber-100 text-amber-700 dark:bg-amber-950/50 dark:text-amber-300",
            item.status === "soon" &&
              "bg-blue-100 text-blue-700 dark:bg-blue-950/50 dark:text-blue-300"
          );

          return (
            <div
              key={item.id}
              className="flex items-center justify-between gap-3 p-3 rounded-lg border border-gray-100 dark:border-slate-800 hover:border-gray-200 dark:hover:border-slate-700 transition-colors"
            >
              <div className="min-w-0 flex-1">
                <p className="text-xs font-semibold text-gray-900 dark:text-white truncate">
                  {item.name}
                </p>
                <p className="text-[10px] text-gray-500 dark:text-slate-400 mt-0.5">
                  Batch {item.batch} · Exp{" "}
                  {new Date(item.expiryDate).toLocaleDateString("en-GB", {
                    day: "2-digit",
                    month: "short",
                    year: "numeric",
                  })}
                </p>
              </div>
              <span className={badgeClasses}>
                <Clock size={10} />
                {item.daysLeft}d
              </span>
            </div>
          );
        })}
      </div>

      <Link
        href="/medicines"
        className="mt-4 flex items-center justify-center gap-1 text-xs font-semibold text-red-600 dark:text-red-400 hover:underline"
      >
        <span>Review Stock</span>
        <ArrowUpRight size={12} />
      </Link>
    </div>
  );
}
