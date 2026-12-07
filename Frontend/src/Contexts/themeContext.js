import { createContext } from "react";

/** Holds { theme, resolvedTheme, setTheme, toggleTheme }. Provided by ThemeProvider, read with useTheme(). */
export const ThemeContext = createContext(null);
