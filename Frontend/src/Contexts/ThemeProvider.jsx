import { useCallback, useEffect, useMemo, useState } from "react";
import { ThemeContext } from "./themeContext";

// Keep in sync with the pre-paint script in index.html.
const STORAGE_KEY = "uc-theme";
const DEFAULT_THEME = "light";
const THEMES = ["light", "dark", "system"];
const media = () => window.matchMedia("(prefers-color-scheme: dark)");

function getInitialTheme() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (THEMES.includes(saved)) return saved;
  } catch {
    // Storage unavailable (private mode): fall back to the default.
  }
  return DEFAULT_THEME;
}

/** Applies light, dark or the system theme as [data-theme] on <html>. Defaults to light; "system" is opt-in. */
export default function ThemeProvider({ children }) {
  const [theme, setThemeState] = useState(getInitialTheme);
  const [systemTheme, setSystemTheme] = useState(() => (media().matches ? "dark" : "light"));

  useEffect(() => {
    const query = media();
    const onChange = (event) => setSystemTheme(event.matches ? "dark" : "light");
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, []);

  const resolvedTheme = theme === "system" ? systemTheme : theme;

  useEffect(() => {
    const root = document.documentElement;
    if (root.getAttribute("data-theme") === resolvedTheme) return; // already set by index.html

    root.classList.add("theme-transitioning");
    root.setAttribute("data-theme", resolvedTheme);
    const timeout = setTimeout(() => root.classList.remove("theme-transitioning"), 300);
    return () => clearTimeout(timeout);
  }, [resolvedTheme]);

  const setTheme = useCallback((next) => {
    setThemeState(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Storage unavailable: the choice lasts for this visit only.
    }
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme(resolvedTheme === "dark" ? "light" : "dark");
  }, [resolvedTheme, setTheme]);

  const value = useMemo(
    () => ({ theme, resolvedTheme, setTheme, toggleTheme }),
    [theme, resolvedTheme, setTheme, toggleTheme],
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}
