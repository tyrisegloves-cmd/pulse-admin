"use client";

import React, { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { Plus, Loader2, PackageX, CheckCircle2 } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/shadcn/button";
import { useAuth } from "@/hooks/useAuth";
import {
  fetchMedicineStats,
  fetchMedicines,
  bulkDeleteMedicines,
  toggleMedicineActive,
  toggleMedicineFeatured,
} from "@/services/medicines-service";
import { MedicineStatCards } from "./_components/MedicineStatCards";
import { MedicineFiltersBar } from "./_components/MedicineFilters";
import { MedicineToolbar } from "./_components/MedicineToolbar";
import { MedicinesTable } from "./_components/MedicinesTable";
import { Pagination } from "./_components/Pagination";
import { DeleteMedicineDialog } from "./_components/DeleteMedicineDialog";
import type {
  Medicine,
  MedicineStats,
  MedicineFilters as Filters,
  MedicineSort,
  ViewMode,
  PaginationState,
} from "@/types/medicine";

/** Stagger animation variants. */
const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.08 } },
};
const item = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: "easeOut" as const } },
};

/** Default filter state. */
const DEFAULT_FILTERS: Filters = {
  search: "",
  category: null,
  stockStatus: null,
  prescriptionOnly: null,
};
const DEFAULT_SORT: MedicineSort = { field: "name", direction: "asc" };
const DEFAULT_PAGINATION: PaginationState = { page: 1, pageSize: 12 };

/**
 * Medicines Management Dashboard
 *
 * Displays all products with:
 * - Stat cards (total, active, out of stock, low stock, categories)
 * - Search + category + stock status filters
 * - Sortable columns (name, price, stock, date)
 * - Table / Grid view toggle
 * - Bulk selection + bulk delete
 * - Pagination
 *
 * All data is fetched live from Supabase (no mock data).
 * Changes here immediately reflect on the public website.
 */
export default function MedicinesPage() {
  const { profile } = useAuth();

  // ── State ──
  const [stats, setStats] = useState<MedicineStats | null>(null);
  const [medicines, setMedicines] = useState<Medicine[]>([]);
  const [categories, setCategories] = useState<string[]>([]);
  const [totalCount, setTotalCount] = useState(0);

  const [filters, setFilters] = useState<Filters>(DEFAULT_FILTERS);
  const [sort, setSort] = useState<MedicineSort>(DEFAULT_SORT);
  const [pagination, setPagination] = useState<PaginationState>(DEFAULT_PAGINATION);
  const [viewMode, setViewMode] = useState<ViewMode>("table");
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());

  const [isLoadingStats, setIsLoadingStats] = useState(true);
  const [isLoadingMedicines, setIsLoadingMedicines] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  // Delete dialog
  const [deleteIds, setDeleteIds] = useState<string[]>([]);
  const deleteDialogOpen = deleteIds.length > 0;

  // ── Fetch stats ──
  useEffect(() => {
    let cancelled = false;
    const load = async () => {
      setIsLoadingStats(true);
      try {
        const data = await fetchMedicineStats();
        if (!cancelled) setStats(data);
      } catch (err) {
        console.error("Failed to load stats:", err);
      } finally {
        if (!cancelled) setIsLoadingStats(false);
      }
    };
    load();
    return () => { cancelled = true; };
  }, []);

  // ── Fetch medicines (re-fetches on filter/sort/pagination change) ──
  const loadMedicines = useCallback(async () => {
    setIsLoadingMedicines(true);
    setError(null);
    try {
      const result = await fetchMedicines(filters, sort, pagination);
      setMedicines(result.medicines);
      setTotalCount(result.totalCount);
      setCategories(result.categories);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to load medicines."
      );
    } finally {
      setIsLoadingMedicines(false);
    }
  }, [filters, sort, pagination]);

  // Initial + reactive fetch — inline to avoid the set-state-in-effect warning
  // that fires when a useCallback that calls setState is invoked in an effect.
  useEffect(() => {
    let cancelled = false;
    const load = async () => {
      setIsLoadingMedicines(true);
      setError(null);
      try {
        const result = await fetchMedicines(filters, sort, pagination);
        if (!cancelled) {
          setMedicines(result.medicines);
          setTotalCount(result.totalCount);
          setCategories(result.categories);
        }
      } catch (err) {
        if (!cancelled)
          setError(
            err instanceof Error ? err.message : "Failed to load medicines."
          );
      } finally {
        if (!cancelled) setIsLoadingMedicines(false);
      }
    };
    load();
    return () => { cancelled = true; };
  }, [filters, sort, pagination]);

  // Reset page when filters change
  const handleFiltersChange = (newFilters: Filters) => {
    setFilters(newFilters);
    setPagination((prev) => ({ ...prev, page: 1 }));
    setSelectedIds(new Set());
  };

  const handleSortChange = (newSort: MedicineSort) => {
    setSort(newSort);
  };

  const handlePageChange = (page: number) => {
    setPagination((prev) => ({ ...prev, page }));
    setSelectedIds(new Set());
  };

  // ── Delete handler ──
  const handleDeleteConfirm = async () => {
    try {
      await bulkDeleteMedicines(deleteIds);
      setSuccessMessage(
        deleteIds.length === 1
          ? "Medicine deleted successfully."
          : `${deleteIds.length} medicines deleted.`
      );
      setSelectedIds(new Set());
      setDeleteIds([]);
      // Refresh both stats and list
      const [newStats] = await Promise.all([
        fetchMedicineStats(),
        loadMedicines(),
      ]);
      setStats(newStats);
    } catch (err) {
      throw err; // Let the dialog handle the error display
    }
  };

  // ── Toggle active/featured ──
  const handleToggleActive = async (id: string, active: boolean) => {
    try {
      await toggleMedicineActive(id, active);
      setSuccessMessage(
        active ? "Medicine activated." : "Medicine deactivated."
      );
      loadMedicines();
      fetchMedicineStats().then(setStats);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to update.");
    }
  };

  const handleToggleFeatured = async (id: string, featured: boolean) => {
    try {
      await toggleMedicineFeatured(id, featured);
      setSuccessMessage(
        featured ? "Medicine marked as featured." : "Medicine unfeatured."
      );
      loadMedicines();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to update.");
    }
  };

  // ── Dismiss success/error toasts ──
  useEffect(() => {
    if (!successMessage) return;
    const t = setTimeout(() => setSuccessMessage(null), 4000);
    return () => clearTimeout(t);
  }, [successMessage]);

  useEffect(() => {
    if (!error) return;
    const t = setTimeout(() => setError(null), 6000);
    return () => clearTimeout(t);
  }, [error]);

  // ── Render ──
  return (
    <motion.div
      variants={container}
      initial="hidden"
      animate="show"
      className="space-y-6"
    >
      {/* Stat Cards */}
      <motion.div variants={item}>
        <MedicineStatCards
          stats={
            stats ?? {
              total: 0,
              active: 0,
              outOfStock: 0,
              lowStock: 0,
              categories: 0,
            }
          }
          isLoading={isLoadingStats}
        />
      </motion.div>

      {/* Filters + Add button */}
      <motion.div variants={item} className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
        <div className="flex-1 w-full">
          <MedicineFiltersBar
            filters={filters}
            categories={categories}
            onFiltersChange={handleFiltersChange}
          />
        </div>
        <Button asChild className="shrink-0">
          <Link href="/medicines/new">
            <Plus size={16} className="mr-2" />
            Add Medicine
          </Link>
        </Button>
      </motion.div>

      {/* Toolbar (sort, view toggle, bulk actions) */}
      <motion.div variants={item}>
        <MedicineToolbar
          sort={sort}
          viewMode={viewMode}
          selectedCount={selectedIds.size}
          onSortChange={handleSortChange}
          onViewModeChange={setViewMode}
          onBulkDelete={() => setDeleteIds([...selectedIds])}
        />
      </motion.div>

      {/* Loading state */}
      {isLoadingMedicines && (
        <div className="flex items-center justify-center py-16">
          <Loader2 size={32} className="animate-spin text-muted-foreground" />
          <span className="ml-3 text-sm text-muted-foreground">
            Loading medicines…
          </span>
        </div>
      )}

      {/* Error */}
      {error && !isLoadingMedicines && (
        <div className="bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-900/40 rounded-xl p-4 flex items-start gap-3">
          <div className="text-sm text-red-600 dark:text-red-400 flex-1">{error}</div>
          <Button variant="ghost" size="sm" onClick={() => setError(null)}>
            Dismiss
          </Button>
        </div>
      )}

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

      {/* Table / Grid */}
      {!isLoadingMedicines && (
        <motion.div variants={item}>
          <MedicinesTable
            medicines={medicines}
            selectedIds={selectedIds}
            sort={sort}
            viewMode={viewMode}
            onSortChange={handleSortChange}
            onSelectionChange={setSelectedIds}
            onDelete={(ids) => setDeleteIds(ids)}
            onToggleActive={handleToggleActive}
            onToggleFeatured={handleToggleFeatured}
          />
        </motion.div>
      )}

      {/* Pagination */}
      {!isLoadingMedicines && medicines.length > 0 && (
        <motion.div variants={item}>
          <Pagination
            page={pagination.page}
            pageSize={pagination.pageSize}
            totalCount={totalCount}
            onPageChange={handlePageChange}
          />
        </motion.div>
      )}

      {/* Empty state (no medicines at all) */}
      {!isLoadingMedicines && totalCount === 0 && !error && (
        <motion.div
          variants={item}
          className="flex flex-col items-center justify-center py-20 text-center"
        >
          <div className="w-20 h-20 rounded-2xl bg-gray-100 dark:bg-muted/30 flex items-center justify-center mb-4">
            <PackageX size={36} className="text-muted-foreground/40" />
          </div>
          <h3 className="text-lg font-semibold text-foreground mb-1">
            No medicines yet
          </h3>
          <p className="text-sm text-muted-foreground mb-6 max-w-sm">
            Start building your medicine catalog. Add your first medicine and it
            will appear on the public website instantly.
          </p>
          <Button asChild>
            <Link href="/medicines/new">
              <Plus size={16} className="mr-2" />
              Add Your First Medicine
            </Link>
          </Button>
        </motion.div>
      )}

      {/* Delete confirmation dialog */}
      <DeleteMedicineDialog
        open={deleteDialogOpen}
        onClose={() => setDeleteIds([])}
        onConfirm={handleDeleteConfirm}
        count={deleteIds.length}
      />
    </motion.div>
  );
}
