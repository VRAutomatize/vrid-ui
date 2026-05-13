import type {
  AppearanceProfile,
  ThemePreference,
} from "@/types/appearance";
import {
  DEFAULT_THEME_PREFERENCE,
  setStoredThemePreference,
} from "@/lib/preferences/theme-storage";

/** Erro até existir endpoint público autenticado para `appearance.theme` na conta VR Cloud. */
const NOT_IMPLEMENTED_SYNC =
  "Sincronização de aparência com o perfil da conta VR Cloud ainda não está disponível.";

/** Erro até existir leitura pública/perfil para tema pós-login. */
const NOT_IMPLEMENTED_FETCH =
  "Busca de aparência na conta VR Cloud ainda não está configurada neste ambiente.";

/**
 * Preferências de aparência compartilháveis pelo ecossistema VR Cloud.
 * Não usar para tokens de sessão OAuth — apenas tema e equivalentes benignos futuros.
 */
export const appearanceService = {
  /**
   * Persiste só no navegador (pré-login e fallback).
   */
  persistLocalTheme(theme: ThemePreference): void {
    setStoredThemePreference(theme);
  },

  /** Próximo passo: GET autenticado que retorna `appearance.theme`. */
  async fetchFromProfile(): Promise<AppearanceProfile | null> {
    return Promise.reject(new Error(NOT_IMPLEMENTED_FETCH));
  },

  /** Próximo passo: PATCH seguro ao perfil (cookie de sessão no browser; sem secrets nesta UI). */
  async syncToProfile(theme: ThemePreference): Promise<void> {
    void theme;
    return Promise.reject(new Error(NOT_IMPLEMENTED_SYNC));
  },
};

/** Valor inicial sugerido quando não houver API. */
export function defaultAppearanceFallback(): AppearanceProfile {
  return { theme: DEFAULT_THEME_PREFERENCE };
}
