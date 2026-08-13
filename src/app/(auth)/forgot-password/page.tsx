"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Mail,
  AlertTriangle,
  ArrowRight,
  ArrowLeft,
  KeyRound,
  ShieldCheck,
  MailCheck,
} from "lucide-react";
import { LogoPulse } from "@/components/LogoPulse";
import { fadeUp, slideInRight, FloatingGrid } from "@/components/auth/FloatingGrid";
import { supabase } from "@/lib/supabase/client";

/** Map Supabase reset errors to friendly copy. */
function friendlyError(message: string): string {
  const m = message.toLowerCase();
  if (m.includes("rate limit") || m.includes("over_email_send_rate_limit")) {
    return "Too many requests. Please wait a few minutes before trying again.";
  }
  if (m.includes("invalid") && m.includes("email")) {
    return "Please enter a valid email address.";
  }
  if (m.includes("failed to fetch") || m.includes("network")) {
    return "Network error. Check your connection and try again.";
  }
  return "Couldn't send the reset link. Please try again.";
}

/**
 * Forgot Password Page — Split-screen layout matching the login page.
 *
 * Left panel:  Branding on the red gradient
 * Right panel: Email form → sends a Supabase password-reset email linking
 *              back to /reset-password.
 */
export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSent, setIsSent] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsSubmitting(true);

    try {
      // Send the recovery email. The link lands on /reset-password, where
      // the recovery session is exchanged and the new password is set.
      const { error } = await supabase.auth.resetPasswordForEmail(
        email.trim(),
        {
          redirectTo:
            typeof window !== "undefined"
              ? `${window.location.origin}/reset-password`
              : undefined,
        }
      );

      if (error) {
        setError(friendlyError(error.message));
      } else {
        setIsSent(true);
      }
    } catch (err) {
      console.error("[ForgotPassword] Unexpected error:", err);
      setError("An unexpected error occurred. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-2">
      {/* ─── Left Panel: Branding ─── */}
      <div className="hidden lg:flex flex-col items-center justify-center bg-gradient-to-br from-red-600 via-red-700 to-red-900 relative overflow-hidden p-12">
        <FloatingGrid />

        <div className="relative z-10 max-w-md text-center space-y-8">
          {/* Logo */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0}
            className="flex flex-col items-center gap-4"
          >
            <div className="relative">
              <div className="absolute -inset-4 bg-white/10 rounded-2xl blur-xl" />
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

          {/* Copy */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={1}
            className="space-y-4"
          >
            <div className="flex items-start gap-4 text-left bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/10">
              <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-white/15 flex items-center justify-center">
                <KeyRound className="text-white" size={18} />
              </div>
              <div>
                <p className="text-white text-sm font-semibold">
                  Secure Recovery
                </p>
                <p className="text-white/60 text-xs mt-0.5">
                  Reset links are single-use and expire automatically
                </p>
              </div>
            </div>
            <div className="flex items-start gap-4 text-left bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/10">
              <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-white/15 flex items-center justify-center">
                <ShieldCheck className="text-white" size={18} />
              </div>
              <div>
                <p className="text-white text-sm font-semibold">
                  Your Account Stays Protected
                </p>
                <p className="text-white/60 text-xs mt-0.5">
                  We never ask for your password over email
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom credit */}
        <motion.p
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={2}
          className="absolute bottom-8 text-white/40 text-xs font-medium tracking-wide"
        >
          &copy; {new Date().getFullYear()} Pulse Pharma. All rights reserved.
        </motion.p>
      </div>

      {/* ─── Right Panel: Form ─── */}
      <div className="flex items-center justify-center bg-background p-6 lg:p-12 relative overflow-hidden">
        {/* Subtle glow */}
        <div className="absolute top-0 right-0 w-72 h-72 bg-primary/5 rounded-full blur-[80px] pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-red-600/5 rounded-full blur-[100px] pointer-events-none" />

        <motion.div
          variants={slideInRight}
          initial="hidden"
          animate="visible"
          className="w-full max-w-md space-y-8 z-10"
        >
          {/* Mobile logo (shown only on small screens) */}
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

          {isSent ? (
            /* ── Success state ── */
            <div className="space-y-6 text-center">
              <div className="mx-auto w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center">
                <MailCheck size={30} className="text-primary" />
              </div>

              <div className="space-y-2">
                <h2 className="text-2xl font-extrabold text-foreground tracking-tight">
                  Check your email
                </h2>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  If an account exists for{" "}
                  <span className="font-semibold text-foreground">{email}</span>
                  , a password reset link is on its way. The link expires in 60
                  minutes.
                </p>
              </div>

              <div className="bg-muted/50 border border-border rounded-xl p-4 text-xs text-muted-foreground text-left leading-relaxed">
                Didn&apos;t receive the email? Check your spam folder, or{" "}
                <button
                  type="button"
                  onClick={() => {
                    setIsSent(false);
                    setError(null);
                  }}
                  className="font-semibold text-primary hover:underline"
                >
                  try a different address
                </button>
                .
              </div>

              <Link
                href="/login"
                className="inline-flex items-center justify-center gap-2 w-full h-11 rounded-lg bg-red-600 text-white text-sm font-semibold hover:bg-red-700 shadow-md shadow-red-900/20 transition-colors"
              >
                <ArrowLeft size={16} />
                <span>Back to Sign In</span>
              </Link>
            </div>
          ) : (
            /* ── Request form ── */
            <>
              {/* Header */}
              <div className="space-y-2">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                  <KeyRound size={22} className="text-primary" />
                </div>
                <h2 className="text-3xl font-extrabold text-foreground tracking-tight">
                  Forgot your password?
                </h2>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  Enter the email associated with your admin account and
                  we&apos;ll send you a secure link to set a new password.
                </p>
              </div>

              {/* Error display */}
              {error && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-destructive/10 border border-destructive/30 text-destructive rounded-xl p-4 text-sm flex items-start gap-3"
                >
                  <AlertTriangle className="flex-shrink-0 mt-0.5" size={18} />
                  <span>{error}</span>
                </motion.div>
              )}

              {/* Form */}
              <form onSubmit={handleSubmit} className="space-y-5">
                {/* Email field */}
                <div className="space-y-2">
                  <label
                    htmlFor="forgot-email"
                    className="block text-sm font-medium text-foreground"
                  >
                    Email Address
                  </label>
                  <div className="relative">
                    <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground">
                      <Mail size={16} />
                    </span>
                    <input
                      id="forgot-email"
                      type="email"
                      required
                      autoComplete="email"
                      placeholder="admin@pulsepharma.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="flex h-11 w-full rounded-lg border border-input bg-background/50 pl-10 pr-4 text-sm shadow-sm transition-colors placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    />
                  </div>
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex items-center justify-center gap-2 w-full h-11 rounded-lg bg-red-600 text-white text-sm font-semibold hover:bg-red-700 shadow-md shadow-red-900/20 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 cursor-pointer"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      <span>Sending reset link...</span>
                    </>
                  ) : (
                    <>
                      <span>Send Reset Link</span>
                      <ArrowRight size={16} />
                    </>
                  )}
                </button>
              </form>

              {/* Back to login */}
              <div className="text-center">
                <Link
                  href="/login"
                  className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
                >
                  <ArrowLeft size={14} />
                  <span>Back to sign in</span>
                </Link>
              </div>

              {/* Security footer */}
              <div className="flex items-center justify-center gap-2 text-xs text-muted-foreground pt-2">
                <ShieldCheck size={14} className="text-primary" />
                <span className="font-medium">
                  Encrypted Administration Session
                </span>
              </div>
            </>
          )}
        </motion.div>
      </div>
    </div>
  );
}
