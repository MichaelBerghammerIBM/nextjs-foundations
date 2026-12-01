"use client";

import { useSyncExternalStore } from "react";
import { THEME_STORAGE_KEY } from "./theme-script";

type ThemePref = "light" | "system" | "dark";

const OPTIONS: { value: ThemePref; label: string; icon: string }[] = [
  { value: "light", label: "Light", icon: "☀" },
  { value: "system", label: "System", icon: "◐" },
  { value: "dark", label: "Dark", icon: "☾" },
];

const darkQuery = "(prefers-color-scheme: dark)";

function readPref(): ThemePref {
  const stored = localStorage.getItem(THEME_STORAGE_KEY);
  return stored === "light" || stored === "dark" ? stored : "system";
}

function applyTheme(pref: ThemePref) {
  const dark =
    pref === "dark" || (pref === "system" && matchMedia(darkQuery).matches);
  const root = document.documentElement;
  root.dataset.theme = dark ? "dark" : "light";
  root.dataset.themePref = pref;
}

function subscribe(onChange: () => void) {
  const sync = () => {
    applyTheme(readPref());
    onChange();
  };
  const media = matchMedia(darkQuery);
  media.addEventListener("change", sync); // OS theme changes while on "system"
  window.addEventListener("storage", sync); // changes from other tabs
  window.addEventListener("themechange", sync);
  return () => {
    media.removeEventListener("change", sync);
    window.removeEventListener("storage", sync);
    window.removeEventListener("themechange", sync);
  };
}

function setPref(pref: ThemePref) {
  if (pref === "system") localStorage.removeItem(THEME_STORAGE_KEY);
  else localStorage.setItem(THEME_STORAGE_KEY, pref);
  window.dispatchEvent(new Event("themechange"));
}

/**
 * Small client island. The server snapshot is `null`, so server HTML and the first
 * client render are identical (no hydration mismatch). The *visual* selected state
 * comes from CSS reading `data-theme-pref`, which ThemeScript set before paint,
 * so the toggle itself never flashes either.
 */
export function ThemeToggle() {
  const pref = useSyncExternalStore(subscribe, readPref, () => null);

  return (
    <fieldset className="inline-flex items-center gap-0.5 rounded-full border bg-muted p-0.5">
      <legend className="sr-only">Theme</legend>
      {OPTIONS.map((option) => (
        <button
          key={option.value}
          type="button"
          title={option.label}
          aria-label={option.label}
          aria-pressed={pref === null ? undefined : pref === option.value}
          data-option={option.value}
          onClick={() => setPref(option.value)}
          className="theme-option flex size-7 items-center justify-center rounded-full text-muted-foreground text-sm transition-colors hover:text-foreground"
        >
          <span aria-hidden="true">{option.icon}</span>
        </button>
      ))}
    </fieldset>
  );
}
