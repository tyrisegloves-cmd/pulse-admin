import React from "react";
import type { LucideIcon } from "lucide-react";
import { Construction, ArrowRight, Sparkles } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils/cn";

interface PagePlaceholderProps {
  title: string;
  description: string;
  /** Lucide icon shown in the glowing hero tile. */
  icon?: LucideIcon;
  /** A CTA link rendered as a gradient button. Optional. */
  action?: {
    label: string;
    href: string;
  };
  /** Accent gradient classes for the hero icon tile. */
  accent?: string;
  className?: string;
}

/**
 * Placeholder page for sections not yet built.
 *
 * Rendered as a polished, on-brand "coming soon" hero with a glowing icon
 * tile, gradient accents, and an optional call-to-action. Used for every
 * not-yet-implemented admin section so the portal never shows a bare stub.
 */
export function PagePlaceholder({
  title,
  description,
  icon: Icon,
  action,
  accent,
  className,
}: PagePlaceholderProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className={cn(
        "relative flex flex-col items-center justify-center min-h-[62vh] text-center px-6 py-16 rounded-xl",
        "border border-border bg-card overflow-hidden shadow-sm",
        className
      )}
    >
      {/* Decorative crimson glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[420px] h-[420px] rounded-full blur-[110px] opacity-60"
        style={{
          background:
            "radial-gradient(circle, rgba(220,38,38,0.18) 0%, transparent 70%)",
        }}
      />

      {/* Hero icon tile */}
      <div className="relative z-10 mb-7">
        <div
          aria-hidden
          className="absolute -inset-3 rounded-3xl blur-xl"
          style={{
            background:
              "linear-gradient(135deg, rgba(244,63,94,0.35), rgba(220,38,38,0.15))",
          }}
        />
        <div
          className={cn(
            "relative w-20 h-20 rounded-3xl flex items-center justify-center border border-white/10",
            "bg-brand-grad shadow-md",
            accent
          )}
        >
          {Icon ? (
            <Icon size={34} className="text-white" />
          ) : (
            <Construction size={34} className="text-white" />
          )}
        </div>
      </div>

      {/* Eyebrow */}
      <div className="relative z-10 inline-flex items-center gap-1.5 px-3 py-1 rounded-full mb-4 text-[11px] font-bold uppercase tracking-wider text-primary bg-primary/10 border border-primary/20">
        <Sparkles size={12} />
        <span>In Development</span>
      </div>

      <h2 className="relative z-10 text-2xl lg:text-3xl font-extrabold text-foreground mb-3 tracking-tight">
        {title}
      </h2>
      <p className="relative z-10 text-sm lg:text-base text-muted-foreground max-w-lg leading-relaxed">
        {description}
      </p>

      {/* Capability chips */}
      <div className="relative z-10 mt-8 flex flex-wrap items-center justify-center gap-2 max-w-md">
        {["Coming Soon", "Under Construction", "Phase 2"].map((chip) => (
          <span
            key={chip}
            className="text-[11px] font-semibold text-muted-foreground bg-muted/60 border border-border px-2.5 py-1 rounded-lg"
          >
            {chip}
          </span>
        ))}
      </div>

      {/* Optional CTA */}
      {action && (
        <Link
          href={action.href}
          className="relative z-10 mt-8 inline-flex items-center gap-2 h-11 px-6 rounded-lg bg-primary hover:bg-primary/90 text-primary-foreground text-sm font-semibold shadow-sm hover:shadow-md transition-all"
        >
          <span>{action.label}</span>
          <ArrowRight size={16} />
        </Link>
      )}
    </motion.div>
  );
}
