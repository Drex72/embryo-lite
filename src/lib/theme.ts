export type Theme = "light" | "dark";
const KEY = "embryo.theme";

// Runs in <head> before paint so the page never flashes the wrong theme.
export const themeScript = `try{var t=localStorage.getItem("${KEY}")||(matchMedia("(prefers-color-scheme: light)").matches?"light":"dark");document.documentElement.dataset.theme=t}catch(e){document.documentElement.dataset.theme="dark"}`;

export const getTheme = (): Theme => (document.documentElement.dataset.theme === "light" ? "light" : "dark");

export function setTheme(t: Theme) {
  document.documentElement.dataset.theme = t;
  try { localStorage.setItem(KEY, t); } catch { /* private mode: theme just won't persist */ }
}
