"use client";

import React, { useState } from "react";
import { AlertTriangle, Loader2 } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/shadcn/button";

interface DeleteMedicineDialogProps {
  open: boolean;
  onClose: () => void;
  onConfirm: () => Promise<void>;
  count: number;
}

/**
 * Confirmation dialog for deleting one or more medicines.
 * Hard-deletes from the database; changes reflect on the public site immediately.
 */
export function DeleteMedicineDialog({
  open,
  onClose,
  onConfirm,
  count,
}: DeleteMedicineDialogProps) {
  const [isDeleting, setIsDeleting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleDelete = async () => {
    setIsDeleting(true);
    setError(null);
    try {
      await onConfirm();
      onClose();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to delete. Please try again."
      );
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={(v) => !v && onClose()}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-full bg-red-100 dark:bg-red-950/40 flex items-center justify-center flex-shrink-0">
              <AlertTriangle size={20} className="text-red-600" />
            </div>
            <DialogTitle className="text-red-600">
              Delete Medicine{count > 1 ? "s" : ""}
            </DialogTitle>
          </div>
          <DialogDescription className="text-sm text-muted-foreground">
            {count === 1
              ? "This medicine will be permanently removed from the database and will no longer appear on the public website. This action cannot be undone."
              : `${count} medicines will be permanently removed from the database and will no longer appear on the public website. This action cannot be undone.`}
          </DialogDescription>
        </DialogHeader>

        {error && (
          <div className="bg-red-50 dark:bg-red-950/30 text-red-600 dark:text-red-400 text-xs rounded-lg p-3">
            {error}
          </div>
        )}

        <DialogFooter className="gap-2 sm:gap-0">
          <Button variant="outline" onClick={onClose} disabled={isDeleting}>
            Cancel
          </Button>
          <Button
            variant="destructive"
            onClick={handleDelete}
            disabled={isDeleting}
          >
            {isDeleting && <Loader2 size={14} className="mr-2 animate-spin" />}
            Delete {count > 1 ? `${count} Items` : "Medicine"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
