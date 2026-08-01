"use client";

import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  type ReactNode,
} from "react";
import type { User } from "@supabase/supabase-js";
import { supabase } from "@/lib/supabase/client";
import {
  isAdminRole,
  type UserProfile,
  type AuthContextType,
} from "@/types/auth";

/**
 * Provides authentication state and methods to the entire app.
 *
 * - Listens to Supabase auth state changes
 * - Fetches the user's profile (with role) from the "profiles" table
 * - Exposes `isAuthenticated`, `isAdmin`, `signIn`, and `signOut`
 */
const AuthContext = createContext<AuthContextType>({
  isLoading: true,
  isAuthenticated: false,
  isAdmin: false,
  user: null,
  profile: null,
  signIn: async () => ({ error: null }),
  signOut: async () => {},
});

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  /** Fetch the user's profile from the profiles table */
  const fetchProfile = useCallback(
    async (uid: string): Promise<UserProfile | null> => {
      try {
        const { data, error } = await supabase
          .from("profiles")
          .select("*")
          .eq("id", uid)
          .single();

        if (error || !data) {
          console.error("[AuthProvider] Failed to load profile:", error?.message);
          setProfile(null);
          return null;
        }

        setProfile(data as UserProfile);
        return data as UserProfile;
      } catch (err) {
        console.error("[AuthProvider] Profile fetch error:", err);
        setProfile(null);
        return null;
      }
    },
    []
  );

  /** Initialize: check existing session and subscribe to auth changes */
  useEffect(() => {
    const initAuth = async () => {
      const {
        data: { session },
      } = await supabase.auth.getSession();

      if (session?.user) {
        setUser(session.user);
        await fetchProfile(session.user.id);
      }
      setIsLoading(false);
    };

    initAuth();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(async (_event, session) => {
      if (session?.user) {
        setUser(session.user);
        await fetchProfile(session.user.id);
      } else {
        setUser(null);
        setProfile(null);
      }
      setIsLoading(false);
    });

    return () => subscription.unsubscribe();
  }, [fetchProfile]);

  /**
   * Sign in with email and password.
   * After successful auth, verifies the user has an admin-level role.
   * Non-admin users are immediately signed out with an access denied error.
   */
  const signIn = useCallback(
    async (email: string, password: string): Promise<{ error: string | null }> => {
      const { data, error } = await supabase.auth.signInWithPassword({
        email: email.trim().toLowerCase(),
        password,
      });

      if (error) {
        return { error: error.message };
      }

      // Verify the user's role after sign-in
      if (data?.user) {
        const prof = await fetchProfile(data.user.id);

        if (!prof || !isAdminRole(prof.role)) {
          await supabase.auth.signOut();
          return {
            error: "Access Denied: You do not have administrator privileges.",
          };
        }
      }

      return { error: null };
    },
    [fetchProfile]
  );

  /** Sign out the current user and clear local state */
  const signOut = useCallback(async (): Promise<void> => {
    await supabase.auth.signOut();
    setUser(null);
    setProfile(null);
  }, []);

  return (
    <AuthContext.Provider
      value={{
        isLoading,
        isAuthenticated: !!user,
        isAdmin: isAdminRole(profile?.role),
        user,
        profile,
        signIn,
        signOut,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

/**
 * Hook to access auth state and methods from any client component.
 * Must be used within an <AuthProvider>.
 */
export function useAuth(): AuthContextType {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an <AuthProvider>.");
  }
  return context;
}
