"use client";

import {
  applyThemeToDom,
  DEFAULT_THEME_PREFERENCE,
  getStoredThemePreference,
  resolveStoredToVisual,
  setStoredThemePreference,
} from "@/lib/preferences/theme-storage";
import {
  createContext,
  useCallback,
  useContext,
  useLayoutEffect,
  useMemo,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import type {
  AppearanceProfile,
  ResolvedTheme,
  ThemePreference,
} from "@/types/appearance";

interface ThemePreferenceContextValue {
  preference: ThemePreference;
  /** Escolha explícita no dispositivo — persiste em vrcloud.theme */
  setPreference: (p: ThemePreference) => void;
  resolvedTheme: ResolvedTheme;
  /**
   * Tema vindo do perfil da conta após fetch seguro bem-sucedido.
   * Atualiza React + localStorage; o tema visual efetivo continua resolvido com `resolvedTheme`.
   */
  applyRemotePreference: (theme: ThemePreference) => void;
  hydrateFromProfile: (profile: Pick<AppearanceProfile, "theme">) => void;
}

const ThemePreferenceContext =
  createContext<ThemePreferenceContextValue | null>(null);

function subscribeSystemDark(listener: () => void): () => void {
  if (typeof window === "undefined") return () => {};
  const mq = window.matchMedia("(prefers-color-scheme: dark)");
  mq.addEventListener("change", listener);
  return () => mq.removeEventListener("change", listener);
}

function getSystemDarkSnapshot(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-color-scheme: dark)").matches;
}

export function ThemePreferenceProvider({ children }: { children: ReactNode }) {
  /** Mesmo valor no servidor e no primeiro render do cliente evita erro de hidratação — sincronização com storage em layout effect */
  const [preference, setPreferenceState] =
    useState<ThemePreference>(DEFAULT_THEME_PREFERENCE);

  const systemIsDark = useSyncExternalStore(
    subscribeSystemDark,
    getSystemDarkSnapshot,
    () => false
  );

  const resolvedTheme = useMemo(
    () => resolveStoredToVisual(preference, systemIsDark),
    [preference, systemIsDark]
  );

  useLayoutEffect(() => {
    const stored = getStoredThemePreference() ?? DEFAULT_THEME_PREFERENCE;
    queueMicrotask(() => {
      setPreferenceState(stored);
    });
  }, []);


  useLayoutEffect(() => {
    applyThemeToDom(resolvedTheme);
  }, [resolvedTheme]);

  const commitPreference = useCallback((p: ThemePreference) => {
    setPreferenceState(p);
    setStoredThemePreference(p);
  }, []);

  const setPreference = useCallback(
    (p: ThemePreference) => {
      commitPreference(p);
    },
    [commitPreference]
  );

  const applyRemotePreference = useCallback(
    (theme: ThemePreference) => {
      commitPreference(theme);
    },
    [commitPreference]
  );

  /** Ponto único após GET de appearance no perfil bem-sucedido. */
  const hydrateFromProfile = useCallback(
    (profile: Pick<AppearanceProfile, "theme">) => {
      commitPreference(profile.theme);
    },
    [commitPreference]
  );

  const value = useMemo(
    () => ({
      preference,
      setPreference,
      resolvedTheme,
      applyRemotePreference,
      hydrateFromProfile,
    }),
    [
      preference,
      setPreference,
      resolvedTheme,
      applyRemotePreference,
      hydrateFromProfile,
    ]
  );

  return (
    <ThemePreferenceContext.Provider value={value}>
      {children}
    </ThemePreferenceContext.Provider>
  );
}

export function useThemePreference(): ThemePreferenceContextValue {
  const ctx = useContext(ThemePreferenceContext);
  if (!ctx) {
    throw new Error(
      "useThemePreference deve ser usado dentro de ThemePreferenceProvider"
    );
  }
  return ctx;
}
