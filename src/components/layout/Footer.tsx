import React from "react";

/**
 * Admin dashboard footer.
 *
 * Displays copyright info and build metadata.
 * Kept minimal to avoid visual clutter.
 */
export function Footer() {
  return (
    <footer className="border-t border-border px-6 lg:px-8 py-4 flex items-center justify-between text-[11px] text-muted-foreground">
      <p>
        &copy; {new Date().getFullYear()}{" "}
        <span className="font-semibold text-foreground">Pulse Pharma</span>. All
        rights reserved.
      </p>
      <p className="hidden sm:block">Admin Portal v1.0</p>
    </footer>
  );
}
