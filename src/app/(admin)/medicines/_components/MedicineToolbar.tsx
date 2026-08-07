"use client";

import React from "react";
import { LayoutGrid, List, ArrowUpDown } from "lucide-react";
import { Button } from "@/components/ui/shadcn/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/shadcn/dropdown-menu";
import type { MedicineSort, ViewMode } from "@/types/medicine";

const SORT_OPTIONS: { field: MedicineSort["field"]; label: string }[] = [
  { field: "name", label: "Name" },
  { field: "price", label: "Price" },
  { field: "stock_quantity", label: "Quantity" },
  { field: "created_at", label: "Date Added" },
];

interface MedicineToolbarProps {
  sort: MedicineSort;
  viewMode: ViewMode;
  selectedCount: number;
  onSortChange: (sort: MedicineSort) => void;
  onViewModeChange: (mode: ViewMode) => void;
  onBulkDelete: () => void;
}

/**
 * Toolbar with sort selector, view toggle (table/grid), and bulk actions.
 */
export function MedicineToolbar({
  sort,
  viewMode,
  selectedCount,
  onSortChange,
  onViewModeChange,
  onBulkDelete,
}: MedicineToolbarProps) {
  const cycleSortDir = () => {
    onSortChange({
      ...sort,
      direction: sort.direction === "asc" ? "desc" : "asc",
    });
  };

  return (
    <div className="flex items-center justify-between gap-3 flex-wrap">
      {/* Left: Sort */}
      <div className="flex items-center gap-2">
        <span className="text-xs font-medium text-muted-foreground">Sort by:</span>
        <Select
          value={sort.field}
          onValueChange={(v) =>
            onSortChange({ ...sort, field: v as MedicineSort["field"] })
          }
        >
          <SelectTrigger className="w-[140px] h-9">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {SORT_OPTIONS.map((opt) => (
              <SelectItem key={opt.field} value={opt.field}>
                {opt.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Button variant="outline" size="icon" className="h-9 w-9" onClick={cycleSortDir}>
          <ArrowUpDown size={14} />
        </Button>
        <span className="text-xs text-muted-foreground capitalize">
          {sort.direction}
        </span>
      </div>

      {/* Right: View toggle + Bulk actions */}
      <div className="flex items-center gap-2">
        {/* View toggle */}
        <div className="flex items-center border border-border rounded-lg overflow-hidden">
          <Button
            variant={viewMode === "table" ? "default" : "ghost"}
            size="icon"
            className="h-9 w-9 rounded-none"
            onClick={() => onViewModeChange("table")}
          >
            <List size={14} />
          </Button>
          <Button
            variant={viewMode === "grid" ? "default" : "ghost"}
            size="icon"
            className="h-9 w-9 rounded-none"
            onClick={() => onViewModeChange("grid")}
          >
            <LayoutGrid size={14} />
          </Button>
        </div>

        {/* Bulk actions */}
        {selectedCount > 0 && (
          <div className="flex items-center gap-2 pl-2 border-l border-border">
            <span className="text-xs font-medium text-muted-foreground">
              {selectedCount} selected
            </span>
            <Button
              variant="outline"
              size="sm"
              className="text-red-600 border-red-200 hover:bg-red-50 hover:text-red-700"
              onClick={onBulkDelete}
            >
              Delete Selected
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
