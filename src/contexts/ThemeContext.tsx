import { createContext, useContext } from "react";

export type Theme = "light" | "dark";

type ThemeContextType = {
  theme: Theme
  toggleTheme: () => void;
};

export const ThemeContext = createContext<ThemeContextType | null>(null);


export const useThemeContext = () => {
  const context = useContext(ThemeContext);

  if (!context) throw new Error("no context exist");

  return context;
};