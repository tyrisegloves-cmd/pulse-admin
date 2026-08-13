"use client";

import { useEffect } from "react";
import { AlertTriangle, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/shadcn";

/**
 * Error boundary for admin routes.
 * Keeps the failure inside the shell's content area so navigation stays
 * available; offers a retry that re-renders the failed segment.
 */
export default function AdminError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Surface for observability tooling (Sentry, etc.) when added later.
    console.error("[admin-route-error]", error);
  }, [error]);

  return (
    <div className="flex items-center justify-center min-h-[50vh]">
      <div className="max-w-md w-full text-center bg-card border border-border rounded-xl p-8 shadow-sm">
        <div className="w-14 h-14 rounded-2xl bg-destructive/10 flex items-center justify-center mx-auto mb-5">
          <AlertTriangle size={26} className="text-destructive" />
        </div>

        <h2 className="text-xl font-bold text-foreground">
          Something went wrong
        </h2>
        <p className="text-sm text-muted-foreground mt-2">
          An unexpected error occurred while loading this page. Try again — if
          the problem persists, contact your administrator.
        </p>

        {error.digest && (
          <p className="text-[10px] text-muted-foreground/70 mt-3 font-mono">
            Ref: {error.digest}
          </p>
        )}

        <Button onClick={reset} className="mt-6">
          <RotateCcw size={16} />
          Try Again
        </Button>
      </div>
    </div>
  );
}
