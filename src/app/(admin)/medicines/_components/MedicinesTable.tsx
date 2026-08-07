"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowUpDown,
  Eye,
  Pencil,
  Trash2,
  PackageX,
  MoreHorizontal,
  Star,
  StarOff,
} from "lucide-react";
import { Button } from "@/components/ui/shadcn/button";
import { Checkbox } from "@/components/ui/checkbox";
import { StatusBadge } from "@/components/ui/StatusBadge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/shadcn/dropdown-menu";
import type { Medicine, MedicineSort, ViewMode } from "@/types/medicine";
import { cn } from "@/lib/utils/cn";

interface MedicinesTableProps {
  medicines: Medicine[];
  selectedIds: Set<string>;
  sort: MedicineSort;
  viewMode: ViewMode;
  onSortChange: (sort: MedicineSort) => void;
  onSelectionChange: (ids: Set<string>) => void;
  onDelete: (ids: string[]) => void;
  onToggleActive: (id: string, active: boolean) => void;
  onToggleFeatured: (id: string, featured: boolean) => void;
}

const SORT_LABELS: Record<string, string> = {
  name: "Name",
  price: "Price",
  stock_quantity: "Stock",
  created_at: "Date Added",
};

/**
 * Responsive medicines data table with selection, sorting,
 * inline stock badges, and row actions.
 */
export function MedicinesTable({
  medicines,
  selectedIds,
  sort,
  viewMode,
  onSortChange,
  onSelectionChange,
  onDelete,
  onToggleActive,
  onToggleFeatured,
}: MedicinesTableProps) {
  // Select/deselect all
  const allSelected =
    medicines.length > 0 && medicines.every((m) => selectedIds.has(m.id));
  const toggleAll = () => {
    if (allSelected) {
      onSelectionChange(new Set());
    } else {
      onSelectionChange(new Set(medicines.map((m) => m.id)));
    }
  };
  const toggleOne = (id: string) => {
    const next = new Set(selectedIds);
    if (next.has(id)) next.delete(id);
    else next.add(id);
    onSelectionChange(next);
  };

  const handleSort = (field: string) => {
    onSortChange({
      field: field as MedicineSort["field"],
      direction:
        sort.field === field && sort.direction === "asc" ? "desc" : "asc",
    });
  };

  /** Map stock_status to a StatusBadge variant. */
  const stockBadge = (status: string) => {
    switch (status) {
      case "in_stock":
        return <StatusBadge variant="delivered" label="In Stock" />;
      case "low_stock":
        return <StatusBadge variant="low_stock" label="Low Stock" />;
      case "out_of_stock":
        return <StatusBadge variant="cancelled" label="Out of Stock" />;
      default:
        return <StatusBadge variant="info" label={status} />;
    }
  };

  // ── Grid view ──
  if (viewMode === "grid") {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {medicines.map((med) => (
          <div
            key={med.id}
            className={cn(
              "relative bg-white dark:bg-card border border-gray-200 dark:border-border rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow",
              !med.is_active && "opacity-60"
            )}
          >
            {/* Image / placeholder */}
            <div className="aspect-square bg-gray-100 dark:bg-muted/30 flex items-center justify-center overflow-hidden">
              {med.image_url ? (
                <img
                  src={med.image_url}
                  alt={med.name}
                  className="w-full h-full object-cover"
                />
              ) : (
                <PackageX size={40} className="text-muted-foreground/40" />
              )}
            </div>

            {/* Checkbox overlay */}
            <div className="absolute top-2 left-2">
              <Checkbox
                checked={selectedIds.has(med.id)}
                onCheckedChange={() => toggleOne(med.id)}
                className="bg-white dark:bg-card border-gray-300"
              />
            </div>

            {/* Featured star */}
            {med.featured && (
              <div className="absolute top-2 right-2">
                <Star size={16} className="text-amber-400 fill-amber-400" />
              </div>
            )}

            {/* Content */}
            <div className="p-3 space-y-2">
              <div>
                <p className="font-semibold text-sm text-gray-900 dark:text-foreground truncate">
                  {med.name}
                </p>
                {med.brand && (
                  <p className="text-xs text-muted-foreground">{med.brand}</p>
                )}
              </div>
              <div className="flex items-center justify-between">
                <span className="font-bold text-sm text-red-600">
                  GH₵ {med.price}
                </span>
                {stockBadge(med.stock_status)}
              </div>
              <div className="flex items-center gap-1 pt-1">
                <Button variant="ghost" size="icon" className="h-8 w-8" asChild>
                  <Link href={`/medicines/${med.id}`}>
                    <Eye size={14} />
                  </Link>
                </Button>
                <Button variant="ghost" size="icon" className="h-8 w-8" asChild>
                  <Link href={`/medicines/${med.id}?edit=true`}>
                    <Pencil size={14} />
                  </Link>
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8 text-red-500 hover:text-red-600"
                  onClick={() => onDelete([med.id])}
                >
                  <Trash2 size={14} />
                </Button>
              </div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  // ── Table view (default) ──
  return (
    <div className="bg-white dark:bg-card border border-gray-200 dark:border-border rounded-xl shadow-sm overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-gray-200 dark:border-border bg-gray-50 dark:bg-muted/30">
              <th className="w-10 px-4 py-3">
                <Checkbox
                  checked={allSelected}
                  onCheckedChange={toggleAll}
                  aria-label="Select all"
                />
              </th>
              {/* Sortable headers */}
              {(["name", "price", "stock_quantity", "created_at"] as const).map(
                (field) => (
                  <th
                    key={field}
                    className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-muted-foreground cursor-pointer hover:text-gray-900 dark:hover:text-foreground transition-colors"
                    onClick={() => handleSort(field)}
                  >
                    <span className="flex items-center gap-1">
                      {SORT_LABELS[field]}
                      <ArrowUpDown
                        size={12}
                        className={cn(
                          sort.field === field
                            ? "text-red-500"
                            : "text-gray-300 dark:text-muted-foreground/50"
                        )}
                      />
                    </span>
                  </th>
                )
              )}
              <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-muted-foreground">
                Category
              </th>
              <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-muted-foreground">
                Status
              </th>
              <th className="px-4 py-3 text-right text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-muted-foreground">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 dark:divide-border">
            {medicines.map((med) => (
              <tr
                key={med.id}
                className={cn(
                  "hover:bg-gray-50 dark:hover:bg-muted/20 transition-colors",
                  !med.is_active && "opacity-50"
                )}
              >
                {/* Selection */}
                <td className="px-4 py-3">
                  <Checkbox
                    checked={selectedIds.has(med.id)}
                    onCheckedChange={() => toggleOne(med.id)}
                  />
                </td>

                {/* Name + image */}
                <td className="px-4 py-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-9 h-9 rounded-lg bg-gray-100 dark:bg-muted/30 flex-shrink-0 overflow-hidden flex items-center justify-center">
                      {med.image_url ? (
                        <img
                          src={med.image_url}
                          alt=""
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <PackageX
                          size={16}
                          className="text-muted-foreground/40"
                        />
                      )}
                    </div>
                    <div className="min-w-0">
                      <p className="font-medium text-gray-900 dark:text-foreground truncate">
                        {med.name}
                        {med.featured && (
                          <Star
                            size={12}
                            className="inline ml-1 text-amber-400 fill-amber-400"
                          />
                        )}
                      </p>
                      {med.brand && (
                        <p className="text-xs text-muted-foreground truncate">
                          {med.brand}
                        </p>
                      )}
                    </div>
                  </div>
                </td>

                {/* Price */}
                <td className="px-4 py-3 font-semibold text-gray-900 dark:text-foreground whitespace-nowrap">
                  GH₵ {med.price}
                  {med.discount_price != null && med.discount_price < med.price && (
                    <span className="ml-1.5 text-xs text-green-600 line-through text-muted-foreground">
                      GH₵ {med.discount_price}
                    </span>
                  )}
                </td>

                {/* Stock */}
                <td className="px-4 py-3 whitespace-nowrap">
                  <span className="font-medium">{med.stock_quantity}</span>
                  <span className="text-xs text-muted-foreground ml-1">
                    / min {med.min_stock_level}
                  </span>
                </td>

                {/* Date */}
                <td className="px-4 py-3 text-muted-foreground whitespace-nowrap">
                  {new Date(med.created_at).toLocaleDateString("en-GB", {
                    day: "2-digit",
                    month: "short",
                    year: "numeric",
                  })}
                </td>

                {/* Category */}
                <td className="px-4 py-3 whitespace-nowrap">
                  <span className="text-xs font-medium text-muted-foreground bg-gray-100 dark:bg-muted/30 px-2 py-1 rounded-md">
                    {med.category || "—"}
                  </span>
                </td>

                {/* Stock status + Rx */}
                <td className="px-4 py-3">
                  <div className="flex flex-col gap-1">
                    {stockBadge(med.stock_status)}
                    {med.is_prescription_required && (
                      <StatusBadge variant="warning" label="Rx" />
                    )}
                  </div>
                </td>

                {/* Actions */}
                <td className="px-4 py-3">
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon" className="h-8 w-8">
                        <MoreHorizontal size={14} />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem asChild>
                        <Link href={`/medicines/${med.id}`}>
                          <Eye size={14} className="mr-2" />
                          View Details
                        </Link>
                      </DropdownMenuItem>
                      <DropdownMenuItem asChild>
                        <Link href={`/medicines/${med.id}?edit=true`}>
                          <Pencil size={14} className="mr-2" />
                          Edit
                        </Link>
                      </DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem
                        onClick={() =>
                          onToggleActive(med.id, !med.is_active)
                        }
                      >
                        {med.is_active ? (
                          <>
                            <PackageX size={14} className="mr-2" />
                            Deactivate
                          </>
                        ) : (
                          <>
                            <PackageX size={14} className="mr-2" />
                            Activate
                          </>
                        )}
                      </DropdownMenuItem>
                      <DropdownMenuItem
                        onClick={() =>
                          onToggleFeatured(med.id, !med.featured)
                        }
                      >
                        {med.featured ? (
                          <>
                            <StarOff size={14} className="mr-2" />
                            Unfeature
                          </>
                        ) : (
                          <>
                            <Star size={14} className="mr-2" />
                            Feature
                          </>
                        )}
                      </DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem
                        className="text-red-600 focus:text-red-600"
                        onClick={() => onDelete([med.id])}
                      >
                        <Trash2 size={14} className="mr-2" />
                        Delete
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </td>
              </tr>
            ))}

            {medicines.length === 0 && (
              <tr>
                <td
                  colSpan={8}
                  className="px-4 py-16 text-center text-muted-foreground"
                >
                  <PackageX
                    size={40}
                    className="mx-auto mb-3 text-muted-foreground/30"
                  />
                  <p className="font-medium">No medicines found</p>
                  <p className="text-xs mt-1">Try adjusting your filters.</p>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
