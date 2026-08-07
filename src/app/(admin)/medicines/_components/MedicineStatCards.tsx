"use client";

import React from "react";
import {
  Package,
  CheckCircle,
  AlertTriangle,
  XCircle,
  FolderOpen,
} from "lucide-react";
import { StatCard } from "@/components/ui/StatCard";
import type { MedicineStats } from "@/types/medicine";

const iconMap = {
  total: {
    icon: Package,
    iconColor: "text-red-600 dark:text-red-400",
    iconBg: "bg-red-50 dark:bg-red-950/40",
  },
  active: {
    icon: CheckCircle,
    iconColor: "text-emerald-600 dark:text-emerald-400",
    iconBg: "bg-emerald-50 dark:bg-emerald-950/40",
  },
  outOfStock: {
    icon: XCircle,
    iconColor: "text-red-600 dark:text-red-400",
    iconBg: "bg-red-50 dark:bg-red-950/40",
  },
  lowStock: {
    icon: AlertTriangle,
    iconColor: "text-amber-600 dark:text-amber-400",
    iconBg: "bg-amber-50 dark:bg-amber-950/40",
  },
  categories: {
    icon: FolderOpen,
    iconColor: "text-blue-600 dark:text-blue-400",
    iconBg: "bg-blue-50 dark:bg-blue-950/40",
  },
} as const;

interface MedicineStatCardsProps {
  stats: MedicineStats;
  isLoading: boolean;
}

/**
 * Dashboard stat cards for the Medicines page.
 * Shows: Total, Active, Out of Stock, Low Stock, Categories.
 */
export function MedicineStatCards({ stats, isLoading }: MedicineStatCardsProps) {
  const cards = [
    {
      key: "total" as const,
      label: "Total Medicines",
      value: stats.total,
      change: `${stats.active} active`,
      changeType: "positive" as const,
    },
    {
      key: "active" as const,
      label: "Active Medicines",
      value: stats.active,
      change: `${((stats.active / Math.max(stats.total, 1)) * 100).toFixed(0)}% of total`,
      changeType: "positive" as const,
    },
    {
      key: "outOfStock" as const,
      label: "Out of Stock",
      value: stats.outOfStock,
      change: stats.outOfStock > 0 ? "Needs attention" : "All stocked",
      changeType: stats.outOfStock > 0 ? ("negative" as const) : ("neutral" as const),
    },
    {
      key: "lowStock" as const,
      label: "Low Stock",
      value: stats.lowStock,
      change: stats.lowStock > 0 ? "Below threshold" : "Healthy levels",
      changeType: stats.lowStock > 0 ? ("negative" as const) : ("neutral" as const),
    },
    {
      key: "categories" as const,
      label: "Categories",
      value: stats.categories,
      change: "Product groups",
      changeType: "neutral" as const,
    },
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
      {cards.map((card) => {
        const style = iconMap[card.key];
        return (
          <StatCard
            key={card.key}
            data={{
              label: card.label,
              value: isLoading ? "—" : card.value,
              change: isLoading ? "" : card.change,
              changeType: card.changeType,
              icon: style.icon,
              iconColor: style.iconColor,
              iconBg: style.iconBg,
            }}
          />
        );
      })}
    </div>
  );
}
