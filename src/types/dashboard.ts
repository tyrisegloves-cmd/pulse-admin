import type { LucideIcon } from "lucide-react";

/**
 * Dashboard-specific type definitions.
 * These will be replaced with real Supabase types
 * when the actual data fetching is implemented.
 */

/** Stat card data shape */
export interface StatCardData {
  label: string;
  value: string | number;
  change?: string;
  changeType?: "positive" | "negative" | "neutral";
  icon: LucideIcon;
  iconColor: string;
  iconBg: string;
}

/** Order summary for the recent orders table */
export interface OrderSummary {
  id: string;
  customerName: string;
  customerPhone: string;
  items: number;
  total: number;
  status: "pending" | "processing" | "delivered" | "cancelled";
  prescription: boolean;
  date: string;
}

/** Low stock medicine alert */
export interface LowStockItem {
  id: string;
  name: string;
  brand: string;
  currentStock: number;
  threshold: number;
  category: string;
}

/** Recent customer registration */
export interface RecentCustomer {
  id: string;
  name: string;
  email: string;
  phone: string;
  date: string;
  orders: number;
}

/** Quick action button */
export interface QuickAction {
  label: string;
  description: string;
  icon: LucideIcon;
  href: string;
  color: string;
  lightBg?: string;
}
