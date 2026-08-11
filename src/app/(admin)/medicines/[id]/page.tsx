"use client";

import React, { use, useState, useEffect, Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  Loader2,
  PackageX,
  CheckCircle2,
  AlertTriangle,
} from "lucide-react";
import { Button } from "@/components/ui/shadcn/button";
import { fetchMedicineById } from "@/services/medicines-service";
import type { Medicine } from "@/types/medicine";
import { MedicineDetailView } from "./_components/MedicineDetailView";
import { EditMedicineForm } from "./_components/EditMedicineForm";

/** Stagger animation variants (matches sibling admin pages). */
const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.1 } },
};
const item = {
  hidden: { opacity: 0, y: 16 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: "easeOut" as const },
  },
};

/**
 * Medicine detail / edit page.
 *
 * - `/medicines/[id]`        → read-only detail view (default).
 * - `/medicines/[id]?edit=true` → opens straight in edit mode.
 * The in-page "Edit Medicine" / "Cancel" buttons toggle between the two.
 */
function MedicineDetailContent({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const searchParams = useSearchParams();
  const initialEdit = searchParams.get("edit") === "true";

  const [medicine, setMedicine] = useState<Medicine | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [mode, setMode] = useState<"view" | "edit">(
    initialEdit ? "edit" : "view"
  );
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  // ── Fetch the medicine whenever the id changes ──
  useEffect(() => {
    let cancelled = false;
    const load = async () => {
      setIsLoading(true);
      setError(null);
      try {
        const data = await fetchMedicineById(id);
        if (!cancelled) setMedicine(data);
      } catch (err) {
        if (!cancelled)
          setError(
            err instanceof Error ? err.message : "Failed to load medicine."
          );
      } finally {
        if (!cancelled) setIsLoading(false);
      }
    };
    load();
    return () => {
      cancelled = true;
    };
  }, [id]);

  // ── Auto-dismiss success toast ──
  useEffect(() => {
    if (!successMessage) return;
    const t = setTimeout(() => setSuccessMessage(null), 4000);
    return () => clearTimeout(t);
  }, [successMessage]);

  const handleSaved = (updated: Medicine) => {
    setMedicine(updated);
    setMode("view");
    setSuccessMessage("Medicine updated successfully.");
  };

  return (
    <motion.div
      variants={container}
      initial="hidden"
      animate="show"
      className="space-y-6"
    >
      {/* Back link */}
      <motion.div variants={item}>
        <Link
          href="/medicines"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground hover:text-foreground transition-colors"
        >
          <ArrowLeft size={14} />
          <span>Back to Medicines</span>
        </Link>
      </motion.div>

      {/* Loading */}
      {isLoading && (
        <div className="flex items-center justify-center py-16">
          <Loader2 size={32} className="animate-spin text-muted-foreground" />
          <span className="ml-3 text-sm text-muted-foreground">
            Loading medicine…
          </span>
        </div>
      )}

      {/* Error */}
      {error && !isLoading && (
        <div className="bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-900/40 rounded-xl p-4 flex items-start gap-3">
          <AlertTriangle size={18} className="text-red-500 shrink-0 mt-0.5" />
          <div className="text-sm text-red-600 dark:text-red-400 flex-1">
            {error}
          </div>
          <Button variant="ghost" size="sm" onClick={() => setError(null)}>
            Dismiss
          </Button>
        </div>
      )}

      {/* Not found */}
      {!isLoading && !error && !medicine && (
        <motion.div
          variants={item}
          className="flex flex-col items-center justify-center py-20 text-center"
        >
          <div className="w-20 h-20 rounded-2xl bg-gray-100 dark:bg-muted/30 flex items-center justify-center mb-4">
            <PackageX size={36} className="text-muted-foreground/40" />
          </div>
          <h3 className="text-lg font-semibold text-foreground mb-1">
            Medicine not found
          </h3>
          <p className="text-sm text-muted-foreground mb-6 max-w-sm">
            This medicine may have been deleted, or the link is incorrect.
          </p>
          <Button asChild>
            <Link href="/medicines">Back to Medicines</Link>
          </Button>
        </motion.div>
      )}

      {/* Content */}
      {!isLoading && !error && medicine && (
        <>
          {/* Success toast */}
          {successMessage && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-green-50 dark:bg-green-950/30 border border-green-200 dark:border-green-900/40 rounded-xl p-3 flex items-center gap-2"
            >
              <CheckCircle2 size={16} className="text-green-600 shrink-0" />
              <span className="text-sm text-green-700 dark:text-green-400">
                {successMessage}
              </span>
            </motion.div>
          )}

          {mode === "view" ? (
            <motion.div variants={item} key="view">
              <MedicineDetailView
                medicine={medicine}
                onEdit={() => setMode("edit")}
              />
            </motion.div>
          ) : (
            <motion.div variants={item} key="edit">
              <EditMedicineForm
                medicine={medicine}
                onSaved={handleSaved}
                onCancel={() => setMode("view")}
              />
            </motion.div>
          )}
        </>
      )}
    </motion.div>
  );
}

/**
 * Default export wraps the content in a Suspense boundary because the page
 * reads `useSearchParams()` (required for the `?edit=true` deep link).
 */
export default function MedicineDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="flex items-center justify-center py-16">
          <Loader2 size={32} className="animate-spin text-muted-foreground" />
        </div>
      }
    >
      <MedicineDetailContent params={params} />
    </Suspense>
  );
}
