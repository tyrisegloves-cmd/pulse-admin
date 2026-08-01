/**
 * Navigation configuration types for the admin sidebar.
 * Centralised here so sidebar, mobile nav, and breadcrumbs
 * all consume the same data source.
 */

export interface NavItem {
  /** Display label */
  label: string;
  /** Route path (must match the app router path) */
  href: string;
  /** Lucide icon name — resolved at render time in the Sidebar ICON_MAP */
  icon: string;
  /** Whether this item requires specific permissions */
  permission?: string;
  /** Sub-items for collapsible groups (future use) */
  children?: NavItem[];
  /**
   * Visual divider placement.
   * - "before": render a section break above this item
   * - "after": render a section break below this item
   */
  divider?: "before" | "after";
}

export interface NavGroup {
  /** Optional group heading */
  heading?: string;
  items: NavItem[];
}

/**
 * Sidebar navigation items.
 * Order matters — this defines the sidebar display order.
 *
 * Sections:
 *  - Overview:      Dashboard
 *  - Catalogue:     Medicines, Categories, Inventory
 *  - Operations:    Orders, Customers, Prescriptions
 *  - Insights:      Reports
 *  - Account:       Administrators, Settings, Profile
 */
export const ADMIN_NAV_ITEMS: NavItem[] = [
  // ── Overview ──
  { label: "Dashboard", href: "/dashboard", icon: "LayoutDashboard" },

  // ── Catalogue ──
  {
    label: "Medicines",
    href: "/medicines",
    icon: "Package",
    permission: "manage_medicines",
    divider: "before",
  },
  {
    label: "Categories",
    href: "/categories",
    icon: "Tags",
    permission: "manage_medicines",
  },
  {
    label: "Inventory",
    href: "/inventory",
    icon: "Warehouse",
    permission: "manage_medicines",
  },

  // ── Operations ──
  {
    label: "Orders",
    href: "/orders",
    icon: "ClipboardList",
    permission: "manage_orders",
    divider: "before",
  },
  {
    label: "Customers",
    href: "/customers",
    icon: "Users",
    permission: "manage_customers",
  },
  {
    label: "Prescriptions",
    href: "/prescriptions",
    icon: "FileText",
    permission: "manage_prescriptions",
  },

  // ── Insights ──
  {
    label: "Reports",
    href: "/reports",
    icon: "FileBarChart",
    permission: "view_analytics",
    divider: "before",
  },

  // ── Account & Admin ──
  {
    label: "Administrators",
    href: "/administrators",
    icon: "ShieldCheck",
    permission: "manage_admins",
    divider: "before",
  },
  { label: "Settings", href: "/settings", icon: "Settings" },
  { label: "Profile", href: "/profile", icon: "User" },
];
