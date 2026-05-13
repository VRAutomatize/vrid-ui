"use client";

import { FeedbackMessage } from "@/components/vr/FeedbackMessage";
import { FormField, PasswordField } from "@/components/vr/FormField";
import { InfoTooltip } from "@/components/vr/InfoTooltip";
import {
  SocialLoginSection,
  VR_EMAIL_AUTH_HEADING_ID,
} from "@/components/vr/SocialLoginSection";
import { PrimaryButton } from "@/components/vr/PrimaryButton";
import { authFormErrors, authFormLabels } from "@/lib/auth-form-copy";
import { displayProductSentence } from "@/lib/display-product";
import { useCredentialSubmitPhase } from "@/hooks/use-credential-submit-phase";
import { scrollFieldIntoViewAndFocus } from "@/lib/scroll-field";
import { useRef, useState, type FormEvent } from "react";

function validateEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

export function RegisterForm({ productRaw }: { productRaw?: string | null }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const { busy, showStubFeedback, reset, runStubSubmit } =
    useCredentialSubmitPhase({ stubDelayMs: 450 });

  const refName = useRef<HTMLInputElement>(null);
  const refEmail = useRef<HTMLInputElement>(null);
  const refPw = useRef<HTMLInputElement>(null);

  const prod = displayProductSentence(productRaw);

  function validate(): boolean {
    const next: Record<string, string> = {};
    if (!name.trim()) next.nameFull = "Informe seu nome completo.";
    const em = email.trim();
    if (!em) next.email = authFormErrors.emailRequired;
    else if (!validateEmail(em)) next.email = authFormErrors.emailInvalid;
    if (!password.trim()) next.password = authFormErrors.passwordRequired;
    else if (password.length < 8) next.password = authFormErrors.passwordMinLength;
    setErrors(next);
    const order = ["nameFull", "email", "password"] as const;
    for (const k of order) {
      if (!next[k]) continue;
      const el =
        k === "nameFull"
          ? refName.current
          : k === "email"
            ? refEmail.current
            : refPw.current;
      scrollFieldIntoViewAndFocus(el);
      break;
    }
    return Object.keys(next).length === 0;
  }

  async function onSubmit(ev: FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    reset();
    if (!validate()) return;
    await runStubSubmit();
  }

  return (
    <form
      className="space-y-6"
      aria-busy={busy || undefined}
      aria-label="Criar conta VR Cloud"
      noValidate
      onSubmit={onSubmit}
    >
      <SocialLoginSection />
      <section aria-labelledby={VR_EMAIL_AUTH_HEADING_ID} className="space-y-4">
        <h2 id={VR_EMAIL_AUTH_HEADING_ID} className="sr-only">
          Continuar com e-mail
        </h2>
        <FormField
          ref={refName}
          label="Nome completo"
          name="traits.name.full"
          type="text"
          autoComplete="name"
          value={name}
          onChange={(e) => {
            setName(e.target.value);
            if (errors.nameFull) setErrors((prev) => ({ ...prev, nameFull: "" }));
          }}
          errorMessage={errors.nameFull}
        />
        <FormField
          ref={refEmail}
          label={authFormLabels.email}
          name="traits.email"
          type="email"
          autoComplete="email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (errors.email) setErrors((prev) => ({ ...prev, email: "" }));
          }}
          errorMessage={errors.email}
        />
        <PasswordField
          ref={refPw}
          label={authFormLabels.passwordNewAccount}
          name="password"
          autoComplete="new-password"
          helperText={
            errors.password ?
              undefined
            : "Recomendação: combine maiúsculas, minúsculas, números e um símbolo."
          }
          value={password}
          onChange={(e) => {
            setPassword(e.target.value);
            if (errors.password) setErrors((prev) => ({ ...prev, password: "" }));
          }}
          errorMessage={errors.password}
        />
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-muted-foreground">
          <span>Solicitamos só o necessário para abrir sua conta VR Cloud neste aplicativo.</span>
          <InfoTooltip label="Por que pedimos apenas estes dados e o papel do aplicativo atual">
            <p className="font-medium text-card-foreground">Dados deste formulário</p>
            <p>
              Outros aplicativos só conseguirão informações quando você conceder permissão em fluxos
              posteriores ou nos consentimentos oficiais.
            </p>
            <p className="text-muted-foreground">
              Contexto atual do link:{" "}
              <strong className="text-card-foreground">{prod}</strong>.
            </p>
          </InfoTooltip>
        </div>
        {showStubFeedback ?
          <div key="stub-feedback" className="vr-soft-appear">
            <FeedbackMessage variant="info" title="Integração pendente">
              Este envio apenas validou o formulário. O cadastro real será publicado assim que este
              ambiente apontar para o servidor de identidade público configurado pela VR Cloud.
            </FeedbackMessage>
          </div>
        : null}
        <PrimaryButton type="submit" pending={busy}>
          {busy ? "Verificando…" : "Criar conta"}
        </PrimaryButton>
      </section>
    </form>
  );
}
