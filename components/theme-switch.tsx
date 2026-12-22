"use client";

import { Monitor, Moon, Sun } from "lucide-react";
import { useTheme } from "@/components/theme-provider";

export function ThemeSwitch() {
  const { theme, setTheme } = useTheme();
  const next = theme === "dark" ? "light" : theme === "light" ? "system" : "dark";
  const Icon = theme === "dark" ? Moon : theme === "light" ? Sun : Monitor;
  return (
    <button className="icon-button" onClick={() => setTheme(next)} aria-label={`Theme: ${theme}. Switch to ${next} theme`} title={`Theme: ${theme}`}>
      <Icon size={17} strokeWidth={1.8} />
    </button>
  );
}
