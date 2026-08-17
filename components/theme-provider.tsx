"use client";

import { createContext, useContext, useEffect, useState } from "react";

type Theme = "dark" | "light";

const ThemeContext = createContext<{
  theme: Theme;
  toggleTheme: () => void;
}>({
  theme: "dark",
  toggleTheme: () => {},
});

export function useTheme() {
  return useContext(ThemeContext);
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<Theme>("dark");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const stored = localStorage.getItem("lion-theme") as Theme | null;
    const sysDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const initial = stored || (sysDark ? "dark" : "light");
    setTheme(initial);
    applyTheme(initial);
  }, []);

  const applyTheme = (t: Theme) => {
    document.documentElement.classList.remove("dark", "light");
    document.documentElement.classList.add(t);
    if (t === "dark") {
      document.documentElement.style.setProperty("--bg-base", "#0a0a0a");
      document.documentElement.style.setProperty("--bg-card", "#111111");
      document.documentElement.style.setProperty("--bg-surface", "#1a1a1a");
      document.documentElement.style.setProperty("--border-color", "rgba(255,255,255,0.08)");
      document.documentElement.style.setProperty("--text-primary", "#f5f5f5");
      document.documentElement.style.setProperty("--text-secondary", "#a3a3a3");
      document.documentElement.style.setProperty("--text-muted", "#737373");
    } else {
      document.documentElement.style.setProperty("--bg-base", "#f8f9fa");
      document.documentElement.style.setProperty("--bg-card", "#ffffff");
      document.documentElement.style.setProperty("--bg-surface", "#f0f1f3");
      document.documentElement.style.setProperty("--border-color", "rgba(0,0,0,0.08)");
      document.documentElement.style.setProperty("--text-primary", "#171717");
      document.documentElement.style.setProperty("--text-secondary", "#525252");
      document.documentElement.style.setProperty("--text-muted", "#a3a3a3");
    }
  };

  const toggleTheme = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    localStorage.setItem("lion-theme", next);
    applyTheme(next);
  };

  if (!mounted) {
    return <>{children}</>;
  }

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}
