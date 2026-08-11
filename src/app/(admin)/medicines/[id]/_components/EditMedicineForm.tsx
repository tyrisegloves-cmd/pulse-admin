"use client";

import React, { useState, useCallback } from "react";
import {
  Loader2,
  Save,
  ChevronDown,
  ChevronUp,
  AlertTriangle,
} from "lucide-react";
import { Button } from "@/components/ui/shadcn/button";
import { Input } from "@/components/ui/shadcn/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/shadcn/card";
import { Separator } from "@/components/ui/shadcn/separator";
// Reuses the Section 3 ImageUploader as-is (its `value` prop previews an
// existing image URL). Section 3 is intentionally left unmodified.
import { ImageUploader } from "../../new/_components/ImageUploader";
import { ImageGalleryUploader } from "../../_components/ImageGalleryUploader";
import {
  updateMedicine,
  uploadMedicineImage,
  deleteMedicineImage,
} from "@/services/medicines-service";
import { DOSAGE_FORMS } from "@/types/medicine";
import type { Medicine, MedicineUpdate } from "@/types/medicine";

// ─── Form data shape (all inputs as strings; numbers parsed on submit) ─────────

interface MedicineFormData {
  name: string;
  brand: string;
  generic_name: string;
  description: string;
  category: string;
  sku: string;
  barcode: string;
  price: string;
  cost_price: string;
  discount_price: string;
  stock_quantity: string;
  min_stock_level: string;
  in_stock: boolean;
  dosage_form: string;
  dosage: string;
  strength: string;
  pack_size: string;
  manufacturer: string;
  batch_number: string;
  expiry_date: string;
  active_ingredient: string;
  is_prescription_required: boolean;
  usage_instructions: string;
  side_effects: string;
  storage_instructions: string;
  featured: boolean;
  is_active: boolean;
}

/** Map a loaded Medicine row into editable form strings. */
function medicineToFormData(m: Medicine): MedicineFormData {
  return {
    name: m.name ?? "",
    brand: m.brand ?? "",
    generic_name: m.generic_name ?? "",
    description: m.description ?? "",
    category: m.category ?? "",
    sku: m.sku ?? "",
    barcode: m.barcode ?? "",
    price: m.price != null ? String(m.price) : "",
    cost_price: m.cost_price != null ? String(m.cost_price) : "",
    discount_price: m.discount_price != null ? String(m.discount_price) : "",
    stock_quantity: m.stock_quantity != null ? String(m.stock_quantity) : "0",
    min_stock_level: m.min_stock_level != null ? String(m.min_stock_level) : "10",
    in_stock: m.in_stock,
    dosage_form: m.dosage_form ?? "",
    dosage: m.dosage ?? "",
    strength: m.strength ?? "",
    pack_size: m.pack_size ?? "",
    manufacturer: m.manufacturer ?? "",
    batch_number: m.batch_number ?? "",
    expiry_date: m.expiry_date ?? "",
    active_ingredient: m.active_ingredient ?? "",
    is_prescription_required: m.is_prescription_required,
    usage_instructions: m.usage_instructions ?? "",
    side_effects: m.side_effects ?? "",
    storage_instructions: m.storage_instructions ?? "",
    featured: m.featured,
    is_active: m.is_active,
  };
}

// ─── Validation ────────────────────────────────────────────────────────────────

interface FormErrors {
  name?: string;
  price?: string;
  stock_quantity?: string;
  min_stock_level?: string;
}

function validate(formData: MedicineFormData): FormErrors {
  const errors: FormErrors = {};
  if (!formData.name.trim() || formData.name.trim().length < 2) {
    errors.name = "Name is required (at least 2 characters).";
  }
  const price = parseFloat(formData.price);
  if (!formData.price || isNaN(price) || price <= 0) {
    errors.price = "Price is required and must be greater than 0.";
  }
  const qty = parseInt(formData.stock_quantity, 10);
  if (formData.stock_quantity !== "" && (isNaN(qty) || qty < 0)) {
    errors.stock_quantity = "Stock quantity must be 0 or greater.";
  }
  const min = parseInt(formData.min_stock_level, 10);
  if (formData.min_stock_level !== "" && (isNaN(min) || min < 0)) {
    errors.min_stock_level = "Minimum stock level must be 0 or greater.";
  }
  return errors;
}

// ─── Section wrapper (collapsible Card) ────────────────────────────────────────

function FormSection({
  title,
  description,
  defaultOpen = false,
  children,
}: {
  title: string;
  description?: string;
  defaultOpen?: boolean;
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <Card>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="w-full text-left"
      >
        <CardHeader className="pb-0">
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-base">{title}</CardTitle>
              {description && (
                <CardDescription className="mt-0.5">
                  {description}
                </CardDescription>
              )}
            </div>
            {open ? (
              <ChevronUp size={18} className="text-muted-foreground" />
            ) : (
              <ChevronDown size={18} className="text-muted-foreground" />
            )}
          </div>
        </CardHeader>
      </button>
      {open && (
        <CardContent className="pt-4 space-y-4">{children}</CardContent>
      )}
    </Card>
  );
}

// ─── Field helpers ─────────────────────────────────────────────────────────────

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return <p className="text-xs text-red-500 mt-1">{message}</p>;
}

function TextField({
  label,
  name,
  value,
  onChange,
  error,
  type = "text",
  placeholder,
  step,
  min,
}: {
  label: string;
  name: string;
  value: string;
  onChange: (name: string, value: string) => void;
  error?: string;
  type?: string;
  placeholder?: string;
  step?: string;
  min?: string;
}) {
  return (
    <div className="space-y-1.5">
      <Label htmlFor={name}>{label}</Label>
      <Input
        id={name}
        type={type}
        value={value}
        placeholder={placeholder}
        step={step}
        min={min}
        onChange={(e) => onChange(name, e.target.value)}
        className={error ? "border-red-300 dark:border-red-800" : undefined}
      />
      <FieldError message={error} />
    </div>
  );
}

// ─── Main form ─────────────────────────────────────────────────────────────────

export function EditMedicineForm({
  medicine,
  onSaved,
  onCancel,
}: {
  medicine: Medicine;
  onSaved: (updated: Medicine) => void;
  onCancel: () => void;
}) {
  const [form, setForm] = useState<MedicineFormData>(() =>
    medicineToFormData(medicine)
  );
  const [errors, setErrors] = useState<FormErrors>({});

  // Image state: `imageUrl` is the current (possibly pre-existing) URL;
  // `selectedFile` is a newly chosen file awaiting upload on save.
  const [imageUrl, setImageUrl] = useState<string | null>(medicine.image_url);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isUploadingImage, setIsUploadingImage] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const handleChange = useCallback((name: string, value: string) => {
    setForm((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: undefined }));
  }, []);

  const handleCheckboxChange = useCallback((name: string, checked: boolean) => {
    setForm((prev) => ({ ...prev, [name]: checked }));
  }, []);

  const handleImageChange = useCallback((file: File | null) => {
    if (file) {
      setSelectedFile(file);
    } else {
      // The uploader's X was clicked on the existing image → mark removed.
      setSelectedFile(null);
      setImageUrl(null);
    }
  }, []);

  // ── Submit ──
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);

    const validationErrors = validate(form);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setIsSubmitting(true);

    try {
      const oldImageUrl = medicine.image_url;

      // 1. Resolve the final image URL (upload new file if one was picked).
      let finalImageUrl = imageUrl;
      if (selectedFile) {
        setIsUploadingImage(true);
        try {
          finalImageUrl = await uploadMedicineImage(selectedFile, medicine.id);
        } catch (imgErr) {
          console.error("Image upload failed:", imgErr);
          setSubmitError(
            "Image upload failed. Your other changes were not saved — please retry."
          );
          return;
        } finally {
          setIsUploadingImage(false);
        }
      }

      // 2. Build the update payload (strings → numbers/nulls).
      const payload: MedicineUpdate = {
        name: form.name.trim(),
        brand: form.brand.trim() || null,
        generic_name: form.generic_name.trim() || null,
        description: form.description.trim() || null,
        category: form.category.trim() || null,
        sku: form.sku.trim() || null,
        barcode: form.barcode.trim() || null,
        price: parseFloat(form.price),
        cost_price: form.cost_price ? parseFloat(form.cost_price) : null,
        discount_price: form.discount_price
          ? parseFloat(form.discount_price)
          : null,
        stock_quantity: parseInt(form.stock_quantity, 10) || 0,
        min_stock_level: parseInt(form.min_stock_level, 10) || 10,
        in_stock: form.in_stock,
        dosage_form: form.dosage_form || null,
        dosage: form.dosage.trim() || null,
        strength: form.strength.trim() || null,
        pack_size: form.pack_size.trim() || null,
        manufacturer: form.manufacturer.trim() || null,
        batch_number: form.batch_number.trim() || null,
        expiry_date: form.expiry_date || null,
        active_ingredient: form.active_ingredient.trim() || null,
        is_prescription_required: form.is_prescription_required,
        usage_instructions: form.usage_instructions.trim() || null,
        side_effects: form.side_effects.trim() || null,
        storage_instructions: form.storage_instructions.trim() || null,
        featured: form.featured,
        is_active: form.is_active,
        image_url: finalImageUrl,
      };

      // 3. Persist.
      const updated = await updateMedicine(medicine.id, payload);

      // 4. Best-effort cleanup of the previous image if replaced/removed.
      if (oldImageUrl && oldImageUrl !== finalImageUrl) {
        deleteMedicineImage(oldImageUrl).catch((e) =>
          console.error("Old image cleanup failed:", e)
        );
      }

      onSaved(updated);
    } catch (err) {
      setSubmitError(
        err instanceof Error ? err.message : "Failed to update medicine."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6 max-w-3xl">
      {/* ── Basic Information ── */}
      <FormSection
        title="Basic Information"
        description="Core product details visible on the public website."
        defaultOpen
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <TextField
            label="Product Name *"
            name="name"
            value={form.name}
            onChange={handleChange}
            error={errors.name}
            placeholder="e.g. Paracetamol 500mg"
          />
          <TextField
            label="Brand"
            name="brand"
            value={form.brand}
            onChange={handleChange}
            placeholder="e.g. GSK"
          />
          <TextField
            label="Generic Name"
            name="generic_name"
            value={form.generic_name}
            onChange={handleChange}
            placeholder="e.g. Acetaminophen"
          />
          <TextField
            label="Category"
            name="category"
            value={form.category}
            onChange={handleChange}
            placeholder="e.g. Analgesics"
          />
          <TextField
            label="SKU"
            name="sku"
            value={form.sku}
            onChange={handleChange}
            placeholder="e.g. MED-001"
          />
          <TextField
            label="Barcode"
            name="barcode"
            value={form.barcode}
            onChange={handleChange}
            placeholder="e.g. 1234567890123"
          />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="description">Description</Label>
          <Textarea
            id="description"
            value={form.description}
            placeholder="Brief product description for customers…"
            rows={3}
            onChange={(e) => handleChange("description", e.target.value)}
          />
        </div>
      </FormSection>

      {/* ── Pricing & Stock ── */}
      <FormSection
        title="Pricing & Stock"
        description="Set selling price, cost, and inventory levels."
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <TextField
            label="Selling Price (GH₵) *"
            name="price"
            type="number"
            value={form.price}
            onChange={handleChange}
            error={errors.price}
            placeholder="0.00"
            step="0.01"
            min="0"
          />
          <TextField
            label="Cost Price (GH₵)"
            name="cost_price"
            type="number"
            value={form.cost_price}
            onChange={handleChange}
            placeholder="0.00"
            step="0.01"
            min="0"
          />
          <TextField
            label="Discount Price (GH₵)"
            name="discount_price"
            type="number"
            value={form.discount_price}
            onChange={handleChange}
            placeholder="0.00"
            step="0.01"
            min="0"
          />
          <TextField
            label="Stock Quantity"
            name="stock_quantity"
            type="number"
            value={form.stock_quantity}
            onChange={handleChange}
            error={errors.stock_quantity}
            placeholder="0"
            min="0"
          />
          <TextField
            label="Min Stock Level"
            name="min_stock_level"
            type="number"
            value={form.min_stock_level}
            onChange={handleChange}
            error={errors.min_stock_level}
            placeholder="10"
            min="0"
          />
          <div className="flex items-center gap-2 pt-7">
            <Checkbox
              id="in_stock"
              checked={form.in_stock}
              onCheckedChange={(c) =>
                handleCheckboxChange("in_stock", c === true)
              }
            />
            <Label htmlFor="in_stock" className="cursor-pointer">
              In Stock
            </Label>
          </div>
        </div>
      </FormSection>

      {/* ── Dosage & Manufacturer ── */}
      <FormSection
        title="Dosage & Manufacturer"
        description="Pharmaceutical details and manufacturing info."
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <Label htmlFor="dosage_form">Dosage Form</Label>
            <Select
              value={form.dosage_form}
              onValueChange={(v) => handleChange("dosage_form", v)}
            >
              <SelectTrigger id="dosage_form" className="w-full">
                <SelectValue placeholder="Select form…" />
              </SelectTrigger>
              <SelectContent>
                {DOSAGE_FORMS.map((form) => (
                  <SelectItem key={form} value={form}>
                    {form}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <TextField
            label="Dosage"
            name="dosage"
            value={form.dosage}
            onChange={handleChange}
            placeholder="e.g. 500mg"
          />
          <TextField
            label="Strength"
            name="strength"
            value={form.strength}
            onChange={handleChange}
            placeholder="e.g. 500 mg"
          />
          <TextField
            label="Pack Size"
            name="pack_size"
            value={form.pack_size}
            onChange={handleChange}
            placeholder="e.g. 30 tablets"
          />
          <TextField
            label="Manufacturer"
            name="manufacturer"
            value={form.manufacturer}
            onChange={handleChange}
            placeholder="e.g. Ghana Pharmaceutical Ltd."
          />
          <TextField
            label="Batch Number"
            name="batch_number"
            value={form.batch_number}
            onChange={handleChange}
            placeholder="e.g. BN-2025-001"
          />
          <TextField
            label="Expiry Date"
            name="expiry_date"
            type="date"
            value={form.expiry_date}
            onChange={handleChange}
          />
        </div>
      </FormSection>

      {/* ── Medical Details ── */}
      <FormSection
        title="Medical Details"
        description="Clinical information and safety instructions."
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <TextField
            label="Active Ingredient"
            name="active_ingredient"
            value={form.active_ingredient}
            onChange={handleChange}
            placeholder="e.g. Paracetamol"
          />
          <div className="flex items-center gap-2 pt-7">
            <Checkbox
              id="is_prescription_required"
              checked={form.is_prescription_required}
              onCheckedChange={(c) =>
                handleCheckboxChange("is_prescription_required", c === true)
              }
            />
            <Label htmlFor="is_prescription_required" className="cursor-pointer">
              Prescription Required (Rx)
            </Label>
          </div>
        </div>
        <Separator className="my-2" />
        <div className="space-y-1.5">
          <Label htmlFor="usage_instructions">Usage Instructions</Label>
          <Textarea
            id="usage_instructions"
            value={form.usage_instructions}
            placeholder="How to take this medicine…"
            rows={2}
            onChange={(e) => handleChange("usage_instructions", e.target.value)}
          />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="side_effects">Side Effects</Label>
          <Textarea
            id="side_effects"
            value={form.side_effects}
            placeholder="Known side effects…"
            rows={2}
            onChange={(e) => handleChange("side_effects", e.target.value)}
          />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="storage_instructions">Storage Instructions</Label>
          <Textarea
            id="storage_instructions"
            value={form.storage_instructions}
            placeholder="How to store this medicine…"
            rows={2}
            onChange={(e) =>
              handleChange("storage_instructions", e.target.value)
            }
          />
        </div>
      </FormSection>

      {/* ── Product Image ── */}
      <FormSection
        title="Product Image"
        description="Replace or remove the product photo shown on the public website."
        defaultOpen
      >
        <ImageUploader
          value={imageUrl}
          onChange={handleImageChange}
          isUploading={isUploadingImage}
        />
        {selectedFile && (
          <p className="text-xs text-muted-foreground">
            New image selected: {selectedFile.name} (
            {(selectedFile.size / 1024).toFixed(0)} KB)
          </p>
        )}
      </FormSection>

      {/* ── Image Gallery ── */}
      <FormSection
        title="Image Gallery"
        description="Additional product photos. Changes save immediately."
        defaultOpen
      >
        <ImageGalleryUploader productId={medicine.id} />
      </FormSection>

      {/* ── Visibility & Flags ── */}
      <FormSection
        title="Visibility & Flags"
        description="Control whether this medicine is visible and promoted."
        defaultOpen
      >
        <div className="flex flex-col sm:flex-row gap-6">
          <div className="flex items-center gap-2">
            <Checkbox
              id="is_active"
              checked={form.is_active}
              onCheckedChange={(c) =>
                handleCheckboxChange("is_active", c === true)
              }
            />
            <Label htmlFor="is_active" className="cursor-pointer">
              Active (visible on website)
            </Label>
          </div>
          <div className="flex items-center gap-2">
            <Checkbox
              id="featured"
              checked={form.featured}
              onCheckedChange={(c) =>
                handleCheckboxChange("featured", c === true)
              }
            />
            <Label htmlFor="featured" className="cursor-pointer">
              Featured (promoted on homepage)
            </Label>
          </div>
        </div>
      </FormSection>

      {/* ── Global error ── */}
      {submitError && (
        <div className="flex items-start gap-3 rounded-xl border border-red-200 dark:border-red-900/40 bg-red-50 dark:bg-red-950/30 p-4">
          <AlertTriangle size={18} className="text-red-500 shrink-0 mt-0.5" />
          <p className="text-sm text-red-600 dark:text-red-400">{submitError}</p>
        </div>
      )}

      {/* ── Actions ── */}
      <div className="flex items-center gap-3 pt-2">
        <Button type="submit" disabled={isSubmitting} className="min-w-[140px]">
          {isSubmitting ? (
            <Loader2 size={16} className="mr-2 animate-spin" />
          ) : (
            <Save size={16} className="mr-2" />
          )}
          {isSubmitting
            ? isUploadingImage
              ? "Uploading image…"
              : "Saving…"
            : "Save Changes"}
        </Button>
        <Button
          type="button"
          variant="outline"
          onClick={onCancel}
          disabled={isSubmitting}
        >
          Cancel
        </Button>
      </div>
    </form>
  );
}
