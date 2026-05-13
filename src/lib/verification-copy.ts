/** Cópias do fluxo de verificação de e-mail — vocabulário partilhado. */
export const verificationFormLabels = {
  code: "Código recebido",
} as const;

export const verificationFormErrors = {
  codeRequired: "Cole ou digite o código que recebeu.",
  codeIncomplete: "Este código parece incompleto.",
} as const;

export const verificationFormHelp = {
  codeHint:
    "Cole aqui os caracteres enviados para o inbox.",
  inlineNotice: "O código deve ser curto‑lido e costuma invalidar rápido.",
} as const;

export const verificationFormTooltipTitle = {
  panel: "Sobre código de verificação e próximos passos",
  headline: "Validação oficial",
} as const;

export const verificationStubMessages = {
  title: "Somente pré-visualização local",
  body:
    "A confirmação real ocorrerá depois da integração. Nenhum servidor foi chamado durante este teste.",
} as const;
