"use client";

import { useThemePreference } from "@/components/providers/theme-preference-provider";
import { appearanceService } from "@/services/appearance";
import { useEffect, useRef } from "react";

/**
 * Pré-wire pós-login: quando autenticado, tenta ler `appearance.theme` no perfil e aplica via
 * hydrate do ThemeProvider; falhas ficam só em localStorage atual (sem UX de erro).
 */
export function useVrAppearanceBootstrap(isAuthenticated: boolean): void {
  const { hydrateFromProfile } = useThemePreference();
  const ranForSession = useRef(false);

  useEffect(() => {
    if (!isAuthenticated) {
      ranForSession.current = false;
      return;
    }
    if (ranForSession.current) return;
    ranForSession.current = true;

    void appearanceService
      .fetchFromProfile()
      .then((profile) => {
        if (profile?.theme) hydrateFromProfile(profile);
      })
      .catch((err: unknown) => {
        if (process.env.NODE_ENV === "development") {
          console.debug("[vr-appearance-bootstrap]", err);
        }
      });
  }, [isAuthenticated, hydrateFromProfile]);
}
