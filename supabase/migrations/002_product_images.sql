-- =============================================================================
-- Pulse Pharma — Product Images Gallery
-- =============================================================================
-- Adds a `product_images` child table so each product can have multiple
-- images (beyond the single `image_url` cover on `products`).
--
-- Run this in the Supabase SQL Editor after 001_medicine_management.sql.
-- =============================================================================

BEGIN;

-- ── 1. product_images table ───────────────────────────────────────────────────

CREATE TABLE IF NOT EXISTS public.product_images (
  id          uuid        PRIMARY KEY DEFAULT gen_random_uuid(),
  product_id  uuid        NOT NULL REFERENCES public.products(id) ON DELETE CASCADE,
  url         text        NOT NULL,
  created_at  timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_product_images_product ON public.product_images(product_id);
CREATE INDEX IF NOT EXISTS idx_product_images_created  ON public.product_images(created_at ASC);

-- ── 2. Row Level Security ────────────────────────────────────────────────────

ALTER TABLE public.product_images ENABLE ROW LEVEL SECURITY;

-- Public: read all gallery images (URLs are public via storage policies already;
-- the public website needs this to display product galleries).
CREATE POLICY "Public read product images"
  ON public.product_images FOR SELECT
  USING (true);

-- Admin roles: full read (including for inactive products)
CREATE POLICY "Admin read product images"
  ON public.product_images FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM public.profiles
      WHERE profiles.id = auth.uid()
      AND profiles.role IN ('admin', 'super_admin')
    )
  );

-- Admin roles: insert
CREATE POLICY "Admin insert product images"
  ON public.product_images FOR INSERT
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM public.profiles
      WHERE profiles.id = auth.uid()
      AND profiles.role IN ('admin', 'super_admin')
    )
  );

-- Admin roles: delete
CREATE POLICY "Admin delete product images"
  ON public.product_images FOR DELETE
  USING (
    EXISTS (
      SELECT 1 FROM public.profiles
      WHERE profiles.id = auth.uid()
      AND profiles.role IN ('admin', 'super_admin')
    )
  );

COMMIT;

-- =============================================================================
-- Done. Products can now have an unlimited gallery of images stored in the
-- existing `medicine-images` bucket. The single `image_url` cover on `products`
-- is untouched and continues to work for the public website.
-- =============================================================================
