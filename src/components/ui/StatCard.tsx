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
        "bg-card card-grad-border card-sheen border border-border rounded-2xl p-5 relative overflow-hidden",
        "shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-card-hover)] hover:-translate-y-1",
        "transition-all duration-300 group",
        className
      )}
    >
      <div className="flex items-start justify-between mb-4">
        <span className="text-[11px] font-semibold text-muted-foreground uppercase tracking-wider leading-tight">
          {data.label}
        </span>
        <div
          className={cn(
            "w-9 h-9 rounded-xl flex items-center justify-center transition-transform group-hover:scale-110",
            data.iconBg
          )}
        >
          <Icon size={18} className={data.iconColor} />
        </div>
      </div>

      {/* Value */}
      <p className="text-2xl lg:text-3xl font-extrabold text-foreground tracking-tight">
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
