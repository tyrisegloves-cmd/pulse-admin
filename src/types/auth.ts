/**
 * Role-based access control types for the Pulse Pharma Admin Portal.
 *
 * Roles are ordered by privilege level (lowest → highest).
 * Each role inherits all permissions from the roles below it.
 * New roles can be added to this union without breaking existing code.
 */

export type UserRole = "customer" | "pharmacist" | "admin" | "super_admin";

/** Minimum role required for admin portal access */
export const ADMIN_ROLES: UserRole[] = ["admin", "super_admin"];

/**
 * Check whether a given role has admin-level access.
 * Returns true for "admin" and "super_admin" roles.
 */
export function isAdminRole(role: UserRole | null | undefined): boolean {
  if (!role) return false;
  return (ADMIN_ROLES as string[]).includes(role);
}

/**
 * Permission flags that can be expanded as the system grows.
 * Each feature maps to the minimum role required to access it.
 * This map makes it trivial to add new permissions later.
 */
export const ROLE_PERMISSIONS: Record<UserRole, string[]> = {
  customer: ["view_own_orders", "view_own_profile"],
  pharmacist: [
    "view_own_orders",
    "view_own_profile",
    "view_medicines",
    "view_orders",
    "view_prescriptions",
    "manage_prescriptions",
  ],
  admin: [
    "view_own_orders",
    "view_own_profile",
    "view_medicines",
    "view_orders",
    "view_prescriptions",
    "manage_prescriptions",
    "manage_medicines",
    "manage_orders",
    "manage_customers",
    "view_dashboard",
    "view_analytics",
  ],
  super_admin: [
    "view_own_orders",
    "view_own_profile",
    "view_medicines",
    "view_orders",
    "view_prescriptions",
    "manage_prescriptions",
    "manage_medicines",
    "manage_orders",
    "manage_customers",
    "view_dashboard",
    "view_analytics",
    "manage_settings",
    "manage_roles",
    "manage_admins",
  ],
};

/**
 * Check if a role has a specific permission.
 * Uses the permission map above for O(1) lookups.
 */
export function hasPermission(role: UserRole | null | undefined, permission: string): boolean {
  if (!role) return false;
  return ROLE_PERMISSIONS[role]?.includes(permission) ?? false;
}

/** User profile data stored in the Supabase "profiles" table */
export interface UserProfile {
  id: string;
  full_name: string | null;
  phone: string | null;
  avatar_url: string | null;
  role: UserRole;
  created_at: string;
  updated_at: string;
}

/** Auth context shape exposed to the entire app */
export interface AuthContextType {
  /** Whether the auth state has been resolved */
  isLoading: boolean;
  /** Whether a user session exists */
  isAuthenticated: boolean;
  /** Whether the user has admin-level access */
  isAdmin: boolean;
  /** The raw Supabase auth user */
  user: import("@supabase/supabase-js").User | null;
  /** The profile row from the "profiles" table */
  profile: UserProfile | null;
  /** Sign in with email + password, returns an error message or null */
  signIn: (email: string, password: string) => Promise<{ error: string | null }>;
  /** Sign out the current user */
  signOut: () => Promise<void>;
}
