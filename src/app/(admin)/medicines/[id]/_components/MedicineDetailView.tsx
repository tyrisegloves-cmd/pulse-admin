"use client";

import React from "react";
import { Pencil, Package, Tag, Boxes, Factory } from "lucide-react";
import { Button } from "@/components/ui/shadcn/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/shadcn/card";
import { ImageGalleryUploader } from "../../_components/ImageGalleryUploader";
import { cn } from "@/lib/utils/cn";
import type { Medicine, StockStatus } from "@/types/medicine";

// ─── Formatting helpers ────────────────────────────────────────────────────────

/** Format a number as Ghana Cedi. Null/undefined → em dash. */
function formatCurrency(n: number | null | undefined): string {
  if (n == null) return "—";
  return `GH₵ ${n.toFixed(2)}`;
}

/** Format an ISO date string. Falls back to the raw string or em dash. */
function formatDate(s: string | null | undefined): string {
  if (!s) return "—";
  const d = new Date(s);
  if (isNaN(d.getTime())) return s;
  return d.toLocaleDateString(undefined, {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

/** Normalize any scalar for read-only display (empty/null → em dash). */
function display(v: string | number | null | undefined): string {
  if (v === null || v === undefined || v === "") return "—";
  return String(v);
}

// ─── Status pill ───────────────────────────────────────────────────────────────

type Tone = "green" | "amber" | "red" | "blue" | "gold" | "purple" | "neutral";

const TONE_CLASSES: Record<Tone, string> = {
  green: "text-green-700 bg-green-50 border-green-200 dark:text-green-400 dark:bg-green-950/40 dark:border-green-900/50",
  amber:
    "text-amber-700 bg-amber-50 border-amber-200 dark:text-amber-400 dark:bg-amber-950/40 dark:border-amber-900/50",
  red: "text-red-700 bg-red-50 border-red-200 dark:text-red-400 dark:bg-red-950/40 dark:border-red-900/50",
  blue: "text-blue-700 bg-blue-50 border-blue-200 dark:text-blue-400 dark:bg-blue-950/40 dark:border-blue-900/50",
  gold: "text-amber-700 bg-amber-50 border-amber-200 dark:text-amber-400 dark:bg-amber-950/40 dark:border-amber-900/50",
  purple:
    "text-purple-700 bg-purple-50 border-purple-200 dark:text-purple-400 dark:bg-purple-950/40 dark:border-purple-900/50",
  neutral: "text-muted-foreground bg-muted/40 border-border",
};

function Pill({
  children,
  tone = "neutral",
}: {
  children: React.ReactNode;
  tone?: Tone;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full border",
        TONE_CLASSES[tone]
      )}
    >
      {children}
    </span>
  );
}

function StockPill({ status }: { status: StockStatus }) {
  switch (status) {
    case "in_stock":
      return <Pill tone="green">● In Stock</Pill>;
    case "low_stock":
      return <Pill tone="amber">● Low Stock</Pill>;
    case "out_of_stock":
      return <Pill tone="red">● Out of Stock</Pill>;
  }
}

// ─── Layout primitives ─────────────────────────────────────────────────────────

/** A labeled value row inside a detail section. */
function Field({
  label,
  value,
}: {
  label: string;
  value: React.ReactNode;
}) {
  return (
    <div className="space-y-0.5">
      <dt className="text-[11px] uppercase tracking-wide text-muted-foreground font-medium">
        {label}
      </dt>
      <dd className="text-sm text-foreground break-words">{value ?? "—"}</dd>
    </div>
  );
}

/** A quick-info chip in the hero (matches the orders/[id] chip style). */
function Chip({
  icon: Icon,
  label,
  value,
}: {
  icon: React.ComponentType<{ size?: number; className?: string }>;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-center gap-3 p-3 rounded-xl bg-muted/30 border border-border">
      <Icon size={16} className="text-muted-foreground shrink-0" />
      <div className="min-w-0">
        <p className="text-[11px] text-muted-foreground">{label}</p>
        <p className="text-xs font-semibold text-foreground truncate">
          {value}
        </p>
      </div>
    </div>
  );
}

/** A titled card wrapping a definition list of fields. */
function DetailCard({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4">
          {children}
        </dl>
      </CardContent>
    </Card>
  );
}

// ─── Main view ─────────────────────────────────────────────────────────────────

export function MedicineDetailView({
  medicine,
  onEdit,
}: {
  medicine: Medicine;
  onEdit: () => void;
}) {
  return (
    <div className="space-y-6">
      {/* ── Hero ── */}
      <div className="bg-white dark:bg-card border border-gray-200 dark:border-border rounded-xl p-6 shadow-sm">
        <div className="flex items-start gap-5">
          {/* Image / placeholder */}
          <div className="w-20 h-20 rounded-2xl overflow-hidden flex-shrink-0 bg-muted/40 border border-border flex items-center justify-center">
            {medicine.image_url ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={medicine.image_url}
                alt={medicine.name}
                className="w-full h-full object-cover"
              />
            ) : (
              <Package size={28} className="text-muted-foreground/60" />
            )}
          </div>

          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-3 flex-wrap">
              <div className="min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <h2 className="text-xl font-extrabold text-foreground break-words">
                    {medicine.name}
                  </h2>
                  {medicine.featured && <Pill tone="gold">★ Featured</Pill>}
                </div>
                <div className="flex items-center gap-1.5 flex-wrap mt-2">
                  <StockPill status={medicine.stock_status} />
                  <Pill tone={medicine.is_active ? "blue" : "neutral"}>
                    {medicine.is_active ? "Active" : "Inactive"}
                  </Pill>
                  {medicine.is_prescription_required && (
                    <Pill tone="purple">Rx · Prescription</Pill>
                  )}
                </div>
                {medicine.description && (
                  <p className="text-sm text-muted-foreground mt-3 break-words">
                    {medicine.description}
                  </p>
                )}
              </div>
              <Button onClick={onEdit} className="shrink-0">
                <Pencil size={16} className="mr-2" />
                Edit Medicine
              </Button>
            </div>
          </div>
        </div>

        {/* Quick info chips */}
        <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-3">
          <Chip icon={Tag} label="Price" value={formatCurrency(medicine.price)} />
          <Chip
            icon={Boxes}
            label="Stock"
            value={display(medicine.stock_quantity)}
          />
          <Chip
            icon={Tag}
            label="Category"
            value={display(medicine.category)}
          />
          <Chip
            icon={Factory}
            label="Manufacturer"
            value={display(medicine.manufacturer)}
          />
        </div>
      </div>

      {/* ── Image Gallery (read-only) ── */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Image Gallery</CardTitle>
        </CardHeader>
        <CardContent>
          <ImageGalleryUploader productId={medicine.id} readOnly />
        </CardContent>
      </Card>

      {/* ── Detail sections ── */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <DetailCard title="Basic Information">
          <Field label="Brand" value={display(medicine.brand)} />
          <Field label="Generic Name" value={display(medicine.generic_name)} />
          <Field label="Category" value={display(medicine.category)} />
          <Field label="SKU" value={display(medicine.sku)} />
          <Field label="Barcode" value={display(medicine.barcode)} />
        </DetailCard>

        <DetailCard title="Pricing & Stock">
          <Field label="Selling Price" value={formatCurrency(medicine.price)} />
          <Field label="Cost Price" value={formatCurrency(medicine.cost_price)} />
          <Field
            label="Discount Price"
            value={formatCurrency(medicine.discount_price)}
          />
          <Field
            label="Stock Quantity"
            value={display(medicine.stock_quantity)}
          />
          <Field
            label="Min Stock Level"
            value={display(medicine.min_stock_level)}
          />
          <Field
            label="In Stock"
            value={medicine.in_stock ? "Yes" : "No"}
          />
        </DetailCard>

        <DetailCard title="Dosage & Manufacturer">
          <Field label="Dosage Form" value={display(medicine.dosage_form)} />
          <Field label="Dosage" value={display(medicine.dosage)} />
          <Field label="Strength" value={display(medicine.strength)} />
          <Field label="Pack Size" value={display(medicine.pack_size)} />
          <Field label="Manufacturer" value={display(medicine.manufacturer)} />
          <Field label="Batch Number" value={display(medicine.batch_number)} />
          <Field
            label="Expiry Date"
            value={formatDate(medicine.expiry_date)}
          />
        </DetailCard>

        <DetailCard title="Medical Details">
          <Field
            label="Active Ingredient"
            value={display(medicine.active_ingredient)}
          />
          <Field
            label="Prescription Required"
            value={medicine.is_prescription_required ? "Yes" : "No"}
          />
          <Field
            label="Usage Instructions"
            value={display(medicine.usage_instructions)}
          />
          <Field label="Side Effects" value={display(medicine.side_effects)} />
          <Field
            label="Storage Instructions"
            value={display(medicine.storage_instructions)}
          />
        </DetailCard>
      </div>

      {/* ── Metadata ── */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Metadata</CardTitle>
        </CardHeader>
        <CardContent>
          <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-4">
            <Field label="Active" value={medicine.is_active ? "Yes" : "No"} />
            <Field label="Featured" value={medicine.featured ? "Yes" : "No"} />
            <Field label="Created" value={formatDate(medicine.created_at)} />
            <Field
              label="Last Updated"
              value={formatDate(medicine.updated_at)}
            />
          </dl>
        </CardContent>
      </Card>
    </div>
  );
}
