"use client";

import { useVrAppearanceBootstrap } from "@/hooks/use-vr-appearance-bootstrap";

/**
 * Placeholder global: troque `isAuthenticated` quando a sessão da conta VR Cloud estiver disponível
 * nesta árvore (ex.: valor de cookie de sessão ou context de auth futuro).
 */
export function VrAppearanceSessionBridge({
  isAuthenticated = false,
}: {
  isAuthenticated?: boolean;
}) {
  useVrAppearanceBootstrap(isAuthenticated);
  return null;
}
