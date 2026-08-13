"use client";

import { motion } from "framer-motion";

/**
 * Route transition wrapper.
 *
 * `template.tsx` remounts on every navigation (unlike layout.tsx), so this
 * fade-up runs on each route change — giving pages a subtle entrance without
 * delaying interactivity.
 */
export default function Template({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}
