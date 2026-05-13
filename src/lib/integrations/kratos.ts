const kratos = process.env.NEXT_PUBLIC_KRATOS_URL ?? "https://id.vrcloud.app";

/**
 * URLs públicas do Kratos (browser-safe). Nunca expor chaves nem admin APIs aqui.
 * @see https://account.vrcloud.app — fluxos de identidade hospedados por este UI.
 */
export const kratosPublic = {
  baseUrl: kratos.replace(/\/$/, ""),
  loginFlowPath: `${kratos.replace(/\/$/, "")}/self-service/login/browser`,
  registrationFlowPath: `${kratos.replace(/\/$/, "")}/self-service/registration/browser`,
  recoveryFlowPath: `${kratos.replace(/\/$/, "")}/self-service/recovery/browser`,
  verificationFlowPath: `${kratos.replace(/\/$/, "")}/self-service/verification/browser`,
  settingsPath: `${kratos.replace(/\/$/, "")}/self-service/settings/browser`,
};
