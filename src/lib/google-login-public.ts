/** Flags públicas para o botão Continuar com Google (sem dados mockados). */
export function isGoogleLoginUiEnabled(): boolean {
  return process.env.NEXT_PUBLIC_GOOGLE_LOGIN_ENABLED === "true";
}

/** URL de redirecionamento quando o método estiver disponível na infraestrutura. */
export function getGoogleLoginHref(): string | null {
  const href = process.env.NEXT_PUBLIC_GOOGLE_LOGIN_URL?.trim();
  return href && href.length > 0 ? href : null;
}
