/**
 * Preferência persistida pelo usuário.
 * Futuro vínculo: `appearance.theme` no perfil deve usar os mesmos valores.
 */
export type ThemePreference = "system" | "light" | "dark";

/** Tema já resolvido para pintura visual (tokens, color-scheme). */
export type ResolvedTheme = "light" | "dark";

export interface AppearanceProfile {
  theme: ThemePreference;
}
