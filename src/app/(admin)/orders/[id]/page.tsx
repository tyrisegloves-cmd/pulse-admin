"use client";

import React, { use } from "react";
import Link from "next/link";
import { ClipboardList, ArrowLeft, Package, User, Calendar } from "lucide-react";

/**
 * Order detail page.
 *
 * Displays a scaffold for a specific order by ID.
 * Will be replaced with real Supabase data fetching in a later phase.
 */
export default function OrderDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);

  return (
    <div className="space-y-6">
      {/* Back link */}
      <Link
        href="/orders"
        className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground hover:text-foreground transition-colors"
      >
        <ArrowLeft size={14} />
        <span>Back to Orders</span>
      </Link>

      {/* Order hero */}
      <div className="bg-card card-sheen border border-border rounded-2xl p-6 shadow-[var(--shadow-card)]">
        <div className="flex items-start gap-5">
          <div className="w-14 h-14 rounded-2xl bg-brand-grad flex items-center justify-center shadow-[var(--shadow-glow)] flex-shrink-0">
            <ClipboardList size={24} className="text-white" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-3 flex-wrap">
              <h2 className="text-xl font-extrabold text-foreground">
                Order #{id}
              </h2>
              <span className="text-[10px] font-bold uppercase tracking-wider text-primary bg-primary/10 border border-primary/20 px-2.5 py-0.5 rounded-full">
                Pending
              </span>
            </div>
            <p className="text-sm text-muted-foreground mt-1">
              Order details, items, delivery status, and payment information will be shown here once connected to the database.
            </p>
          </div>
        </div>

        {/* Quick info chips */}
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-3">
          {[
            { icon: Package, label: "Items", value: "—" },
            { icon: User, label: "Customer", value: "—" },
            { icon: Calendar, label: "Date", value: "—" },
          ].map((chip) => (
            <div
              key={chip.label}
              className="flex items-center gap-3 p-3 rounded-xl bg-muted/30 border border-border"
            >
              <chip.icon size={16} className="text-muted-foreground" />
              <div>
                <p className="text-[11px] text-muted-foreground">
                  {chip.label}
                </p>
                <p className="text-xs font-semibold text-foreground">
                  {chip.value}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
