"use client";

import { useState, useEffect, useCallback } from "react";
import { THEME_STORAGE_KEY, type Theme } from "@/types/theme";

/**
 * Applies the `dark`/`light` class to <html> for Tailwind dark mode.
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

/**
 * Hook for managing dark/light theme.
 * Persists preference to localStorage and applies the `dark` class
 * to the <html> element for Tailwind dark mode support.
 */
export function useTheme() {
  const [theme, setThemeState] = useState<Theme>("dark");
  const [isReady, setIsReady] = useState(false);

  // Initialise from localStorage or system preference on mount.
  // setState here hydrates persisted user state before first paint — the
  // standard pattern for reconciling client-only state on load.
  useEffect(() => {
    const stored = localStorage.getItem(THEME_STORAGE_KEY) as Theme | null;

    if (stored === "light" || stored === "dark") {
      // Hydrate theme from persisted user preference (client-only state).
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setThemeState(stored);
      applyTheme(stored);
    } else {
      // Default to dark (matches existing design)
      applyTheme("dark");
    }
    setIsReady(true);
  }, []);

  const setTheme = useCallback((t: Theme) => {
    setThemeState(t);
    localStorage.setItem(THEME_STORAGE_KEY, t);
    applyTheme(t);
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme(theme === "dark" ? "light" : "dark");
  }, [theme, setTheme]);

  return { theme, setTheme, toggleTheme, isReady };
}
