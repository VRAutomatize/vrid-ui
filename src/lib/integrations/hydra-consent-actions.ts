import { hydraPublic } from "@/lib/integrations/hydra";

/**
 * Descreve POST browser-safe público esperado pela Hydra após formulário `/oauth2/consent`.
 * Campos exatos podem variar pela versão; tokens CSRF e headers adicionais vêm na resposta HTML real.
 */
export interface PreparedHydraConsentRequest {
  method: "POST";
  /** Action típica de envio ao Hydra público */
  url: string;
  /** application/x-www-form-urlencoded */
  body: URLSearchParams;
}

/** Escopos apenas para scaffold — substituídos pelo challenge oficial na integração. */
const DEFAULT_SCOPES = ["openid", "profile", "email", "offline_access"] as const;

/**
 * Monta corpo típico de consentimento concedido (`grant_scope`, `remember`, `remember_for`).
 * Não efetua fetch nem expõe segredos; base para conectar o formulário público oficial.
 */
export function prepareAcceptConsentRequest(input: {
  consentChallenge: string;
  grantScopes?: readonly string[];
}): PreparedHydraConsentRequest {
  const body = new URLSearchParams();
  body.set("consent_challenge", input.consentChallenge);
  body.set("remember", "true");
  body.set("remember_for", "3600");
  const scopes = input.grantScopes?.length ? input.grantScopes : DEFAULT_SCOPES;
  scopes.forEach((s) => body.append("grant_scope", s));
  body.set("_action", "accept");
  return {
    method: "POST",
    url: `${hydraPublic.baseUrl}/oauth2/consent`,
    body,
  };
}

/** Corpo típico de recusa delegada ao Hydra (sem navegar). */
export function prepareRejectConsentRequest(input: {
  consentChallenge: string;
  errorDescription?: string;
}): PreparedHydraConsentRequest {
  const body = new URLSearchParams();
  body.set("consent_challenge", input.consentChallenge);
  body.set("_action", "reject");
  if (input.errorDescription) body.set("error_description", input.errorDescription);
  return {
    method: "POST",
    url: `${hydraPublic.baseUrl}/oauth2/consent`,
    body,
  };
}
