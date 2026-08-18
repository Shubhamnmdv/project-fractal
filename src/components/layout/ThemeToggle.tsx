"use client";

import { useSyncExternalStore } from "react";

const STORAGE_KEY = "ai-cpq-theme";
const listeners = new Set<() => void>();

function subscribe(callback: () => void) {
  listeners.add(callback);
  return () => listeners.delete(callback);
}

function getSnapshot() {
  return document.documentElement.classList.contains("dark");
}

function getServerSnapshot() {
  return false;
}

function setTheme(isDark: boolean) {
  document.documentElement.classList.toggle("dark", isDark);
  window.localStorage.setItem(STORAGE_KEY, isDark ? "dark" : "light");
  listeners.forEach((notify) => notify());
}

export function ThemeToggle() {
  const isDark = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  return (
    <button
      type="button"
      onClick={() => setTheme(!isDark)}
      className="inline-flex items-center gap-1.5 rounded-md border border-hairline px-3 py-1.5 text-sm font-medium text-secondary hover:bg-card-hover"
    >
      <span aria-hidden>{isDark ? "☾" : "☀"}</span>
      {isDark ? "Dark" : "Light"}
    </button>
  );
}
