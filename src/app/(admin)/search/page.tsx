"use client";

import React from "react";
import { useSearchParams } from "next/navigation";
import { Search } from "lucide-react";

/**
 * Search results page.
 *
 * Reads `?q=` from the URL and echoes the query.
 * Full-text search across medicines, orders, and customers will be
 * implemented when Supabase indexing is connected.
 */
export default function SearchPage() {
  const searchParams = useSearchParams();
  const query = searchParams.get("q") ?? "";

  return (
    <div className="space-y-6">
      {/* Search summary */}
      <div className="bg-card card-sheen border border-border rounded-2xl p-8 shadow-[var(--shadow-card)] text-center">
        <div className="relative z-10 inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-brand-grad shadow-[var(--shadow-glow)] mb-5">
          <Search size={28} className="text-white" />
        </div>

        <h2 className="text-xl font-extrabold text-foreground mb-2">
          {query ? (
            <>Results for &ldquo;<span className="text-primary">{query}</span>&rdquo;</>
          ) : (
            "Search"
          )}
        </h2>

        <p className="text-sm text-muted-foreground max-w-md mx-auto">
          {query
            ? "The search index is not yet connected. Full-text search across medicines, orders, and customers will be available in a future update."
            : "Enter a query in the search bar to find medicines, orders, customers, and more."}
        </p>

        {query && (
          <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
            {["Medicines", "Orders", "Customers", "Prescriptions"].map(
              (entity) => (
                <span
                  key={entity}
                  className="text-[11px] font-semibold text-muted-foreground bg-muted/60 border border-border px-3 py-1.5 rounded-lg"
                >
                  {entity}
                </span>
              )
            )}
          </div>
        )}
      </div>
    </div>
  );
}
