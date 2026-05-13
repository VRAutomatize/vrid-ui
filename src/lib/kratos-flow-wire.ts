/**
 * Ponto de reconciliação quando o back-end expuser fluxos browser-safe reais.
 *
 * Hoje os formulários de credenciais usam validação local + timer (stub). Antes de ligar POST:
 * - Confirmar se o browser segue endpoints self-service (/login, /registration, … /browser) direto ou BFF interno.
 * - Mapear erros do motor de identidade para mensagens curtas em PT-BR (`auth-form-copy` / UI).
 */
export type KratosIntegrationMode = "stub" | "browser_flow_pending";

export function getKratosIntegrationMode(): KratosIntegrationMode {
  return "stub";
}
