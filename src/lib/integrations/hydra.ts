const hydra = process.env.NEXT_PUBLIC_HYDRA_URL ?? "https://oauth.vrcloud.app";

/**
 * URLs públicas do Hydra (OAuth 2.x). Apenas redirects e formulários públicos no browser.
 */
export const hydraPublic = {
  baseUrl: hydra.replace(/\/$/, ""),
};

export function buildHydraConsentStubUrl(opts: {
  consentChallenge?: string | null;
}): string | null {
  if (!opts.consentChallenge) return null;
  return `${hydraPublic.baseUrl}/oauth2/consent?consent_challenge=${encodeURIComponent(opts.consentChallenge)}`;
}

export function buildHydraLogoutStubUrl(opts: {
  logoutChallenge?: string | null;
}): string | null {
  if (!opts.logoutChallenge) return null;
  return `${hydraPublic.baseUrl}/oauth2/sessions/logout?logout_challenge=${encodeURIComponent(opts.logoutChallenge)}`;
}
