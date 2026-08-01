"use client";

import React from "react";

interface MobileNavProps {
  isOpen: boolean;
  onClose: () => void;
}

/**
 * Mobile navigation wrapper.
 *
 * Provides the backdrop + slide-in container for mobile sidebar.
 * The actual sidebar content is rendered by the <Sidebar /> component,
 * which detects the `onMobileClose` prop to switch to mobile mode.
 *
 * This component is used by the admin layout to control
 * the mobile menu open/close state.
 */
export function MobileNav({ isOpen, onClose }: MobileNavProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-40 lg:hidden">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />
    </div>
  );
}
