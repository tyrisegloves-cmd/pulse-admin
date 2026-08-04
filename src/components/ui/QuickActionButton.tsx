import React from "react";
import Link from "next/link";
import { cn } from "@/lib/utils/cn";
import type { QuickAction } from "@/types/dashboard";

interface QuickActionButtonProps {
  action: QuickAction;
  className?: string;
}

/**
 * Quick action button for the dashboard.
 *
 * A card-style button that links to a page with an icon and description.
 * Used for common admin actions like "Add Medicine", "View Orders", etc.
 */
export function QuickActionButton({ action, className }: QuickActionButtonProps) {
  const Icon = action.icon;

  return (
    <Link
      href={action.href}
      className={cn(
        "group flex flex-col items-center gap-3 p-4 rounded-xl border border-gray-200 dark:border-border bg-white dark:bg-card",
        "shadow-sm hover:shadow-md hover:-translate-y-0.5",
        "hover:border-gray-300 dark:hover:border-primary/40 transition-all duration-300 text-center",
        className
      )}
    >
      <div
        className={cn(
          "w-10 h-10 rounded-xl flex items-center justify-center transition-transform group-hover:scale-110",
          action.lightBg || action.color
        )}
      >
        <Icon size={20} className="text-current" />
      </div>
      <div>
        <p className="text-xs font-semibold text-gray-900 dark:text-foreground leading-tight">
          {action.label}
        </p>
        <p className="text-[10px] text-gray-500 dark:text-muted-foreground mt-0.5 leading-tight">
          {action.description}
        </p>
      </div>
    </Link>
  );
}
