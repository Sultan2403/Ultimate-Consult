import { useContext } from "react";
import { ThemeContext } from "../Contexts/themeContext";

/** Returns { theme: "light" | "dark" | "system", resolvedTheme: "light" | "dark", setTheme, toggleTheme }. */
export default function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) throw new Error("useTheme must be used inside <ThemeProvider>");
  return context;
}
