import React, { useEffect, useState } from "react";
import { ThemeContext, type Theme } from "./ThemeContext";

type ThemeChidlren = {
  children: React.ReactNode;
};

export const ThemeContextProvider = ({ children }: ThemeChidlren) => {
  const [theme, setTheme] = useState<Theme>(() => {
    const storedTheme = localStorage.getItem("theme");
    return storedTheme === "dark" ? "dark" : "light";
  });

  useEffect(() => {
    localStorage.setItem("theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => {
      return prev === "light" ? "dark" : "light";
    });
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};
