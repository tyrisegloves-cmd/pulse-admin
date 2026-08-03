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
        "group card-grad-border flex flex-col items-center gap-3 p-4 rounded-xl border border-border bg-card",
        "shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-card-hover)] hover:-translate-y-1",
        "hover:border-primary/40 transition-all duration-300 text-center",
        className
      )}
    >
      <div
        className={cn(
          "w-10 h-10 rounded-xl flex items-center justify-center transition-transform group-hover:scale-110",
          action.color
        )}
      >
        <Icon size={20} className="text-white" />
      </div>
      <div>
        <p className="text-xs font-bold text-foreground leading-tight">
          {action.label}
        </p>
        <p className="text-[10px] text-muted-foreground mt-0.5 leading-tight">
          {action.description}
        </p>
      </div>
    </Link>
  );
}
