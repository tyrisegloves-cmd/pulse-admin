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

const VARIANT_STYLES: Record<BadgeVariant, string> = {
  pending: "bg-yellow-950/50 border-yellow-800/30 text-yellow-400",
  processing: "bg-blue-950/50 border-blue-800/30 text-blue-400",
  delivered: "bg-green-950/50 border-green-800/30 text-green-400",
  cancelled: "bg-red-950/50 border-red-800/30 text-red-400",
  low_stock: "bg-orange-950/50 border-orange-800/30 text-orange-400",
  warning: "bg-amber-950/50 border-amber-800/30 text-amber-400",
  info: "bg-cyan-950/50 border-cyan-800/30 text-cyan-400",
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
