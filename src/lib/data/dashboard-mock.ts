/**
 * Dashboard placeholder data.
 *
 * This module provides mock data for the dashboard homepage.
 * When real Supabase data fetching is implemented in later phases,
 * this file will be replaced with actual API calls.
 */

import {
  Package,
  Users,
  ClipboardList,
  FileText,
  DollarSign,
  TrendingUp,
  AlertTriangle,
  Plus,
  ShoppingCart,
  Truck,
  Eye,
  UserPlus,
  BarChart3,
} from "lucide-react";
import type {
  StatCardData,
  OrderSummary,
  LowStockItem,
  RecentCustomer,
  QuickAction,
  SalesDataPoint,
  InventoryCategory,
  ExpiryAlertItem,
  TopMedicine,
} from "@/types/dashboard";

/** ─── Stat Cards ─── */
export const MOCK_STATS: StatCardData[] = [
  {
    label: "Total Medicines",
    value: 1284,
    change: "+24 this week",
    changeType: "positive",
    icon: Package,
    iconColor: "text-red-600 dark:text-red-400",
    iconBg: "bg-red-50 dark:bg-red-950/40",
  },
  {
    label: "Total Customers",
    value: 3456,
    change: "+89 this month",
    changeType: "positive",
    icon: Users,
    iconColor: "text-blue-600 dark:text-blue-400",
    iconBg: "bg-blue-50 dark:bg-blue-950/40",
  },
  {
    label: "Total Orders",
    value: 1247,
    change: "+156 this week",
    changeType: "positive",
    icon: ClipboardList,
    iconColor: "text-violet-600 dark:text-violet-400",
    iconBg: "bg-violet-50 dark:bg-violet-950/40",
  },
  {
    label: "Pending Prescriptions",
    value: 38,
    change: "12 urgent",
    changeType: "negative",
    icon: FileText,
    iconColor: "text-amber-600 dark:text-amber-400",
    iconBg: "bg-amber-50 dark:bg-amber-950/40",
  },
  {
    label: "Revenue (This Month)",
    value: "GH₵ 84,320",
    change: "+18.2% vs last month",
    changeType: "positive",
    icon: DollarSign,
    iconColor: "text-emerald-600 dark:text-emerald-400",
    iconBg: "bg-emerald-50 dark:bg-emerald-950/40",
  },
  {
    label: "Avg. Order Value",
    value: "GH₵ 67.60",
    change: "+3.4% vs last month",
    changeType: "positive",
    icon: TrendingUp,
    iconColor: "text-cyan-600 dark:text-cyan-400",
    iconBg: "bg-cyan-50 dark:bg-cyan-950/40",
  },
];

/** ─── Recent Orders ─── */
export const MOCK_RECENT_ORDERS: OrderSummary[] = [
  {
    id: "ord_a1b2c3d4",
    customerName: "Kwame Asante",
    customerPhone: "+233 24 555 0101",
    items: 3,
    total: 142.5,
    status: "pending",
    prescription: true,
    date: "2026-07-17T10:30:00",
  },
  {
    id: "ord_e5f6g7h8",
    customerName: "Ama Mensah",
    customerPhone: "+233 20 555 0202",
    items: 1,
    total: 45.0,
    status: "processing",
    prescription: false,
    date: "2026-07-17T09:15:00",
  },
  {
    id: "ord_i9j0k1l2",
    customerName: "Kofi Boateng",
    customerPhone: "+233 50 555 0303",
    items: 5,
    total: 287.8,
    status: "delivered",
    prescription: true,
    date: "2026-07-16T16:45:00",
  },
  {
    id: "ord_m3n4o5p6",
    customerName: "Abena Osei",
    customerPhone: "+233 27 555 0404",
    items: 2,
    total: 89.9,
    status: "pending",
    prescription: false,
    date: "2026-07-16T14:20:00",
  },
  {
    id: "ord_q7r8s9t0",
    customerName: "Yaw Darko",
    customerPhone: "+233 24 555 0505",
    items: 1,
    total: 156.0,
    status: "cancelled",
    prescription: true,
    date: "2026-07-16T11:00:00",
  },
];

/** ─── Low Stock Medicines ─── */
export const MOCK_LOW_STOCK: LowStockItem[] = [
  {
    id: "med_001",
    name: "Amoxicillin 500mg",
    brand: "PharmaCorp",
    currentStock: 8,
    threshold: 50,
    category: "Antibiotics",
  },
  {
    id: "med_002",
    name: "Paracetamol 1000mg",
    brand: "GSK",
    currentStock: 12,
    threshold: 100,
    category: "Pain Relief",
  },
  {
    id: "med_003",
    name: "Metformin 850mg",
    brand: "MedLabs",
    currentStock: 5,
    threshold: 30,
    category: "Chronic Care",
  },
  {
    id: "med_004",
    name: "Omeprazole 20mg",
    brand: "AstraZeneca",
    currentStock: 15,
    threshold: 60,
    category: "Wellness",
  },
  {
    id: "med_005",
    name: "Cetirizine 10mg",
    brand: "UBN",
    currentStock: 3,
    threshold: 40,
    category: "Allergy",
  },
];

/** ─── Recent Customers ─── */
export const MOCK_RECENT_CUSTOMERS: RecentCustomer[] = [
  {
    id: "usr_001",
    name: "Efua Thompson",
    email: "efua.t@email.com",
    phone: "+233 20 111 2201",
    date: "2026-07-17",
    orders: 0,
  },
  {
    id: "usr_002",
    name: "Kwesi Adjei",
    email: "kwesi.a@email.com",
    phone: "+233 50 222 3302",
    date: "2026-07-17",
    orders: 2,
  },
  {
    id: "usr_003",
    name: "Nana Akua",
    email: "nana.akua@email.com",
    phone: "+233 24 333 4403",
    date: "2026-07-16",
    orders: 1,
  },
  {
    id: "usr_004",
    name: "Emmanuel Osei",
    email: "emma.osei@email.com",
    phone: "+233 27 444 5504",
    date: "2026-07-16",
    orders: 0,
  },
  {
    id: "usr_005",
    name: "Adwoa Konadu",
    email: "adwoa.k@email.com",
    phone: "+233 23 555 6605",
    date: "2026-07-15",
    orders: 3,
  },
];

/** ─── Quick Actions ─── */
export const MOCK_QUICK_ACTIONS: QuickAction[] = [
  {
    label: "Add Medicine",
    description: "New stock item",
    icon: Plus,
    href: "/medicines",
    color: "bg-red-600",
    lightBg: "bg-red-50",
  },
  {
    label: "View Orders",
    description: "All order activity",
    icon: ShoppingCart,
    href: "/orders",
    color: "bg-blue-600",
    lightBg: "bg-blue-50",
  },
  {
    label: "Prescriptions",
    description: "Pending verification",
    icon: FileText,
    href: "/prescriptions",
    color: "bg-amber-600",
    lightBg: "bg-amber-50",
  },
  {
    label: "Track Delivery",
    description: "In-transit orders",
    icon: Truck,
    href: "/orders",
    color: "bg-emerald-600",
    lightBg: "bg-emerald-50",
  },
  {
    label: "View Reports",
    description: "Analytics overview",
    icon: BarChart3,
    href: "/reports",
    color: "bg-violet-600",
    lightBg: "bg-violet-50",
  },
  {
    label: "New Customer",
    description: "Register a customer",
    icon: UserPlus,
    href: "/customers",
    color: "bg-cyan-600",
    lightBg: "bg-cyan-50",
  },
];

/** ─── Sales Analytics (monthly revenue + orders) ─── */
export const MOCK_SALES_DATA: SalesDataPoint[] = [
  { month: "Jan", revenue: 52000, orders: 780 },
  { month: "Feb", revenue: 61000, orders: 890 },
  { month: "Mar", revenue: 58000, orders: 845 },
  { month: "Apr", revenue: 67000, orders: 960 },
  { month: "May", revenue: 72000, orders: 1020 },
  { month: "Jun", revenue: 69000, orders: 980 },
  { month: "Jul", revenue: 84320, orders: 1247 },
  { month: "Aug", revenue: 78000, orders: 1150 },
  { month: "Sep", revenue: 81000, orders: 1190 },
  { month: "Oct", revenue: 88000, orders: 1280 },
  { month: "Nov", revenue: 92000, orders: 1340 },
  { month: "Dec", revenue: 97000, orders: 1410 },
];

/** ─── Inventory Status by category ─── */
export const MOCK_INVENTORY_STATUS: InventoryCategory[] = [
  { name: "Antibiotics", total: 320, inStock: 285, percentage: 89 },
  { name: "Pain Relief", total: 480, inStock: 412, percentage: 86 },
  { name: "Chronic Care", total: 210, inStock: 145, percentage: 69 },
  { name: "Vitamins & Supplements", total: 390, inStock: 305, percentage: 78 },
  { name: "Cold & Flu", total: 165, inStock: 68, percentage: 41 },
];

/** ─── Expiry Alerts ─── */
export const MOCK_EXPIRY_ALERTS: ExpiryAlertItem[] = [
  {
    id: "med_101",
    name: "Amoxicillin 250mg",
    batch: "AMX-2406",
    expiryDate: "2026-08-28",
    daysLeft: 24,
    status: "critical",
  },
  {
    id: "med_102",
    name: "Ibuprofen 400mg",
    batch: "IBU-2312",
    expiryDate: "2026-09-15",
    daysLeft: 42,
    status: "warning",
  },
  {
    id: "med_103",
    name: "Cough Syrup 100ml",
    batch: "CSY-2402",
    expiryDate: "2026-10-05",
    daysLeft: 62,
    status: "warning",
  },
  {
    id: "med_104",
    name: "Vitamin C 1000mg",
    batch: "VTC-2401",
    expiryDate: "2026-11-20",
    daysLeft: 108,
    status: "soon",
  },
];

/** ─── Top-Selling Medicines ─── */
export const MOCK_TOP_MEDICINES: TopMedicine[] = [
  {
    id: "med_201",
    name: "Paracetamol 500mg",
    category: "Pain Relief",
    sold: 1240,
    revenue: 18600,
    percentage: 100,
  },
  {
    id: "med_202",
    name: "Amoxicillin 500mg",
    category: "Antibiotics",
    sold: 980,
    revenue: 24500,
    percentage: 79,
  },
  {
    id: "med_203",
    name: "Omeprazole 20mg",
    category: "Wellness",
    sold: 845,
    revenue: 16900,
    percentage: 68,
  },
  {
    id: "med_204",
    name: "Metformin 850mg",
    category: "Chronic Care",
    sold: 720,
    revenue: 14400,
    percentage: 58,
  },
  {
    id: "med_205",
    name: "Cetirizine 10mg",
    category: "Allergy",
    sold: 610,
    revenue: 9150,
    percentage: 49,
  },
];
