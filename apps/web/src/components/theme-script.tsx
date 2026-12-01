export const THEME_STORAGE_KEY = "theme";

// Runs synchronously in <head> before first paint, so the correct theme is applied
// before any content is visible (no flash). Kept tiny and dependency-free on purpose.
const script = `(function () {
  try {
    var pref = localStorage.getItem("${THEME_STORAGE_KEY}");
    if (pref !== "light" && pref !== "dark") pref = "system";
    var dark = pref === "dark" || (pref === "system" && matchMedia("(prefers-color-scheme: dark)").matches);
    var root = document.documentElement;
    root.dataset.theme = dark ? "dark" : "light";
    root.dataset.themePref = pref;
  } catch (e) {}
})();`;

export function ThemeScript() {
  return (
    // biome-ignore lint/security/noDangerouslySetInnerHtml: static inline script with no user input
    <script dangerouslySetInnerHTML={{ __html: script }} />
  );
}
