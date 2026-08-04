import React from "react";
import { cn } from "@/lib/utils/cn";
import type { StatCardData } from "@/types/dashboard";
import { TrendingUp, TrendingDown, Minus } from "lucide-react";

interface StatCardProps {
  data: StatCardData;
  className?: string;
}

/**
 * Reusable statistics card for the dashboard.
 *
 * Displays a metric with label, value, change indicator, and icon.
 * Used for KPIs like total orders, revenue, customers, etc.
 * Theme-aware via shadcn/ui CSS variables.
 */
export function StatCard({ data, className }: StatCardProps) {
  const Icon = data.icon;

  return (
    <div
      className={cn(
        "bg-white dark:bg-card border border-gray-200 dark:border-border rounded-xl p-5 relative overflow-hidden",
        "shadow-sm hover:shadow-md hover:-translate-y-0.5",
        "transition-all duration-300 group",
        className
      )}
    >
      {/* Thin red gradient stripe at the top */}
      <div className="absolute inset-x-0 top-0 h-1 bg-brand-grad rounded-t-xl" />

      <div className="flex items-start justify-between mb-4">
        <span className="text-[11px] font-medium text-gray-500 dark:text-muted-foreground uppercase tracking-wider leading-tight">
          {data.label}
        </span>
        <div
          className={cn(
            "w-9 h-9 rounded-lg flex items-center justify-center transition-transform group-hover:scale-110",
            data.iconBg
          )}
        >
          <Icon size={18} className={data.iconColor} />
        </div>
      </div>

      {/* Value */}
      <p className="text-2xl font-bold text-gray-900 dark:text-foreground tracking-tight">
        {data.value}
      </p>

      {/* Change indicator */}
      {data.change && (
        <div className="flex items-center gap-1.5 mt-2">
          {data.changeType === "positive" && (
            <TrendingUp size={14} className="text-green-500" />
          )}
          {data.changeType === "negative" && (
            <TrendingDown size={14} className="text-red-500" />
          )}
          {data.changeType === "neutral" && (
            <Minus size={14} className="text-muted-foreground" />
          )}
          <span
            className={cn(
              "text-xs font-medium",
              data.changeType === "positive" && "text-green-500",
              data.changeType === "negative" && "text-red-500",
              data.changeType === "neutral" && "text-muted-foreground"
            )}
          >
            {data.change}
          </span>
        </div>
      )}
    </div>
  );
}
