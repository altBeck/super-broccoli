"use client";

import { useSyncExternalStore } from "react";

type ThemeMode = "light" | "dark" | "studio";

const THEME_EVENT = "themepreferencechange";
const MODES: ThemeMode[] = ["light", "dark", "studio"];

function readMode(): ThemeMode {
  if (typeof document === "undefined") return "light";
  const pref = document.documentElement.getAttribute("data-theme-pref");
  return MODES.includes(pref as ThemeMode) ? (pref as ThemeMode) : "light";
}

function subscribeMode(callback: () => void) {
  window.addEventListener(THEME_EVENT, callback);
  return () => window.removeEventListener(THEME_EVENT, callback);
}

const labels = { light: "Light", dark: "Dark", studio: "Studio" };
const nextMode: Record<ThemeMode, ThemeMode> = {
  light: "dark",
  dark: "studio",
  studio: "light",
};

function cycleTheme() {
  const next = nextMode[readMode()];
  const root = document.documentElement;
  root.setAttribute("data-theme-pref", next);
  root.setAttribute("data-theme", next);
  try {
    localStorage.setItem("theme", next);
  } catch {
    // Keep switching in this tab when storage is unavailable.
  }
  window.dispatchEvent(new Event(THEME_EVENT));
}

export function ThemeToggle() {
  const mode = useSyncExternalStore<ThemeMode>(subscribeMode, readMode, () => "light");

  return (
    <button
      className="theme-toggle"
      type="button"
      data-mode={mode}
      aria-label={`${labels[mode]} mode. Switch to ${labels[nextMode[mode]]} mode`}
      onClick={cycleTheme}
    >
      <span aria-hidden="true">{labels[mode]}</span>
    </button>
  );
}
