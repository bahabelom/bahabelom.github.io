"use client";

import { Moon, Sun } from "./Icons";

/**
 * Stateless theme switch: the initial theme is set by the inline script in layout.tsx
 * (before paint, so no flash), and the icon is chosen in CSS via the `dark` class.
 */
export function ThemeToggle() {
  function toggle() {
    const root = document.documentElement;
    const next = root.classList.contains("dark") ? "light" : "dark";
    root.classList.toggle("dark", next === "dark");
    try {
      localStorage.setItem("theme", next);
    } catch {
      /* storage unavailable: theme still applies for this visit */
    }
  }

  return (
    <button
      type="button"
      onClick={toggle}
      className="inline-flex size-9 items-center justify-center rounded-full text-slate transition-colors hover:bg-subtle hover:text-ink"
      aria-label="Switch between light and dark theme"
      title="Switch theme"
    >
      <Sun className="hidden dark:block" />
      <Moon className="block dark:hidden" />
    </button>
  );
}
