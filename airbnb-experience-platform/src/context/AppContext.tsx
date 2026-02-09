"use client";
import { createContext, useContext, useState, useEffect, useCallback, ReactNode } from "react";

type AppContextType = {
  theme: "light" | "dark";
  toggleTheme: () => void;
  favorites: string[];
  toggleFavorite: (id: string) => void;
};

// Default context value for initial render
const defaultValue: AppContextType = {
  theme: "light",
  toggleTheme: () => {},
  favorites: [],
  toggleFavorite: () => {},
};

const AppContext = createContext<AppContextType>(defaultValue);

export function AppProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [favorites, setFavorites] = useState<string[]>([]);

  // Initialize theme from localStorage on mount
  useEffect(() => {
    const savedTheme = localStorage.getItem("theme") as "light" | "dark" | null;
    const initialTheme = savedTheme || "light";
    setTheme(initialTheme);
    
    // Apply to document
    const html = document.documentElement;
    if (initialTheme === "dark") {
      html.classList.add("dark");
    } else {
      html.classList.remove("dark");
    }
  }, []);

  // Update document when theme changes
  useEffect(() => {
    const html = document.documentElement;
    console.log("Theme changed to:", theme);
    if (theme === "dark") {
      html.classList.add("dark");
      console.log("Added dark class, html has dark?", html.classList.contains("dark"));
    } else {
      html.classList.remove("dark");
      console.log("Removed dark class, html has dark?", html.classList.contains("dark"));
    }
    localStorage.setItem("theme", theme);
  }, [theme]);

  const toggleTheme = useCallback(() => {
    console.log("toggleTheme called");
    setTheme((prev) => {
      const newTheme = prev === "light" ? "dark" : "light";
      console.log("Setting theme from", prev, "to", newTheme);
      return newTheme;
    });
  }, []);

  const toggleFavorite = useCallback((id: string) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((f) => f !== id) : [...prev, id]
    );
  }, []);

  const value: AppContextType = { theme, toggleTheme, favorites, toggleFavorite };

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
}

export function useAppContext() {
  return useContext(AppContext);
}
