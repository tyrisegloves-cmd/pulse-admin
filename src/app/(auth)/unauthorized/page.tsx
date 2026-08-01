"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ShieldX, ArrowLeft, LogIn } from "lucide-react";
import { LogoPulse } from "@/components/LogoPulse";

/**
 * Unauthorized Access Page
 *
 * Displayed when a user is authenticated but does not have
 * admin-level privileges to access the admin portal.
 * Offers a link back to the public website.
 */
export default function UnauthorizedPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-6 relative overflow-hidden">
      {/* Ambient glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-amber-600/10 rounded-full blur-[80px] pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="bg-card/80 backdrop-blur-xl border border-border rounded-2xl p-8 max-w-md w-full shadow-2xl z-10 text-center"
      >
        {/* Icon */}
        <div className="flex justify-center mb-6">
          <div className="w-16 h-16 rounded-full bg-amber-950/30 border border-amber-800/30 flex items-center justify-center">
            <ShieldX size={32} className="text-amber-500" />
          </div>
        </div>

        {/* Brand */}
        <div className="flex items-center gap-2 justify-center mb-4">
          <LogoPulse size={28} />
          <span className="text-lg font-bold text-foreground">Pulse Pharma</span>
        </div>

        {/* Message */}
        <h1 className="text-xl font-extrabold text-foreground mb-3">
          Access Denied
        </h1>
        <p className="text-muted-foreground text-sm mb-8 leading-relaxed">
          You do not have the required privileges to access the administration
          portal. Only users with <strong className="text-foreground">Admin</strong>{" "}
          or <strong className="text-foreground">Super Admin</strong> roles can
          sign in.
          <br />
          <br />
          If you believe this is an error, please contact your system
          administrator.
        </p>

        {/* Actions */}
        <div className="flex flex-col gap-3">
          <Link
            href="/login"
            className="w-full bg-gradient-to-r from-primary to-red-700 hover:from-red-500 hover:to-red-600 text-white font-bold py-3 rounded-xl shadow-lg transition-all flex items-center justify-center gap-2"
          >
            <LogIn size={16} />
            <span>Try Different Account</span>
          </Link>

          <Link
            href="/"
            className="w-full border border-border text-muted-foreground hover:text-foreground hover:border-primary/40 font-medium py-3 rounded-xl transition-all flex items-center justify-center gap-2"
          >
            <ArrowLeft size={16} />
            <span>Go to Homepage</span>
          </Link>
        </div>

        {/* Footer */}
        <div className="mt-6 pt-6 border-t border-border text-[10px] text-muted-foreground uppercase tracking-widest font-semibold">
          Pulse Pharma Admin Portal &middot; Secure Access Only
        </div>
      </motion.div>
    </div>
  );
}
