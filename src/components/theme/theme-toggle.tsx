"use client";

import { Moon, Sun } from "lucide-react";

import { Button } from "@/components/ui/button";

import { THEME_STORAGE_KEY } from "./theme-constants";

/**
 * Light/dark switch. Both icons are rendered and CSS shows the right one,
 * so server HTML and client HTML always match (no hydration mismatch).
 */
export function ThemeToggle({ label }: { label: string }) {
  function toggle() {
    const root = document.documentElement;
    const next = root.classList.contains("dark") ? "light" : "dark";
    root.classList.toggle("dark", next === "dark");
    try {
      localStorage.setItem(THEME_STORAGE_KEY, next);
    } catch {
      // storage unavailable (private mode): the choice lasts for this page view only
    }
  }

  return (
    <Button variant="ghost" size="icon" className="size-10" onClick={toggle} aria-label={label} title={label}>
      <Sun className="size-5 dark:hidden" aria-hidden="true" />
      <Moon className="hidden size-5 dark:block" aria-hidden="true" />
    </Button>
  );
}
