/**
 * Medicines Service — CRUD + Storage for the products table.
 *
 * All Supabase interactions for the Medicine Management module live here.
 * UI components import from this module; they never call supabase directly.
 *
 * Uses the browser-side client (all medicine management pages are client
 * components behind the admin guard, so RLS applies via the user's JWT).
 */

import { supabase } from "@/lib/supabase/client";
import type {
  Medicine,
  MedicineInsert,
  MedicineUpdate,
  MedicineStats,
  StockStatus,
  StockMovement,
  StockMovementInsert,
  ProductImage,
  MedicineSort,
  MedicineFilters,
  PaginationState,
} from "@/types/medicine";

/** The storage bucket name for product images. */
export const MEDICINE_IMAGES_BUCKET = "medicine-images";

// ─── Helpers ─────────────────────────────────────────────────────────────────

/**
 * Compute the stock_status derived field from raw row data.
 * Must be called client-side since PostgREST doesn't compute virtual columns.
 */
function enrichWithStockStatus(
  row: Record<string, unknown>
): Medicine {
  const qty = (row.stock_quantity as number) ?? 0;
  const min = (row.min_stock_level as number) ?? 10;

  let stock_status: StockStatus = "in_stock";
  if (qty <= 0) stock_status = "out_of_stock";
  else if (qty <= min) stock_status = "low_stock";

  return { ...row, stock_status } as Medicine;
}

// ─── Fetch stats ─────────────────────────────────────────────────────────────

/**
 * Fetch dashboard-level statistics for the medicines page.
 * Runs 5 lightweight count queries in parallel.
 */
export async function fetchMedicineStats(): Promise<MedicineStats> {
  const [totalRes, activeRes, outRes, lowRes, catRes] = await Promise.all([
    supabase.from("products").select("id", { count: "exact", head: true }),
    supabase
      .from("products")
      .select("id", { count: "exact", head: true })
      .eq("is_active", true),
    supabase
      .from("products")
      .select("id", { count: "exact", head: true })
      .eq("stock_quantity", 0),
    supabase
      .from("products")
      .select("id", { count: "exact", head: true })
      .lt("stock_quantity", 10)
      .gt("stock_quantity", 0),
    supabase.from("products").select("category"),
  ]);

  // Derive distinct category count from the actual rows
  const distinctCats = new Set(
    (catRes.data ?? [])
      .map((r) => r.category)
      .filter((c): c is string => typeof c === "string" && c.length > 0)
  );

  return {
    total: totalRes.count ?? 0,
    active: activeRes.count ?? 0,
    outOfStock: outRes.count ?? 0,
    lowStock: lowRes.count ?? 0,
    categories: distinctCats.size,
  };
}

// ─── Fetch medicines (paginated, filtered, sorted) ────────────────────────────

export interface FetchMedicinesResult {
  medicines: Medicine[];
  totalCount: number;
  categories: string[];
}

/**
 * Fetch a paginated, filtered, sorted list of medicines.
 * Returns the enriched rows plus total count for pagination.
 */
export async function fetchMedicines(
  filters: MedicineFilters,
  sort: MedicineSort,
  pagination: PaginationState
): Promise<FetchMedicinesResult> {
  const from = (pagination.page - 1) * pagination.pageSize;
  const to = from + pagination.pageSize - 1;

  let query = supabase
    .from("products")
    .select("*", { count: "exact" })
    .range(from, to);

  // Search (name or brand or sku)
  if (filters.search.trim()) {
    const term = `%${filters.search.trim()}%`;
    query = query.or(
      `name.ilike.${term},brand.ilike.${term},sku.ilike.${term},generic_name.ilike.${term}`
    );
  }

  // Category filter
  if (filters.category) {
    query = query.eq("category", filters.category);
  }

  // Stock status filter
  if (filters.stockStatus === "out_of_stock") {
    query = query.eq("stock_quantity", 0);
  } else if (filters.stockStatus === "low_stock") {
    query = query.gt("stock_quantity", 0).lt("stock_quantity", 10);
  } else if (filters.stockStatus === "in_stock") {
    query = query.gte("stock_quantity", 10);
  }

  // Prescription-only filter
  if (filters.prescriptionOnly === true) {
    query = query.eq("is_prescription_required", true);
  }

  // Sort
  query = query.order(sort.field, { ascending: sort.direction === "asc" });

  const { data, count, error } = await query;
  if (error) throw new Error(error.message);

  // Enrich rows with computed stock_status
  const medicines: Medicine[] = (data ?? []).map((row) =>
    enrichWithStockStatus(row)
  );

  // Fetch distinct categories for the filter dropdown
  const { data: catData } = await supabase
    .from("products")
    .select("category")
    .not("category", "is", null);
  const categories = [
    ...new Set(
      (catData ?? [])
        .map((r) => r.category as string)
        .filter(Boolean)
    ),
  ].sort();

  return { medicines, totalCount: count ?? 0, categories };
}

// ─── Fetch single medicine ────────────────────────────────────────────────────

export async function fetchMedicineById(id: string): Promise<Medicine | null> {
  const { data, error } = await supabase
    .from("products")
    .select("*")
    .eq("id", id)
    .single();

  if (error) {
    if (error.code === "PGRST116") return null; // not found
    throw new Error(error.message);
  }

  return enrichWithStockStatus(data);
}

// ─── Create medicine ─────────────────────────────────────────────────────────

export async function createMedicine(
  values: MedicineInsert
): Promise<Medicine> {
  const { data, error } = await supabase
    .from("products")
    .insert(values)
    .select("*")
    .single();

  if (error) throw new Error(error.message);
  return enrichWithStockStatus(data);
}

// ─── Update medicine ─────────────────────────────────────────────────────────

export async function updateMedicine(
  id: string,
  values: MedicineUpdate
): Promise<Medicine> {
  const { data, error } = await supabase
    .from("products")
    .update(values)
    .eq("id", id)
    .select("*")
    .single();

  if (error) throw new Error(error.message);
  return enrichWithStockStatus(data);
}

// ─── Delete medicine ─────────────────────────────────────────────────────────

export async function deleteMedicine(id: string): Promise<void> {
  const { error } = await supabase.from("products").delete().eq("id", id);
  if (error) throw new Error(error.message);
}

// ─── Bulk delete ───────────────────────────────────────────────────────────

export async function bulkDeleteMedicines(ids: string[]): Promise<void> {
  const { error } = await supabase.from("products").delete().in("id", ids);
  if (error) throw new Error(error.message);
}

// ─── Stock adjustment ───────────────────────────────────────────────────────

/**
 * Adjust stock for a product.
 * Records the movement in stock_movements and updates the product's
 * stock_quantity and in_stock flag atomically within a single update.
 */
export async function adjustStock(
  productId: string,
  type: "increase" | "decrease" | "adjustment",
  quantity: number,
  reason: string,
  userId: string
): Promise<void> {
  // First, fetch current stock to compute new quantity
  const { data: product, error: fetchErr } = await supabase
    .from("products")
    .select("stock_quantity")
    .eq("id", productId)
    .single();

  if (fetchErr || !product) throw new Error("Product not found");

  let newQty = product.stock_quantity;
  if (type === "increase") newQty += quantity;
  else if (type === "decrease") newQty = Math.max(0, newQty - quantity);
  else {
    // adjustment: quantity is the absolute new value
    newQty = Math.max(0, quantity);
  }

  // Update product stock
  const { error: updateErr } = await supabase
    .from("products")
    .update({
      stock_quantity: newQty,
      in_stock: newQty > 0,
    })
    .eq("id", productId);

  if (updateErr) throw new Error(updateErr.message);

  // Record the movement
  const { error: moveErr } = await supabase.from("stock_movements").insert({
    product_id: productId,
    type,
    quantity,
    reason,
    created_by: userId,
  });

  if (moveErr) throw new Error(moveErr.message);
}

// ─── Fetch stock movements ──────────────────────────────────────────────────

export async function fetchStockMovements(
  productId: string,
  limit = 20
): Promise<StockMovement[]> {
  const { data, error } = await supabase
    .from("stock_movements")
    .select("*")
    .eq("product_id", productId)
    .order("created_at", { ascending: false })
    .limit(limit);

  if (error) throw new Error(error.message);
  return (data ?? []) as StockMovement[];
}

// ─── Image upload ───────────────────────────────────────────────────────────

/**
 * Upload a file to the medicine-images storage bucket.
 * Returns the public URL of the uploaded file.
 */
export async function uploadMedicineImage(
  file: File,
  productId: string
): Promise<string> {
  const ext = file.name.split(".").pop();
  const path = `${productId}/${Date.now()}.${ext}`;

  const { error } = await supabase.storage
    .from(MEDICINE_IMAGES_BUCKET)
    .upload(path, file, {
      cacheControl: "3600",
      upsert: false,
    });

  if (error) throw new Error(error.message);

  const {
    data: { publicUrl },
  } = supabase.storage.from(MEDICINE_IMAGES_BUCKET).getPublicUrl(path);

  return publicUrl;
}

/**
 * Delete a file from the medicine-images bucket.
 * Accepts either a full URL or a storage path.
 */
export async function deleteMedicineImage(urlOrPath: string): Promise<void> {
  // Extract the path from a full URL if needed
  let path = urlOrPath;
  const bucketUrl = supabase.storage
    .from(MEDICINE_IMAGES_BUCKET)
    .getPublicUrl("")
    .data.publicUrl.replace(/\/$/, "");

  if (urlOrPath.startsWith(bucketUrl)) {
    path = urlOrPath.replace(bucketUrl + "/", "");
  }

  const { error } = await supabase.storage
    .from(MEDICINE_IMAGES_BUCKET)
    .remove([path]);

  if (error) throw new Error(error.message);
}

// ─── Toggle active/featured flags ────────────────────────────────────────────

export async function toggleMedicineActive(
  id: string,
  isActive: boolean
): Promise<Medicine> {
  return updateMedicine(id, { is_active: isActive });
}

export async function toggleMedicineFeatured(
  id: string,
  isFeatured: boolean
): Promise<Medicine> {
  return updateMedicine(id, { featured: isFeatured });
}

// ─── Product images (gallery) ─────────────────────────────────────────────────

/**
 * Fetch all gallery images for a product, ordered by upload time.
 */
export async function fetchProductImages(
  productId: string
): Promise<ProductImage[]> {
  const { data, error } = await supabase
    .from("product_images")
    .select("*")
    .eq("product_id", productId)
    .order("created_at", { ascending: true });

  if (error) throw new Error(error.message);
  return (data ?? []) as ProductImage[];
}

/**
 * Upload a file to the medicine-images bucket and record it in product_images.
 * Returns the new row. If the DB insert fails, attempts to remove the uploaded
 * file (best-effort).
 */
export async function addProductImage(
  productId: string,
  file: File
): Promise<ProductImage> {
  const ext = file.name.split(".").pop();
  const path = `${productId}/gallery/${Date.now()}.${ext}`;

  // 1. Upload to storage
  const { error: uploadErr } = await supabase.storage
    .from(MEDICINE_IMAGES_BUCKET)
    .upload(path, file, {
      cacheControl: "3600",
      upsert: false,
    });

  if (uploadErr) throw new Error(uploadErr.message);

  const {
    data: { publicUrl },
  } = supabase.storage.from(MEDICINE_IMAGES_BUCKET).getPublicUrl(path);

  // 2. Insert row
  const { data, error } = await supabase
    .from("product_images")
    .insert({ product_id: productId, url: publicUrl })
    .select("*")
    .single();

  if (error) {
    // Best-effort: clean up the orphaned storage object.
    supabase.storage.from(MEDICINE_IMAGES_BUCKET).remove([path]);
    throw new Error(error.message);
  }

  return data as ProductImage;
}

/**
 * Delete a product image (DB row + storage object).
 * Row is deleted first; storage cleanup is best-effort.
 */
export async function deleteProductImage(
  image: ProductImage
): Promise<void> {
  // 1. Delete the DB row
  const { error } = await supabase
    .from("product_images")
    .delete()
    .eq("id", image.id);

  if (error) throw new Error(error.message);

  // 2. Best-effort storage cleanup (reuse path extraction from deleteMedicineImage)
  try {
    const bucketUrl = supabase.storage
      .from(MEDICINE_IMAGES_BUCKET)
      .getPublicUrl("")
      .data.publicUrl.replace(/\/$/, "");

    let path = image.url;
    if (image.url.startsWith(bucketUrl)) {
      path = image.url.replace(bucketUrl + "/", "");
    }

    await supabase.storage.from(MEDICINE_IMAGES_BUCKET).remove([path]);
  } catch {
    // Storage cleanup failure is non-blocking.
  }
}
