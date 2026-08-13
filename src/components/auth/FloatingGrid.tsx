"use client";

import { useState } from "react";
import { motion } from "framer-motion";

/**
 * Shared building blocks for the split-screen auth pages
 * (login, unauthorized, forgot-password, reset-password).
 */

/** Staggered fade-up entrance (use with a custom index). */
export const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.5, ease: "easeOut" as const },
  }),
};

/** Slide-in entrance for the right-hand form panel. */
export const slideInRight = {
  hidden: { opacity: 0, x: 40 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.6, ease: "easeOut" as const },
  },
};

/** Floating decorative dots for the red gradient left panel. */
export function FloatingGrid() {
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
