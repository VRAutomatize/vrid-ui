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

export function LoginForm({
  allowedReturnHref,
  productRaw,
}: {
  allowedReturnHref?: string | null;
  /** Valor literal de query `product` para exibir após sanitização visual. */
  productRaw?: string | null;
}) {
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const { busy, showStubFeedback, reset, runStubSubmit } =
    useCredentialSubmitPhase({ stubDelayMs: 450 });

  const refEmail = useRef<HTMLInputElement>(null);
  const refPw = useRef<HTMLInputElement>(null);

  const productSentence = displayProductSentence(productRaw);

  function validate(): boolean {
    const next: Record<string, string> = {};
    const id = identifier.trim();
    if (!id) next.identifier = authFormErrors.emailRequired;
    else if (!validateEmail(id)) next.identifier = authFormErrors.emailInvalid;
    if (!password) next.password = authFormErrors.passwordRequired;
    setErrors(next);
    if (!Object.keys(next).length) return true;

    const order: (keyof typeof next)[] = ["identifier", "password"];
    for (const k of order) {
      if (next[k]) {
        const el =
          k === "identifier"
            ? refEmail.current
            : k === "password"
              ? refPw.current
              : undefined;
        scrollFieldIntoViewAndFocus(el);
        break;
      }
    }
    return false;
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
      aria-label="Entrar na VR Cloud"
      noValidate
      onSubmit={onSubmit}
    >
      <SocialLoginSection />
      <section aria-labelledby={VR_EMAIL_AUTH_HEADING_ID} className="space-y-4">
        <h2 id={VR_EMAIL_AUTH_HEADING_ID} className="sr-only">
          Continuar com e-mail
        </h2>
        <FormField
          ref={refEmail}
          label={authFormLabels.email}
          name="identifier"
          type="email"
          autoComplete="username"
          value={identifier}
          onChange={(e) => {
            setIdentifier(e.target.value);
            if (errors.identifier) setErrors((prev) => ({ ...prev, identifier: "" }));
          }}
          errorMessage={errors.identifier}
          aria-required
        />
        <PasswordField
          ref={refPw}
          label={authFormLabels.password}
          name="password"
          autoComplete="current-password"
          value={password}
          onChange={(e) => {
            setPassword(e.target.value);
            if (errors.password) setErrors((prev) => ({ ...prev, password: "" }));
          }}
          errorMessage={errors.password}
          aria-required
        />
        {allowedReturnHref ? (
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-muted-foreground">
            <span>Retorno ao aplicativo previsto quando a integração estiver ativa.</span>
            <InfoTooltip label="Detalhes do retorno e do produto de origem">
              <p className="font-medium text-card-foreground">Para onde você deve voltar</p>
              <p>
                Ao conectar com o provedor público configurado pela VR Cloud, o fluxo usará esta URL já
                aprovada:{" "}
                <strong className="break-all font-mono text-[0.76rem] text-card-foreground">
                  {allowedReturnHref}
                </strong>
                .
              </p>
              <p className="text-muted-foreground">
                Produto associado ao link:{" "}
                <strong className="text-card-foreground">{productSentence}</strong>.
              </p>
            </InfoTooltip>
          </div>
        ) : null}
        {showStubFeedback ?
          <div key="stub-feedback" className="vr-soft-appear">
            <FeedbackMessage variant="info" title="Serviços de identidade ainda não configurados">
              Esta tela apenas validou os dados no navegador. A etapa seguinte ficará disponível assim
              que o projeto apontar para o fluxo real de login.
            </FeedbackMessage>
          </div>
        : null}
        <PrimaryButton type="submit" pending={busy}>
          {busy ? "Validando dados…" : "Continuar"}
        </PrimaryButton>
      </section>
    </form>
  );
}
