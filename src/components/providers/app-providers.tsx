"use client";

import { ThemePreferenceProvider } from "@/components/providers/theme-preference-provider";
import { VrAppearanceSessionBridge } from "@/components/providers/vr-appearance-session-bridge";
import type { ReactNode } from "react";

/**
 * Agrupa todas as páginas de identidade dentro do provedor global de tema.
 */
export function AppProviders({ children }: { children: ReactNode }) {
  return (
    <ThemePreferenceProvider>
      <VrAppearanceSessionBridge />
      {children}
    </ThemePreferenceProvider>
  );
}
