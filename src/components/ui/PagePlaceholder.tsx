import React from "react";
import { Construction } from "lucide-react";

interface PagePlaceholderProps {
  title: string;
  description: string;
}

/**
 * Placeholder page for sections not yet built.
 * Used for sections pending implementation in subsequent phases.
 */
export function PagePlaceholder({ title, description }: PagePlaceholderProps) {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-center px-6 py-12">
      <div className="w-16 h-16 rounded-2xl bg-card border border-border flex items-center justify-center mb-6">
        <Construction size={28} className="text-amber-500" />
      </div>
      <h2 className="text-xl font-extrabold text-foreground mb-2">{title}</h2>
      <p className="text-sm text-muted-foreground max-w-md leading-relaxed">
        {description}
      </p>
      <div className="mt-6 inline-flex items-center gap-2 text-xs font-semibold text-amber-500 bg-amber-950/30 border border-amber-800/30 px-3 py-1.5 rounded-lg">
        <Construction size={12} />
        <span>Coming in the next phase</span>
      </div>
    </div>
  );
}
