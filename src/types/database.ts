/**
 * Supabase database type definitions.
 *
 * These types describe the schema of the shared Pulse Pharma database.
 * They are used to type Supabase queries throughout the admin portal.
 *
 * NOTE: This mirrors the database schema of the public website.
 * When the schema changes on the Supabase side, regenerate via
 * `supabase gen types typescript` and paste the result here.
 */

/** Role stored on the profiles row. Must match the DB check constraint. */
export type DbRole = "customer" | "pharmacist" | "admin" | "super_admin";

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string;
          full_name: string | null;
          phone: string | null;
          avatar_url: string | null;
          role: DbRole;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id: string;
          full_name?: string | null;
          phone?: string | null;
          avatar_url?: string | null;
          role?: DbRole;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          full_name?: string | null;
          phone?: string | null;
          avatar_url?: string | null;
          role?: DbRole;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: {
      user_role: DbRole;
    };
    CompositeTypes: Record<string, never>;
  };
}
