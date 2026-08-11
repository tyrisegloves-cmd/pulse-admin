"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import { Plus, X, Loader2, ImageIcon, AlertTriangle } from "lucide-react";
import { cn } from "@/lib/utils/cn";
import {
  fetchProductImages,
  addProductImage,
  deleteProductImage,
} from "@/services/medicines-service";
import type { ProductImage } from "@/types/medicine";

const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5 MB
const ACCEPTED_TYPES = ["image/jpeg", "image/png", "image/webp", "image/gif"];

interface StagedFile {
  file: File;
  objectUrl: string;
}

interface ImageGalleryUploaderProps {
  /**
   * Product ID — when provided the component operates in "live" mode:
   *   - Fetches existing images from the DB on mount.
   *   - Adds/removes images immediately via the service (no form submit needed).
   *
   * When absent, operates in "staging" mode:
   *   - Collects selected File[] locally with object-URL previews.
   *   - Calls `onChange(files)` so the parent can upload them later.
   */
  productId?: string;

  /** Staging-mode callback. Ignored when `productId` is set. */
  onChange?: (files: File[]) => void;

  /** When true, renders only the thumbnail grid (no add/remove controls). Requires `productId`. */
  readOnly?: boolean;
}

/**
 * Multi-image gallery uploader.
 *
 * Three operating modes driven by props:
 * - **Live** (`productId` provided, `readOnly` false): fetches, adds, removes via service.
 * - **Staging** (no `productId`, `onChange` provided): collects File[] for later upload.
 * - **Read-only** (`productId` + `readOnly`): displays the gallery grid only.
 */
export function ImageGalleryUploader({
  productId,
  onChange,
  readOnly = false,
}: ImageGalleryUploaderProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  // ── Live mode state ──
  const [liveImages, setLiveImages] = useState<ProductImage[]>([]);
  const [isLoading, setIsLoading] = useState(!!productId);
  const [isUploading, setIsUploading] = useState(false);
  const [liveError, setLiveError] = useState<string | null>(null);

  // ── Staging mode state ──
  const [staged, setStaged] = useState<StagedFile[]>([]);
  const objectUrlsRef = useRef<string[]>([]);

  const isLive = !!productId;
  const isStaging = !productId && !!onChange;

  // ── File validation ──
  const validateFile = useCallback((file: File): string | null => {
    if (!ACCEPTED_TYPES.includes(file.type)) {
      return "Invalid file type. Use JPEG, PNG, WebP, or GIF.";
    }
    if (file.size > MAX_FILE_SIZE) {
      return "File too large. Maximum size is 5 MB.";
    }
    return null;
  }, []);

  // ── Live: fetch on mount ──
  useEffect(() => {
    if (!productId) return;
    let cancelled = false;
    (async () => {
      setIsLoading(true);
      setLiveError(null);
      try {
        const images = await fetchProductImages(productId);
        if (!cancelled) setLiveImages(images);
      } catch (err) {
        if (!cancelled)
          setLiveError(
            err instanceof Error ? err.message : "Failed to load gallery."
          );
      } finally {
        if (!cancelled) setIsLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [productId]);

  // ── Live: add image ──
  const handleAddLive = useCallback(
    async (files: FileList | null) => {
      if (!files || !productId) return;
      setIsUploading(true);
      setLiveError(null);

      for (const file of Array.from(files)) {
        const err = validateFile(file);
        if (err) {
          setLiveError(err);
          continue;
        }
        try {
          const image = await addProductImage(productId, file);
          setLiveImages((prev) => [...prev, image]);
        } catch (imgErr) {
          setLiveError(
            imgErr instanceof Error ? imgErr.message : "Upload failed."
          );
        }
      }

      setIsUploading(false);
    },
    [productId, validateFile]
  );

  // ── Live: remove image ──
  const handleRemoveLive = useCallback(async (image: ProductImage) => {
    try {
      await deleteProductImage(image);
      setLiveImages((prev) => prev.filter((i) => i.id !== image.id));
    } catch (err) {
      setLiveError(
        err instanceof Error ? err.message : "Failed to remove image."
      );
    }
  }, []);

  // ── Staging: add files ──
  const handleAddStaged = useCallback(
    (files: FileList | null) => {
      if (!files) return;

      const newStaged: StagedFile[] = [];
      for (const file of Array.from(files)) {
        const err = validateFile(file);
        if (err) {
          setLiveError(err); // reuse error display
          continue;
        }
        const objectUrl = URL.createObjectURL(file);
        objectUrlsRef.current.push(objectUrl);
        newStaged.push({ file, objectUrl });
      }

      if (newStaged.length > 0) {
        setStaged((prev) => {
          const next = [...prev, ...newStaged];
          onChange?.(next.map((s) => s.file));
          return next;
        });
      }
    },
    [validateFile, onChange]
  );

  // ── Staging: remove file ──
  const handleRemoveStaged = useCallback(
    (index: number) => {
      setStaged((prev) => {
        const item = prev[index];
        if (item) {
          URL.revokeObjectURL(item.objectUrl);
          objectUrlsRef.current = objectUrlsRef.current.filter(
            (u) => u !== item.objectUrl
          );
        }
        const next = prev.filter((_, i) => i !== index);
        onChange?.(next.map((s) => s.file));
        return next;
      });
    },
    [onChange]
  );

  // ── Cleanup object URLs on unmount ──
  useEffect(() => {
    return () => {
      objectUrlsRef.current.forEach((url) => URL.revokeObjectURL(url));
    };
  }, []);

  // ── Shared file input handler ──
  const handleFileInput = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const files = e.target.files;
      if (isLive) handleAddLive(files);
      else handleAddStaged(files);
      e.target.value = ""; // reset so same file can be re-selected
    },
    [isLive, handleAddLive, handleAddStaged]
  );

  const handleOpenPicker = useCallback(() => {
    inputRef.current?.click();
  }, []);

  // ── All thumbnail sources merged for rendering ──
  const thumbnails: { src: string; id: string; onRemove: () => void }[] = [
    // Live images
    ...liveImages.map((img) => ({
      src: img.url,
      id: img.id,
      onRemove: () => handleRemoveLive(img),
    })),
    // Staged images
    ...staged.map((s, i) => ({
      src: s.objectUrl,
      id: `staged-${i}`,
      onRemove: () => handleRemoveStaged(i),
    })),
  ];

  return (
    <div className="space-y-3">
      {/* Thumbnail grid */}
      {isLoading ? (
        <div className="flex items-center justify-center py-8">
          <Loader2 size={24} className="animate-spin text-muted-foreground" />
        </div>
      ) : thumbnails.length > 0 ? (
        <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
          {thumbnails.map((thumb) => (
            <div key={thumb.id} className="relative group aspect-square rounded-xl overflow-hidden border border-border bg-muted/30">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={thumb.src}
                alt="Gallery image"
                className="w-full h-full object-cover"
              />
              {!readOnly && (
                <button
                  type="button"
                  onClick={thumb.onRemove}
                  className="absolute top-1 right-1 w-7 h-7 rounded-full bg-background/80 backdrop-blur-sm border border-border flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-destructive hover:text-destructive-foreground"
                >
                  <X size={14} />
                </button>
              )}
            </div>
          ))}

          {/* Upload indicator (overlays last slot) */}
          {isUploading && (
            <div className="aspect-square rounded-xl border border-dashed border-primary/40 bg-primary/5 flex flex-col items-center justify-center gap-2">
              <Loader2 size={22} className="animate-spin text-primary" />
              <span className="text-[10px] text-muted-foreground">Saving…</span>
            </div>
          )}
        </div>
      ) : !readOnly ? (
        <p className="text-sm text-muted-foreground">
          No gallery images yet. Click the button below to add some.
        </p>
      ) : (
        <p className="text-sm text-muted-foreground">No gallery images.</p>
      )}

      {/* Add-images button / dropzone */}
      {!readOnly && (
        <button
          type="button"
          onClick={handleOpenPicker}
          disabled={isUploading || isLoading}
          className={cn(
            "flex items-center justify-center gap-2 w-full py-3 rounded-xl border-2 border-dashed transition-colors cursor-pointer",
            isUploading
              ? "border-primary/30 bg-primary/5 cursor-wait"
              : "border-border hover:border-primary/50 hover:bg-muted/30"
          )}
        >
          <div className="w-9 h-9 rounded-full bg-muted/50 flex items-center justify-center">
            {isUploading ? (
              <Loader2 size={16} className="animate-spin text-muted-foreground" />
            ) : (
              <Plus size={16} className="text-muted-foreground" />
            )}
          </div>
          <div className="text-left">
            <p className="text-sm font-medium text-foreground">Add images</p>
            <p className="text-[10px] text-muted-foreground">
              JPEG, PNG, WebP, GIF — max 5 MB each
            </p>
          </div>
        </button>
      )}

      <input
        ref={inputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp,image/gif"
        multiple
        className="hidden"
        onChange={handleFileInput}
      />

      {/* Error banner */}
      {(liveError) && (
        <div className="flex items-start gap-2 rounded-xl border border-red-200 dark:border-red-900/40 bg-red-50 dark:bg-red-950/30 p-3">
          <AlertTriangle size={14} className="text-red-500 shrink-0 mt-0.5" />
          <p className="text-xs text-red-600 dark:text-red-400 flex-1">
            {liveError}
          </p>
          <button
            type="button"
            onClick={() => setLiveError(null)}
            className="text-xs text-red-500 hover:underline shrink-0"
          >
            Dismiss
          </button>
        </div>
      )}
    </div>
  );
}
