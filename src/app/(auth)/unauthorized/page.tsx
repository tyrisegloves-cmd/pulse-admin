"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ShieldX, ArrowLeft, LogIn, ShieldCheck, Pill, BarChart3 } from "lucide-react";
import { LogoPulse } from "@/components/LogoPulse";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.5, ease: "easeOut" as const },
  }),
};

const slideInRight = {
  hidden: { opacity: 0, x: 40 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.6, ease: "easeOut" as const },
  },
};

/** Floating dots matching the login left panel */
function FloatingGrid() {
  // Compute randomised dot configs once via a lazy state initializer
  // (runs only on first render, not during the render body) so values stay
  // stable across re-renders — Math.random() must not run during render.
  const [dots] = useState(() =>
    Array.from({ length: 20 }).map(() => {
      const size = Math.random() * 6 + 2;
      return {
        size,
        left: Math.random() * 100,
        top: Math.random() * 100,
        drift: Math.random() * -30 - 10,
        duration: Math.random() * 4 + 3,
        delay: Math.random() * 2,
      };
    })
  );

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {dots.map((d, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full bg-white/10"
          style={{
            width: d.size,
            height: d.size,
            left: `${d.left}%`,
            top: `${d.top}%`,
          }}
          animate={{
            y: [0, d.drift, 0],
            opacity: [0.3, 0.8, 0.3],
          }}
          transition={{
            duration: d.duration,
            repeat: Infinity,
            ease: "easeInOut" as const,
            delay: d.delay,
          }}
        />
      ))}
    </div>
  );
}

/**
 * Unauthorized Access Page — Split-screen layout
 *
 * Left panel:  Branding with amber/red warning tint
 * Right panel: Access denied message and action buttons
 */
export default function UnauthorizedPage() {
  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-2">
      {/* ─── Left Panel: Branding (warning tint) ─── */}
      <div className="hidden lg:flex flex-col items-center justify-center bg-gradient-to-br from-red-700 via-red-800 to-red-950 relative overflow-hidden p-12">
        <FloatingGrid />

        {/* Warning glow overlay */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-amber-500/10 rounded-full blur-[100px] pointer-events-none" />

        <div className="relative z-10 max-w-md text-center space-y-8">
          {/* Logo with warning icon */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0}
            className="flex flex-col items-center gap-4"
          >
            <div className="relative">
              <div className="absolute -inset-4 bg-amber-500/15 rounded-2xl blur-xl" />
              <LogoPulse size={72} />
            </div>
            <div>
              <h1 className="text-3xl font-extrabold text-white tracking-tight">
                Pulse Pharma
              </h1>
              <p className="text-red-200 text-sm font-medium mt-1">
                Admin Console
              </p>
            </div>
          </motion.div>

          {/* Warning icon badge */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={1}
          >
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-amber-500/20 border-2 border-amber-400/30">
              <ShieldX size={40} className="text-amber-400" />
            </div>
          </motion.div>

          {/* Message */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={2}
            className="space-y-3"
          >
            <h2 className="text-2xl font-bold text-white">Access Restricted</h2>
            <p className="text-white/60 text-sm leading-relaxed">
              This area is reserved for authorized administrators only.
            </p>
          </motion.div>

          {/* Features */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={3}
            className="space-y-3"
          >
            {[
              { icon: Pill, label: "Inventory Management" },
              { icon: BarChart3, label: "Real-time Analytics" },
              { icon: ShieldCheck, label: "Secure Access" },
            ].map((feature) => (
              <div
                key={feature.label}
                className="flex items-center gap-3 bg-white/10 backdrop-blur-sm rounded-lg p-3 border border-white/10"
              >
                <div className="flex-shrink-0 w-8 h-8 rounded-md bg-white/15 flex items-center justify-center">
                  <feature.icon className="text-white" size={14} />
                </div>
                <span className="text-white/70 text-sm font-medium">
                  {feature.label}
                </span>
              </div>
            ))}
          </motion.div>
        </div>

        <motion.p
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={4}
          className="absolute bottom-8 text-white/40 text-xs font-medium tracking-wide"
        >
          &copy; {new Date().getFullYear()} Pulse Pharma. All rights reserved.
        </motion.p>
      </div>

      {/* ─── Right Panel: Content ─── */}
      <div className="flex items-center justify-center bg-background p-6 lg:p-12 relative overflow-hidden">
        {/* Subtle glows */}
        <div className="absolute top-0 right-0 w-72 h-72 bg-amber-500/5 rounded-full blur-[80px] pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-red-600/5 rounded-full blur-[100px] pointer-events-none" />

        <motion.div
          variants={slideInRight}
          initial="hidden"
          animate="visible"
          className="w-full max-w-md space-y-8 z-10"
        >
          {/* Mobile header */}
          <div className="flex items-center gap-3 lg:hidden">
            <LogoPulse size={40} />
            <div>
              <h1 className="text-xl font-extrabold text-foreground tracking-tight">
                Pulse Pharma
              </h1>
              <p className="text-xs text-muted-foreground font-medium">
                Admin Console
              </p>
            </div>
          </div>

          {/* Warning icon (visible on all screens) */}
          <div className="flex justify-center">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-amber-500/10 border border-amber-500/20">
              <ShieldX size={32} className="text-amber-500" />
            </div>
          </div>

          {/* Text */}
          <div className="space-y-3 text-center">
            <h2 className="text-3xl font-extrabold text-foreground tracking-tight">
              Access Denied
            </h2>
            <p className="text-muted-foreground text-sm leading-relaxed">
              You do not have the required privileges to access the administration
              portal. Only users with{" "}
              <strong className="text-foreground">Admin</strong> or{" "}
              <strong className="text-foreground">Super Admin</strong> roles can
              sign in.
              <br />
              <br />
              If you believe this is an error, please contact your system
              administrator.
            </p>
          </div>

          {/* Action buttons */}
          <div className="space-y-3">
            <Link
              href="/login"
              className="inline-flex items-center justify-center gap-2 w-full h-11 rounded-lg bg-red-600 text-white text-sm font-semibold hover:bg-red-700 shadow-md shadow-red-900/20 transition-colors"
            >
              <LogIn size={16} />
              <span>Try Different Account</span>
            </Link>

            <Link
              href="/"
              className="inline-flex items-center justify-center gap-2 w-full h-11 rounded-lg border border-input bg-transparent text-muted-foreground text-sm font-medium hover:bg-accent hover:text-accent-foreground transition-colors"
            >
              <ArrowLeft size={16} />
              <span>Go to Homepage</span>
            </Link>
          </div>

          {/* Divider */}
          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-border" />
            </div>
            <div className="relative flex justify-center text-xs">
              <span className="bg-background px-3 text-muted-foreground">
                Secured with end-to-end encryption
              </span>
            </div>
          </div>

          {/* Footer */}
          <div className="text-center text-xs text-muted-foreground">
            <span className="font-medium">Pulse Pharma Admin Portal</span>
            <span className="mx-2 text-border">·</span>
            <span>Secure Access Only</span>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
