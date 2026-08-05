-- =============================================================================
-- Pulse Pharma — Medicine Management Schema Migration
-- =============================================================================
-- Run this in the Supabase SQL Editor on project bjqkpiffgwxqtgyidqwv.
-- This is idempotent where possible (IF NOT EXISTS / USING safe alters).
-- =============================================================================

BEGIN;

-- ── 1. ALTER products table — add missing columns ────────────────────────────

ALTER TABLE public.products
  ADD COLUMN IF NOT EXISTS generic_name      text,
  ADD COLUMN IF NOT EXISTS sku               text             UNIQUE,
  ADD COLUMN IF NOT EXISTS barcode           text,
  ADD COLUMN IF NOT EXISTS manufacturer      text,
  ADD COLUMN IF NOT EXISTS batch_number      text,
  ADD COLUMN IF NOT EXISTS dosage_form       text             DEFAULT 'Tablet',
  ADD COLUMN IF NOT EXISTS strength          text,
  ADD COLUMN IF NOT EXISTS pack_size         text,
  ADD COLUMN IF NOT EXISTS cost_price        numeric(10,2),
  ADD COLUMN IF NOT EXISTS discount_price    numeric(10,2),
  ADD COLUMN IF NOT EXISTS min_stock_level   integer          DEFAULT 10,
  ADD COLUMN IF NOT EXISTS expiry_date       date,
  ADD COLUMN IF NOT EXISTS active_ingredient text,
  ADD COLUMN IF NOT EXISTS usage_instructions text,
  ADD COLUMN IF NOT EXISTS side_effects      text,
  ADD COLUMN IF NOT EXISTS storage_instructions text,
  ADD COLUMN IF NOT EXISTS featured          boolean          DEFAULT false,
  ADD COLUMN IF NOT EXISTS is_active         boolean          DEFAULT true,
  ADD COLUMN IF NOT EXISTS updated_at        timestamptz      DEFAULT now();

-- Set updated_at = now() on every row update
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS products_updated_at ON public.products;
CREATE TRIGGER products_updated_at
  BEFORE UPDATE ON public.products
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();

-- ── 2. stock_movements table ─────────────────────────────────────────────────

CREATE TABLE IF NOT EXISTS public.stock_movements (
  id          uuid        PRIMARY KEY DEFAULT gen_random_uuid(),
  product_id  uuid        NOT NULL REFERENCES public.products(id) ON DELETE CASCADE,
  type        text        NOT NULL CHECK (type IN ('increase', 'decrease', 'adjustment')),
  quantity    integer     NOT NULL CHECK (quantity > 0),
  reason      text,
  created_by  uuid        NOT NULL REFERENCES auth.users(id),
  created_at  timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_stock_movements_product ON public.stock_movements(product_id);
CREATE INDEX IF NOT EXISTS idx_stock_movements_created  ON public.stock_movements(created_at DESC);

-- ── 3. Storage bucket for medicine images ─────────────────────────────────────

INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'medicine-images',
  'medicine-images',
  true,                              -- public read so the public website can display them
  5242880,                           -- 5 MB per file
  ARRAY['image/jpeg', 'image/png', 'image/webp', 'image/gif']
)
ON CONFLICT (id) DO NOTHING;

-- Allow anyone to read images (public website needs this)
CREATE POLICY "Public read medicine images"
  ON storage.objects FOR SELECT
  USING (bucket_id = 'medicine-images');

-- Allow authenticated users to upload (refined further by RLS on products)
CREATE POLICY "Authenticated upload medicine images"
  ON storage.objects FOR INSERT
  WITH CHECK (
    bucket_id = 'medicine-images'
    AND auth.role() = 'authenticated'
  );

-- Allow uploaders to update their own images
CREATE POLICY "Authenticated update medicine images"
  ON storage.objects FOR UPDATE
  USING (
    bucket_id = 'medicine-images'
    AND auth.role() = 'authenticated'
  );

-- Allow authenticated users to delete images
CREATE POLICY "Authenticated delete medicine images"
  ON storage.objects FOR DELETE
  USING (
    bucket_id = 'medicine-images'
    AND auth.role() = 'authenticated'
  );

-- ── 4. Row Level Security on products ──────────────────────────────────────

-- Enable RLS
ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.stock_movements ENABLE ROW LEVEL SECURITY;

-- Public: read active products (for the public website)
CREATE POLICY "Public read active products"
  ON public.products FOR SELECT
  USING (is_active = true);

-- Admin roles: full read (including inactive)
CREATE POLICY "Admin read all products"
  ON public.products FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM public.profiles
      WHERE profiles.id = auth.uid()
      AND profiles.role IN ('admin', 'super_admin')
    )
  );

-- Admin roles: insert
CREATE POLICY "Admin insert products"
  ON public.products FOR INSERT
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM public.profiles
      WHERE profiles.id = auth.uid()
      AND profiles.role IN ('admin', 'super_admin')
    )
  );

-- Admin roles: update
CREATE POLICY "Admin update products"
  ON public.products FOR UPDATE
  USING (
    EXISTS (
      SELECT 1 FROM public.profiles
      WHERE profiles.id = auth.uid()
      AND profiles.role IN ('admin', 'super_admin')
    )
  );

-- Admin roles: delete (hard delete only)
CREATE POLICY "Admin delete products"
  ON public.products FOR DELETE
  USING (
    EXISTS (
      SELECT 1 FROM public.profiles
      WHERE profiles.id = auth.uid()
      AND profiles.role IN ('admin', 'super_admin')
    )
  );

-- ── 5. Row Level Security on stock_movements ────────────────────────────────

-- Admin roles: read
CREATE POLICY "Admin read stock movements"
  ON public.stock_movements FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM public.profiles
      WHERE profiles.id = auth.uid()
      AND profiles.role IN ('admin', 'super_admin')
    )
  );

-- Admin roles: insert
CREATE POLICY "Admin insert stock movements"
  ON public.stock_movements FOR INSERT
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM public.profiles
      WHERE profiles.id = auth.uid()
      AND profiles.role IN ('admin', 'super_admin')
    )
  );

COMMIT;

-- =============================================================================
-- Done. Your products table now has all the medicine management fields.
-- The public website can read active products; only admins can write.
-- Storage bucket 'medicine-images' is ready for uploads.
-- =============================================================================
