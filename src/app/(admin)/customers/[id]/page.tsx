"use client";

import React, { use } from "react";
import Link from "next/link";
import { Users, ArrowLeft, Mail, Phone, ShoppingBag } from "lucide-react";

/**
 * Customer detail page.
 *
 * Displays a scaffold for a specific customer by ID.
 * Will be replaced with real Supabase data fetching in a later phase.
 */
export default function CustomerDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);

  return (
    <div className="space-y-6">
      {/* Back link */}
      <Link
        href="/customers"
        className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground hover:text-foreground transition-colors"
      >
        <ArrowLeft size={14} />
        <span>Back to Customers</span>
      </Link>

      {/* Customer hero */}
      <div className="bg-card card-sheen border border-border rounded-2xl p-6 shadow-[var(--shadow-card)]">
        <div className="flex items-start gap-5">
          <div className="w-14 h-14 rounded-2xl bg-brand-grad flex items-center justify-center shadow-[var(--shadow-glow)] flex-shrink-0 text-white text-xl font-bold">
            ?
          </div>
          <div className="flex-1 min-w-0">
            <h2 className="text-xl font-extrabold text-foreground">
              Customer #{id}
            </h2>
            <p className="text-sm text-muted-foreground mt-1">
              Profile, order history, prescriptions, and contact details will be shown here once connected to the database.
            </p>
          </div>
        </div>

        {/* Quick info chips */}
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-3">
          {[
            { icon: Mail, label: "Email", value: "—" },
            { icon: Phone, label: "Phone", value: "—" },
            { icon: ShoppingBag, label: "Orders", value: "—" },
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
