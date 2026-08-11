"use client";

import React, { useState, useRef, useCallback } from "react";
import { ImagePlus, X, Loader2, Upload } from "lucide-react";
import { Button } from "@/components/ui/shadcn/button";
import { cn } from "@/lib/utils/cn";

const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5 MB
const ACCEPTED_TYPES = ["image/jpeg", "image/png", "image/webp", "image/gif"];

interface ImageUploaderProps {
  /** Current image URL (for previewing existing image). */
  value?: string | null;
  /** Called when the user selects or removes an image. */
  onChange: (file: File | null) => void;
  /** Whether an upload is in progress. */
  isUploading?: boolean;
  /** Error message from the upload step. */
  error?: string | null;
}

/**
 * Drag-and-drop image uploader with preview and validation.
 *
 * Validates file type (jpeg, png, webp, gif) and size (≤ 5 MB).
 * Shows a thumbnail preview once a file is selected.
 */
export function ImageUploader({
  value,
  onChange,
  isUploading = false,
  error,
}: ImageUploaderProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragOver, setDragOver] = useState(false);
  const [localError, setLocalError] = useState<string | null>(null);

  const displayError = localError ?? error;

  const validateFile = useCallback((file: File): string | null => {
    if (!ACCEPTED_TYPES.includes(file.type)) {
      return "Invalid file type. Use JPEG, PNG, WebP, or GIF.";
    }
    if (file.size > MAX_FILE_SIZE) {
      return "File too large. Maximum size is 5 MB.";
    }
    return null;
  }, []);

  const handleFile = useCallback(
    (file: File) => {
      setLocalError(null);
      const err = validateFile(file);
      if (err) {
        setLocalError(err);
        return;
      }
      onChange(file);
    },
    [validateFile, onChange]
  );

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setDragOver(false);
      const file = e.dataTransfer.files?.[0];
      if (file) handleFile(file);
    },
    [handleFile]
  );

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(true);
  }, []);

  const handleDragLeave = useCallback(() => {
    setDragOver(false);
  }, []);

  const handleInputChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (file) handleFile(file);
      // Reset so the same file can be re-selected
      e.target.value = "";
    },
    [handleFile]
  );

  const handleRemove = useCallback(() => {
    setLocalError(null);
    onChange(null);
  }, [onChange]);

  // If there's an existing URL and no new file selected, show it as preview
  if (value && !isUploading) {
    return (
      <div className="relative group w-full max-w-xs">
        <div className="aspect-square rounded-xl overflow-hidden border border-border">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={value}
            alt="Medicine image"
            className="w-full h-full object-cover"
          />
        </div>
        <Button
          type="button"
          variant="outline"
          size="icon"
          className="absolute top-2 right-2 h-8 w-8 bg-background/80 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity"
          onClick={handleRemove}
        >
          <X size={14} />
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-2">
      <div
        role="button"
        tabIndex={0}
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onClick={() => inputRef.current?.click()}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") inputRef.current?.click();
        }}
        className={cn(
          "flex flex-col items-center justify-center gap-3 w-full max-w-xs aspect-square rounded-xl border-2 border-dashed transition-colors cursor-pointer",
          dragOver
            ? "border-primary bg-primary/5"
            : "border-border hover:border-primary/50 hover:bg-muted/30",
          displayError && "border-red-300 dark:border-red-800"
        )}
      >
        {isUploading ? (
          <>
            <Loader2 size={28} className="animate-spin text-muted-foreground" />
            <span className="text-xs text-muted-foreground">Uploading…</span>
          </>
        ) : (
          <>
            <div className="w-12 h-12 rounded-full bg-muted/50 flex items-center justify-center">
              <Upload size={22} className="text-muted-foreground" />
            </div>
            <div className="text-center">
              <p className="text-sm font-medium text-foreground">
                Drop image here
              </p>
              <p className="text-xs text-muted-foreground mt-1">
                or click to browse
              </p>
            </div>
            <p className="text-[10px] text-muted-foreground">
              JPEG, PNG, WebP, GIF — max 5 MB
            </p>
          </>
        )}
      </div>

      <input
        ref={inputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp,image/gif"
        className="hidden"
        onChange={handleInputChange}
      />

      {displayError && (
        <p className="text-xs text-red-500">{displayError}</p>
      )}
    </div>
  );
}
