import { useSyncExternalStore } from "react";

const KEY = "pp-theme";
const listeners = new Set<() => void>();

function initial(): boolean {
  const saved = localStorage.getItem(KEY);
  if (saved) return saved === "dark";
  return window.matchMedia("(prefers-color-scheme: dark)").matches;
}

let dark = initial();
document.documentElement.classList.toggle("dark", dark);

export function toggleTheme() {
  dark = !dark;
  localStorage.setItem(KEY, dark ? "dark" : "light");
  document.documentElement.classList.toggle("dark", dark);
  listeners.forEach((l) => l());
}

export function useDark(): boolean {
  return useSyncExternalStore(
    (l) => {
      listeners.add(l);
      return () => listeners.delete(l);
    },
    () => dark,
  );
}
