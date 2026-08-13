"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import {
  Lock,
  Eye,
  EyeOff,
  AlertTriangle,
  ArrowRight,
  ArrowLeft,
  ShieldCheck,
  CheckCircle2,
} from "lucide-react";
import { LogoPulse } from "@/components/LogoPulse";
import { fadeUp, slideInRight, FloatingGrid } from "@/components/auth/FloatingGrid";
import { supabase } from "@/lib/supabase/client";

const MIN_PASSWORD_LENGTH = 8;

/** Map Supabase updateUser errors to friendly copy. */
function friendlyError(message: string): string {
  const m = message.toLowerCase();
  if (m.includes("auth session missing") || m.includes("session_not_found")) {
    return "Your reset link is invalid or has expired. Please request a new one.";
  }
  if (m.includes("same password") || m.includes("should be different")) {
    return "New password must be different from your current password.";
  }
  if (m.includes("password") && m.includes("least")) {
    return `Password must be at least ${MIN_PASSWORD_LENGTH} characters.`;
  }
  if (m.includes("rate limit")) {
    return "Too many attempts. Please wait a moment before trying again.";
  }
  return "Couldn't update your password. Please try again.";
}

/**
 * Reset Password Page — the destination of the recovery email link.
 *
 * Left panel:  Branding on the red gradient
 * Right panel: New password + confirm form → supabase.auth.updateUser.
 *
 * The recovery session is exchanged automatically on load (the browser
 * client detects the tokens in the URL). If the session is missing or
 * expired, a friendly error with a "request new link" path is shown.
 */
export default function ResetPasswordPage() {
  const router = useRouter();

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [isRedirecting, setIsRedirecting] = useState(false);

  // Auto-redirect to login shortly after a successful reset.
  useEffect(() => {
    if (!isSuccess) return;
    const timer = setTimeout(() => {
      setIsRedirecting(true);
      router.replace("/login");
    }, 3000);
    return () => clearTimeout(timer);
  }, [isSuccess, router]);

  const passwordsMatch = password === confirmPassword;
  const meetsLength = password.length >= MIN_PASSWORD_LENGTH;
  const canSubmit = passwordsMatch && meetsLength && !isSubmitting;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!meetsLength) {
      setError(`Password must be at least ${MIN_PASSWORD_LENGTH} characters.`);
      return;
    }
    if (!passwordsMatch) {
      setError("Passwords do not match.");
      return;
    }

    setIsSubmitting(true);

    try {
      // Uses the recovery session established by the email link.
      const { error } = await supabase.auth.updateUser({ password });

      if (error) {
        setError(friendlyError(error.message));
      } else {
        setIsSuccess(true);
      }
    } catch (err) {
      console.error("[ResetPassword] Unexpected error:", err);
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
                <Lock className="text-white" size={18} />
              </div>
              <div>
                <p className="text-white text-sm font-semibold">
                  Choose a Strong Password
                </p>
                <p className="text-white/60 text-xs mt-0.5">
                  At least {MIN_PASSWORD_LENGTH} characters, unique to this
                  account
                </p>
              </div>
            </div>
            <div className="flex items-start gap-4 text-left bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/10">
              <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-white/15 flex items-center justify-center">
                <ShieldCheck className="text-white" size={18} />
              </div>
              <div>
                <p className="text-white text-sm font-semibold">
                  Signed Sealed Secure
                </p>
                <p className="text-white/60 text-xs mt-0.5">
                  Your new password is applied immediately after saving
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

          {isSuccess ? (
            /* ── Success state ── */
            <div className="space-y-6 text-center">
              <div className="mx-auto w-16 h-16 rounded-2xl bg-emerald-500/10 flex items-center justify-center">
                <CheckCircle2 size={30} className="text-emerald-500" />
              </div>

              <div className="space-y-2">
                <h2 className="text-2xl font-extrabold text-foreground tracking-tight">
                  Password updated
                </h2>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  Your password has been changed successfully. Redirecting you
                  to the sign-in page{isRedirecting ? "..." : " shortly."}
                </p>
              </div>

              <Link
                href="/login"
                className="inline-flex items-center justify-center gap-2 w-full h-11 rounded-lg bg-red-600 text-white text-sm font-semibold hover:bg-red-700 shadow-md shadow-red-900/20 transition-colors"
              >
                <span>Sign In Now</span>
                <ArrowRight size={16} />
              </Link>
            </div>
          ) : (
            /* ── Reset form ── */
            <>
              {/* Header */}
              <div className="space-y-2">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                  <Lock size={22} className="text-primary" />
                </div>
                <h2 className="text-3xl font-extrabold text-foreground tracking-tight">
                  Set a new password
                </h2>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  Choose a new password for your admin account. You&apos;ll use
                  it the next time you sign in.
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
                  <div className="flex-1">
                    <span className="block">{error}</span>
                    {error.toLowerCase().includes("expire") && (
                      <Link
                        href="/forgot-password"
                        className="inline-flex items-center gap-1.5 mt-2 text-xs font-semibold text-primary hover:underline"
                      >
                        <ArrowLeft size={12} />
                        Request a new reset link
                      </Link>
                    )}
                  </div>
                </motion.div>
              )}

              {/* Form */}
              <form onSubmit={handleSubmit} className="space-y-5">
                {/* New password */}
                <div className="space-y-2">
                  <label
                    htmlFor="new-password"
                    className="block text-sm font-medium text-foreground"
                  >
                    New Password
                  </label>
                  <div className="relative">
                    <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground">
                      <Lock size={16} />
                    </span>
                    <input
                      id="new-password"
                      type={showPassword ? "text" : "password"}
                      required
                      autoComplete="new-password"
                      placeholder={`At least ${MIN_PASSWORD_LENGTH} characters`}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="flex h-11 w-full rounded-lg border border-input bg-background/50 pl-10 pr-10 text-sm shadow-sm transition-colors placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
                      aria-label={showPassword ? "Hide password" : "Show password"}
                    >
                      {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                    </button>
                  </div>
                </div>

                {/* Confirm password */}
                <div className="space-y-2">
                  <label
                    htmlFor="confirm-password"
                    className="block text-sm font-medium text-foreground"
                  >
                    Confirm Password
                  </label>
                  <div className="relative">
                    <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground">
                      <Lock size={16} />
                    </span>
                    <input
                      id="confirm-password"
                      type={showConfirm ? "text" : "password"}
                      required
                      autoComplete="new-password"
                      placeholder="Re-enter your new password"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      className="flex h-11 w-full rounded-lg border border-input bg-background/50 pl-10 pr-10 text-sm shadow-sm transition-colors placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirm(!showConfirm)}
                      className="absolute right-3.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
                      aria-label={showConfirm ? "Hide password" : "Show password"}
                    >
                      {showConfirm ? <EyeOff size={16} /> : <Eye size={16} />}
                    </button>
                  </div>
                  {/* Live match indicator */}
                  {confirmPassword.length > 0 && (
                    <p
                      className={`text-xs font-medium ${
                        passwordsMatch ? "text-emerald-500" : "text-destructive"
                      }`}
                    >
                      {passwordsMatch
                        ? "Passwords match"
                        : "Passwords do not match yet"}
                    </p>
                  )}
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={!canSubmit}
                  className="inline-flex items-center justify-center gap-2 w-full h-11 rounded-lg bg-red-600 text-white text-sm font-semibold hover:bg-red-700 shadow-md shadow-red-900/20 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 cursor-pointer"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      <span>Updating password...</span>
                    </>
                  ) : (
                    <>
                      <span>Update Password</span>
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
