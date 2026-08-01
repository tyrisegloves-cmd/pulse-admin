"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { LogOut, User as UserIcon, Settings, Shield } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useAuth } from "@/hooks/useAuth";

/**
 * User profile avatar/dropdown trigger shown in the TopNav.
 *
 * Opens a dropdown menu with links to profile, settings, security, and sign out.
 * Closes when clicking outside.
 */
export function UserMenu() {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const { user, profile, signOut } = useAuth();

  // Close on outside click
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSignOut = async () => {
    setIsOpen(false);
    await signOut();
  };

  const initials = profile?.full_name
    ? profile.full_name.charAt(0).toUpperCase()
    : "A";

  return (
    <div className="relative" ref={menuRef}>
      {/* Trigger */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 p-1.5 rounded-xl hover:bg-accent transition-colors cursor-pointer"
        aria-label="Open user menu"
      >
        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-red-700 flex items-center justify-center text-white text-xs font-bold shadow-md shadow-primary/20">
          {initials}
        </div>
      </button>

      {/* Dropdown */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.96 }}
            transition={{ duration: 0.15 }}
            className="absolute right-0 top-full mt-2 w-64 bg-popover border border-border rounded-xl shadow-2xl shadow-black/10 overflow-hidden z-50"
          >
            {/* User info header */}
            <div className="p-4 border-b border-border">
              <p className="text-sm font-bold text-foreground truncate">
                {profile?.full_name || "Admin User"}
              </p>
              <p className="text-xs text-muted-foreground truncate mt-0.5">
                {user?.email || "admin@pulsepharma.com"}
              </p>
              {profile?.role && (
                <span className="inline-block mt-2 text-[9px] px-2 py-0.5 rounded-full font-bold uppercase border bg-primary/10 border-primary/20 text-primary">
                  {profile.role.replace("_", " ")}
                </span>
              )}
            </div>

            {/* Menu items */}
            <div className="p-2">
              <Link
                href="/profile"
                onClick={() => setIsOpen(false)}
                className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-muted-foreground hover:bg-accent hover:text-accent-foreground transition-colors text-left"
              >
                <UserIcon size={16} />
                <span>My Profile</span>
              </Link>
              <Link
                href="/settings"
                onClick={() => setIsOpen(false)}
                className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-muted-foreground hover:bg-accent hover:text-accent-foreground transition-colors text-left"
              >
                <Settings size={16} />
                <span>Account Settings</span>
              </Link>
              <button
                onClick={() => setIsOpen(false)}
                className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-muted-foreground hover:bg-accent hover:text-accent-foreground transition-colors text-left"
              >
                <Shield size={16} />
                <span>Security</span>
              </button>
            </div>

            {/* Sign out */}
            <div className="border-t border-border p-2">
              <button
                onClick={handleSignOut}
                className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-destructive hover:bg-destructive/10 transition-colors text-left"
              >
                <LogOut size={16} />
                <span>Sign Out</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
