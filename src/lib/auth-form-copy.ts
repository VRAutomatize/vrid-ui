/** Rótulos e mensagens dos fluxos de credenciais VR Cloud — vocabulário único. */
export const authFormLabels = {
  email: "E-mail",
  emailRecovery: "E-mail da conta",
  password: "Senha",
  passwordNewAccount: "Criar senha",
} as const;

export const authFormErrors = {
  emailRequired: "Informe seu e-mail.",
  emailInvalid: "Informe um e-mail válido.",
  passwordRequired: "Informe sua senha.",
  passwordMinLength: "Use pelo menos 8 caracteres na senha.",
} as const;
