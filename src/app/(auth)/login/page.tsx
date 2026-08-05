"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import {
  Mail,
  Lock,
  Eye,
  EyeOff,
  AlertTriangle,
  ArrowRight,
  ShieldCheck,
  Pill,
  BarChart3,
  Activity,
} from "lucide-react";
import { LogoPulse } from "@/components/LogoPulse";
import { useAuth } from "@/hooks/useAuth";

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

/** Floating decorative dots on the left panel */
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
 * Admin Login Page — Split-screen layout
 *
 * Left panel:  Branding + feature highlights on a red gradient
 * Right panel: Sign-in form on a clean background
 * Collapses to form-only on mobile.
 */
export default function LoginPage() {
  const router = useRouter();
  const { isAuthenticated, isAdmin, isLoading, signIn } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Redirect to dashboard if already logged in as admin
  useEffect(() => {
    if (!isLoading && isAuthenticated && isAdmin) {
      router.replace("/dashboard");
    }
  }, [isLoading, isAuthenticated, isAdmin, router]);

  // Restore saved email from localStorage on mount (if "remember me" was used)
  useEffect(() => {
    try {
      const saved = localStorage.getItem("pp_remember_email");
      if (saved) {
        // Hydrate the remembered email (client-only persisted state) on mount.
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setEmail(saved);
        setRememberMe(true);
      }
    } catch {
      // localStorage may be unavailable (SSR, private browsing)
    }
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsSubmitting(true);

    // Persist or clear remembered email
    try {
      if (rememberMe) {
        localStorage.setItem("pp_remember_email", email);
      } else {
        localStorage.removeItem("pp_remember_email");
      }
    } catch {
      // localStorage may be unavailable
    }

    try {
      const { error } = await signIn(email, password);

      if (error) {
        setError(error);
        setIsSubmitting(false);
      } else {
        router.push("/dashboard");
      }
    } catch (err) {
      console.error("[Login] Unexpected error:", err);
      setError("An unexpected error occurred. Please try again.");
      setIsSubmitting(false);
    }
  };

  // Full-page loading state
  if (isLoading) {
    return (
      <div className="min-h-screen grid grid-cols-1 lg:grid-cols-2">
        {/* Left panel placeholder */}
        <div className="hidden lg:flex items-center justify-center bg-gradient-to-br from-red-600 via-red-700 to-red-900 relative overflow-hidden">
          <FloatingGrid />
          <div className="flex flex-col items-center gap-3 z-10">
            <LogoPulse size={64} />
            <span className="text-white font-bold text-xl tracking-tight">
              Pulse Pharma
            </span>
          </div>
        </div>

        {/* Right panel — loading spinner */}
        <div className="flex items-center justify-center bg-background p-6">
          <div className="text-center">
            <div className="w-10 h-10 border-4 border-primary/20 border-t-primary rounded-full animate-spin mx-auto mb-4" />
            <p className="text-sm text-muted-foreground">Verifying credentials...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-2">
      {/* ─── Left Panel: Branding ─── */}
      <div className="hidden lg:flex flex-col items-center justify-center bg-gradient-to-br from-red-600 via-red-700 to-red-900 relative overflow-hidden p-12">
        <FloatingGrid />

        {/* Content */}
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

          {/* Tagline */}
          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={1}
            className="text-white/80 text-lg leading-relaxed"
          >
            Managing your pharmacy at the{" "}
            <span className="text-white font-semibold">speed of care</span>.
          </motion.p>

          {/* Feature highlights */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={2}
            className="space-y-4"
          >
            {[
              {
                icon: Pill,
                label: "Inventory Management",
                desc: "Track medicines, stock levels & expiry dates",
              },
              {
                icon: BarChart3,
                label: "Real-time Analytics",
                desc: "Revenue reports, order trends & insights",
              },
              {
                icon: ShieldCheck,
                label: "Secure Access",
                desc: "Role-based auth with encrypted sessions",
              },
            ].map((feature) => (
              <div
                key={feature.label}
                className="flex items-start gap-4 text-left bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/10"
              >
                <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-white/15 flex items-center justify-center">
                  <feature.icon className="text-white" size={18} />
                </div>
                <div>
                  <p className="text-white text-sm font-semibold">
                    {feature.label}
                  </p>
                  <p className="text-white/60 text-xs mt-0.5">
                    {feature.desc}
                  </p>
                </div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Bottom credit */}
        <motion.p
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={3}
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

          {/* Header */}
          <div className="space-y-2">
            <h2 className="text-3xl font-extrabold text-foreground tracking-tight">
              Welcome back
            </h2>
            <p className="text-muted-foreground text-sm">
              Sign in to your admin account to continue.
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
              <label className="block text-sm font-medium text-foreground">
                Email Address
              </label>
              <div className="relative">
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground">
                  <Mail size={16} />
                </span>
                <input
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

            {/* Password field */}
            <div className="space-y-2">
              <label className="block text-sm font-medium text-foreground">
                Password
              </label>
              <div className="relative">
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground">
                  <Lock size={16} />
                </span>
                <input
                  type={showPassword ? "text" : "password"}
                  required
                  autoComplete="current-password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="flex h-11 w-full rounded-lg border border-input bg-background/50 pl-10 pr-10 text-sm shadow-sm transition-colors placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
                  tabIndex={-1}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            {/* Remember me */}
            <label className="flex items-center gap-3 cursor-pointer select-none group">
              <div className="relative">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="peer sr-only"
                />
                <div className="h-4.5 w-4.5 rounded border border-input bg-background transition-colors peer-checked:bg-red-600 peer-checked:border-red-600 peer-focus-visible:ring-2 peer-focus-visible:ring-ring" />
                <svg
                  className="absolute left-[3px] top-[3px] w-3 h-3 text-white opacity-0 peer-checked:opacity-100 transition-opacity pointer-events-none"
                  viewBox="0 0 12 12"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <polyline points="2 6 5 9 10 3" />
                </svg>
              </div>
              <span className="text-sm text-muted-foreground group-hover:text-foreground transition-colors">
                Remember me
              </span>
            </label>

            {/* Submit button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="inline-flex items-center justify-center gap-2 w-full h-11 rounded-lg bg-red-600 text-white text-sm font-semibold hover:bg-red-700 shadow-md shadow-red-900/20 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 cursor-pointer"
            >
              {isSubmitting ? (
                <>
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  <span>Authenticating...</span>
                </>
              ) : (
                <>
                  <span>Access Console</span>
                  <ArrowRight size={16} />
                </>
              )}
            </button>
          </form>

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

          {/* Security footer */}
          <div className="flex items-center justify-center gap-2 text-xs text-muted-foreground">
            <ShieldCheck size={14} className="text-primary" />
            <span className="font-medium">Encrypted Administration Session</span>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
