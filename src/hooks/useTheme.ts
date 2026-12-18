import { useCallback, useEffect, useState } from "react";

export type Theme = "light" | "dark";

const STORAGE_KEY = "nb-theme";

const initialTheme = (): Theme => {
   if (typeof window === "undefined") return "light";
   const saved = window.localStorage.getItem(STORAGE_KEY);
   if (saved === "light" || saved === "dark") return saved;
   return window.matchMedia?.("(prefers-color-scheme: dark)").matches ? "dark" : "light";
};

/**
 * Light or dark mode: puts the `dark` class on <html>, remembers the choice,
 * and starts from the system setting.
 */
export function useTheme() {
   const [theme, setTheme] = useState<Theme>(initialTheme);

   useEffect(() => {
      document.documentElement.classList.toggle("dark", theme === "dark");
      window.localStorage.setItem(STORAGE_KEY, theme);
   }, [theme]);

   const toggleTheme = useCallback(() => setTheme((t) => (t === "dark" ? "light" : "dark")), []);

   return { theme, setTheme, toggleTheme };
}
