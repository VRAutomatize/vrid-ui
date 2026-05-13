import type { ResolvedTheme, ThemePreference } from "@/types/appearance";
import { VR_CLOUD_THEME_STORAGE_KEY } from "@/lib/preferences/constants";

/** Valor padrão da UI: modo claro (primeira visita). */
export const DEFAULT_THEME_PREFERENCE: ThemePreference = "light";

const VALID: readonly ThemePreference[] = ["system", "light", "dark"];

export function isThemePreference(v: unknown): v is ThemePreference {
  return typeof v === "string" && VALID.includes(v as ThemePreference);
}

/** Lê apenas localStorage; seguro usar no cliente após hidratação */
export function getStoredThemePreference(): ThemePreference | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(VR_CLOUD_THEME_STORAGE_KEY);
    return isThemePreference(raw) ? raw : null;
  } catch {
    return null;
  }
}

export function setStoredThemePreference(pref: ThemePreference): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(VR_CLOUD_THEME_STORAGE_KEY, pref);
  } catch {
    /* noop */
  }
}

export function getSystemIsDark(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-color-scheme: dark)").matches;
}

export function resolveStoredToVisual(
  pref: ThemePreference,
  systemDark: boolean
): ResolvedTheme {
  if (pref === "dark" || pref === "light") return pref;
  return systemDark ? "dark" : "light";
}

export function applyThemeToDom(resolved: ResolvedTheme): void {
  if (typeof document === "undefined") return;
  const root = document.documentElement;
  root.classList.remove("light", "dark");
  root.classList.add(resolved);
  root.style.colorScheme = resolved;
}
