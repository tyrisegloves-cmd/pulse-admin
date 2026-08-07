"use client";

import { useState, useEffect, useCallback } from "react";
import { THEME_STORAGE_KEY, type Theme } from "@/types/theme";

/**
 * Applies the `dark`/`light` class to <html> for Tailwind dark mode support.
 * Declared before any hook that uses it so it's never referenced before
 * its declaration (avoids the temporal dead zone).
 */
function applyTheme(t: Theme) {
  const root = document.documentElement;
  if (t === "dark") {
    root.classList.add("dark");
    root.classList.remove("light");
  } else {
    root.classList.remove("dark");
    root.classList.add("light");
  }
}

interface UseThemeOptions {
  /**
   * When true, the hook locks the theme to "dark" permanently.
   * The toggle and setTheme become no-ops — the sun/moon button in
   * the TopNav still renders but clicking it has no visual effect.
   * Used by the admin shell to force a white-on-dark UI.
   */
  forceDark?: boolean;
}

/**
 * Hook for managing dark/light theme.
 * Persists preference to localStorage and applies the `dark` class
 * to the <html> element for Tailwind dark mode support.
 *
 * When `forceDark: true` is passed, the theme is permanently locked to
 * dark and cannot be toggled by the user.
 */
export function useTheme(options: UseThemeOptions = {}) {
  const { forceDark = false } = options;
  const [theme, setThemeState] = useState<Theme>("dark");
  const [isReady, setIsReady] = useState(false);

  // Initialise from localStorage or system preference on mount.
  useEffect(() => {
    if (forceDark) {
      // Lock to dark — ignore any stored preference.
      applyTheme("dark");
      // eslint-disable-next-line react-hooks/set-state-in-effect -- hydration: signals client is ready after applying forced theme
      setIsReady(true);
      return;
    }

    const stored = localStorage.getItem(THEME_STORAGE_KEY) as Theme | null;

    if (stored === "light" || stored === "dark") {
      // Hydrate theme from persisted user preference (client-only state).
      setThemeState(stored);
      applyTheme(stored);
    } else {
      // Default to dark (matches existing design)
      applyTheme("dark");
    }
    setIsReady(true);
  }, [forceDark]);

  // Re-assert dark whenever forceDark is true (covers the case where an
  // auth page briefly set "light" before navigating into the admin shell).
  useEffect(() => {
    if (forceDark) {
      applyTheme("dark");
    }
  }, [forceDark]);

  const setTheme = useCallback(
    (t: Theme) => {
      if (forceDark) return; // no-op in forced-dark mode
      setThemeState(t);
      localStorage.setItem(THEME_STORAGE_KEY, t);
      applyTheme(t);
    },
    [forceDark]
  );

  const toggleTheme = useCallback(() => {
    if (forceDark) return; // no-op in forced-dark mode
    setTheme(theme === "dark" ? "light" : "dark");
  }, [forceDark, theme, setTheme]);

  return { theme, setTheme, toggleTheme, isReady };
}
