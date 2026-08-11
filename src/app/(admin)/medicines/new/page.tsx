"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, Plus } from "lucide-react";
import { Button } from "@/components/ui/shadcn/button";
import { AddMedicineForm } from "./_components/AddMedicineForm";

/** Stagger animation variants. */
const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.1 } },
};
const item = {
  hidden: { opacity: 0, y: 16 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: "easeOut" as const },
  },
};

/**
 * Add Medicine Page
 *
 * Full-page form for creating a new product in the catalog.
 * Accessible from the "Add Medicine" button on the medicines dashboard.
 */
export default function AddMedicinePage() {
  return (
    <motion.div
      variants={container}
      initial="hidden"
      animate="show"
      className="space-y-6"
    >
      {/* Breadcrumb + Header */}
      <motion.div variants={item}>
        {/* Breadcrumb */}
        <nav className="flex items-center gap-1.5 text-sm text-muted-foreground mb-4">
          <Link
            href="/medicines"
            className="hover:text-foreground transition-colors"
          >
            Medicines
          </Link>
          <span>/</span>
          <span className="text-foreground font-medium">Add Medicine</span>
        </nav>

        {/* Title */}
        <div className="flex items-center gap-4">
          <Button variant="outline" size="icon" asChild>
            <Link href="/medicines">
              <ArrowLeft size={16} />
            </Link>
          </Button>
          <div>
            <h1 className="text-2xl font-bold text-foreground flex items-center gap-2">
              <Plus size={24} />
              Add Medicine
            </h1>
            <p className="text-sm text-muted-foreground mt-1">
              Create a new product. It will appear on the public website
              immediately.
            </p>
          </div>
        </div>
      </motion.div>

      {/* Form */}
      <motion.div variants={item}>
        <AddMedicineForm />
      </motion.div>
    </motion.div>
  );
}
