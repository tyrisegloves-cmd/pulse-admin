/**
 * Medicine Management domain types.
 *
 * These are UI/business-layer types built on top of the database Row types.
 * They decouple the component layer from the raw Supabase schema and add
 * computed/derived fields (e.g. stock_status, image_urls array).
 */

import type { Database } from "@/types/database";

/** A product row from Supabase, augmented with derived fields. */
export type Medicine = Database["public"]["Tables"]["products"]["Row"] & {
  /** Computed stock status based on quantity vs min_stock_level. */
  stock_status: StockStatus;
};

/** Stock status derived from stock_quantity and min_stock_level. */
export type StockStatus = "in_stock" | "low_stock" | "out_of_stock";

/** Values for creating a new product via the insert endpoint. */
export type MedicineInsert = Database["public"]["Tables"]["products"]["Insert"];

/** Values for updating an existing product. All fields are optional. */
export type MedicineUpdate = Database["public"]["Tables"]["products"]["Update"];

/** A stock movement record. */
export type StockMovement = Database["public"]["Tables"]["stock_movements"]["Row"];

/** Stock movement insert payload. */
export type StockMovementInsert = Database["public"]["Tables"]["stock_movements"]["Insert"];

/** Dosage form options for the dropdown. */
export const DOSAGE_FORMS = [
  "Tablet",
  "Capsule",
  "Syrup",
  "Suspension",
  "Cream",
  "Ointment",
  "Gel",
  "Drops",
  "Injection",
  "Inhaler",
  "Spray",
  "Powder",
  "Lozenge",
  "Patch",
  "Suppository",
  "Solution",
  "Other",
] as const;

export type DosageForm = (typeof DOSAGE_FORMS)[number];

/** Sort field options for the medicines list. */
export type MedicineSortField =
  | "name"
  | "price"
  | "stock_quantity"
  | "created_at";

/** Sort direction. */
export type SortDirection = "asc" | "desc";

/** Combined sort option. */
export type MedicineSort = {
  field: MedicineSortField;
  direction: SortDirection;
};

/** Filter state for the medicines dashboard. */
export interface MedicineFilters {
  search: string;
  category: string | null;
  stockStatus: StockStatus | null;
  prescriptionOnly: boolean | null;
}

/** Pagination state. */
export interface PaginationState {
  page: number;
  pageSize: number;
}

/** Dashboard statistics derived from the products table. */
export interface MedicineStats {
  total: number;
  active: number;
  outOfStock: number;
  lowStock: number;
  categories: number;
}

/** A product image row from the gallery table. */
export type ProductImage = Database["public"]["Tables"]["product_images"]["Row"];

/** Values for inserting a new product image. */
export type ProductImageInsert = Database["public"]["Tables"]["product_images"]["Insert"];

/** View mode for the medicines grid. */
export type ViewMode = "table" | "grid";
