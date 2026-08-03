import React from "react";
import { cn } from "@/lib/utils/cn";

type BadgeVariant =
  | "pending"
  | "processing"
  | "delivered"
  | "cancelled"
  | "low_stock"
  | "warning"
  | "info";

/**
 * Brighter, theme-aware semantic tints. The `dark:` variants restore the deep
 * translucent look for dark mode; the base classes keep light mode readable
 * instead of muddy.
 */
const VARIANT_STYLES: Record<BadgeVariant, string> = {
  pending:
    "bg-yellow-100 text-yellow-700 border-yellow-200 dark:bg-yellow-950/50 dark:border-yellow-800/40 dark:text-yellow-300",
  processing:
    "bg-blue-100 text-blue-700 border-blue-200 dark:bg-blue-950/50 dark:border-blue-800/40 dark:text-blue-300",
  delivered:
    "bg-green-100 text-green-700 border-green-200 dark:bg-green-950/50 dark:border-green-800/40 dark:text-green-300",
  cancelled:
    "bg-red-100 text-red-700 border-red-200 dark:bg-red-950/50 dark:border-red-800/40 dark:text-red-300",
  low_stock:
    "bg-orange-100 text-orange-700 border-orange-200 dark:bg-orange-950/50 dark:border-orange-800/40 dark:text-orange-300",
  warning:
    "bg-amber-100 text-amber-700 border-amber-200 dark:bg-amber-950/50 dark:border-amber-800/40 dark:text-amber-300",
  info:
    "bg-cyan-100 text-cyan-700 border-cyan-200 dark:bg-cyan-950/50 dark:border-cyan-800/40 dark:text-cyan-300",
};

interface StatusBadgeProps {
  variant: BadgeVariant;
  label?: string;
  className?: string;
}

/**
 * Reusable status badge component.
 *
 * Maps a variant to a color scheme and displays an uppercase label.
 * Uses translucent background tints that work in both light and dark themes.
 */
export function StatusBadge({ variant, label, className }: StatusBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center text-[10px] px-2 py-0.5 rounded-md font-bold uppercase tracking-wide border",
        VARIANT_STYLES[variant],
        className
      )}
    >
      {label || variant.replace("_", " ")}
    </span>
  );
}
