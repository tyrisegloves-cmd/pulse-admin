"use client";

import React from "react";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { Input } from "@/components/ui/shadcn/input";
import { Button } from "@/components/ui/shadcn/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { MedicineFilters as Filters, StockStatus } from "@/types/medicine";

interface MedicineFiltersBarProps {
  filters: Filters;
  categories: string[];
  onFiltersChange: (filters: Filters) => void;
}

/**
 * Search, category, stock status, and prescription filters
 * for the Medicines dashboard.
 */
export function MedicineFiltersBar({
  filters,
  categories,
  onFiltersChange,
}: MedicineFiltersBarProps) {
  const update = (patch: Partial<Filters>) =>
    onFiltersChange({ ...filters, ...patch });

  const hasActiveFilters =
    filters.search.trim() !== "" ||
    filters.category !== null ||
    filters.stockStatus !== null ||
    filters.prescriptionOnly === true;

  const clearFilters = () =>
    onFiltersChange({
      search: "",
      category: null,
      stockStatus: null,
      prescriptionOnly: null,
    });

  return (
    <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
      {/* Search */}
      <div className="relative flex-1 min-w-0">
        <Search
          size={16}
          className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
        />
        <Input
          placeholder="Search by name, brand, SKU, or generic name..."
          value={filters.search}
          onChange={(e) => update({ search: e.target.value })}
          className="pl-9"
        />
      </div>

      {/* Category filter */}
      <Select
        value={filters.category ?? "__all__"}
        onValueChange={(v) =>
          update({ category: v === "__all__" ? null : v })
        }
      >
        <SelectTrigger className="w-full sm:w-[180px]">
          <SelectValue placeholder="All Categories" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="__all__">All Categories</SelectItem>
          {categories.map((cat) => (
            <SelectItem key={cat} value={cat}>
              {cat}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      {/* Stock status filter */}
      <Select
        value={filters.stockStatus ?? "__all__"}
        onValueChange={(v) =>
          update({
            stockStatus: v === "__all__" ? null : (v as StockStatus),
          })
        }
      >
        <SelectTrigger className="w-full sm:w-[160px]">
          <SlidersHorizontal size={14} className="mr-2 text-muted-foreground" />
          <SelectValue placeholder="All Stock" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="__all__">All Stock Levels</SelectItem>
          <SelectItem value="in_stock">In Stock</SelectItem>
          <SelectItem value="low_stock">Low Stock</SelectItem>
          <SelectItem value="out_of_stock">Out of Stock</SelectItem>
        </SelectContent>
      </Select>

      {/* Clear filters */}
      {hasActiveFilters && (
        <Button variant="ghost" size="sm" onClick={clearFilters}>
          <X size={14} className="mr-1" />
          Clear
        </Button>
      )}
    </div>
  );
}
