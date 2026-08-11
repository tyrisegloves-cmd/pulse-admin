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

/**
 * Role stored on the profiles row. Must match the DB check constraint
 * `profiles_role_check`.
 *
 * On the live database, the constraint currently only allows 'admin' and
 * 'customer'. 'pharmacist' and 'super_admin' are kept in the type so the
 * admin portal's role logic (which references them) stays forward-compatible
 * if those values are added to the constraint later.
 */
export type DbRole = "customer" | "admin" | "super_admin" | "pharmacist";

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string;
          full_name: string | null;
          phone: string | null;
          avatar_url: string | null;
          email: string | null;
          role: DbRole;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id: string;
          full_name?: string | null;
          phone?: string | null;
          avatar_url?: string | null;
          email?: string | null;
          role?: DbRole;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          full_name?: string | null;
          phone?: string | null;
          avatar_url?: string | null;
          email?: string | null;
          role?: DbRole;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
      products: {
        Row: {
          id: string;
          name: string;
          description: string | null;
          price: number;
          category: string | null;
          is_prescription_required: boolean;
          in_stock: boolean;
          stock_quantity: number;
          image_url: string | null;
          brand: string | null;
          dosage: string | null;
          generic_name: string | null;
          sku: string | null;
          barcode: string | null;
          manufacturer: string | null;
          batch_number: string | null;
          dosage_form: string | null;
          strength: string | null;
          pack_size: string | null;
          cost_price: number | null;
          discount_price: number | null;
          min_stock_level: number;
          expiry_date: string | null;
          active_ingredient: string | null;
          usage_instructions: string | null;
          side_effects: string | null;
          storage_instructions: string | null;
          featured: boolean;
          is_active: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          name: string;
          description?: string | null;
          price: number;
          category?: string | null;
          is_prescription_required?: boolean;
          in_stock?: boolean;
          stock_quantity?: number;
          image_url?: string | null;
          brand?: string | null;
          dosage?: string | null;
          generic_name?: string | null;
          sku?: string | null;
          barcode?: string | null;
          manufacturer?: string | null;
          batch_number?: string | null;
          dosage_form?: string | null;
          strength?: string | null;
          pack_size?: string | null;
          cost_price?: number | null;
          discount_price?: number | null;
          min_stock_level?: number;
          expiry_date?: string | null;
          active_ingredient?: string | null;
          usage_instructions?: string | null;
          side_effects?: string | null;
          storage_instructions?: string | null;
          featured?: boolean;
          is_active?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          name?: string | null;
          description?: string | null;
          price?: number | null;
          category?: string | null;
          is_prescription_required?: boolean | null;
          in_stock?: boolean | null;
          stock_quantity?: number | null;
          image_url?: string | null;
          brand?: string | null;
          dosage?: string | null;
          generic_name?: string | null;
          sku?: string | null;
          barcode?: string | null;
          manufacturer?: string | null;
          batch_number?: string | null;
          dosage_form?: string | null;
          strength?: string | null;
          pack_size?: string | null;
          cost_price?: number | null;
          discount_price?: number | null;
          min_stock_level?: number | null;
          expiry_date?: string | null;
          active_ingredient?: string | null;
          usage_instructions?: string | null;
          side_effects?: string | null;
          storage_instructions?: string | null;
          featured?: boolean | null;
          is_active?: boolean | null;
          created_at?: string | null;
          updated_at?: string | null;
        };
        Relationships: [];
      };
      stock_movements: {
        Row: {
          id: string;
          product_id: string;
          type: "increase" | "decrease" | "adjustment";
          quantity: number;
          reason: string | null;
          created_by: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          product_id: string;
          type: "increase" | "decrease" | "adjustment";
          quantity: number;
          reason?: string | null;
          created_by: string;
          created_at?: string;
        };
        Update: {
          id?: string;
          product_id?: string | null;
          type?: string | null;
          quantity?: number | null;
          reason?: string | null;
          created_by?: string | null;
          created_at?: string | null;
        };
        Relationships: [
          {
            foreignKeyName: "stock_movements_product_id_fkey";
            columns: ["product_id"];
            isOneToOne: false;
            referencedRelation: "products";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "stock_movements_created_by_fkey";
            columns: ["created_by"];
            isOneToOne: false;
            referencedRelation: "users";
            referencedColumns: ["id"];
          }
        ];
      };
      product_images: {
        Row: {
          id: string;
          product_id: string;
          url: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          product_id: string;
          url: string;
          created_at?: string;
        };
        Update: {
          id?: string;
          product_id?: string;
          url?: string;
          created_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "product_images_product_id_fkey";
            columns: ["product_id"];
            isOneToOne: false;
            referencedRelation: "products";
            referencedColumns: ["id"];
          }
        ];
      };
      orders: {
        Row: Record<string, never>;
        Insert: Record<string, never>;
        Update: Record<string, never>;
        Relationships: [];
      };
      order_items: {
        Row: Record<string, never>;
        Insert: Record<string, never>;
        Update: Record<string, never>;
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
