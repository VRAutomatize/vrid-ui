"use client";

import { FeedbackMessage } from "@/components/vr/FeedbackMessage";
import { FormField } from "@/components/vr/FormField";
import { InfoTooltip } from "@/components/vr/InfoTooltip";
import { PrimaryButton } from "@/components/vr/PrimaryButton";
import { authFormErrors, authFormLabels } from "@/lib/auth-form-copy";
import { useCredentialSubmitPhase } from "@/hooks/use-credential-submit-phase";
import { scrollFieldIntoViewAndFocus } from "@/lib/scroll-field";
import { useRef, useState, type FormEvent } from "react";

function validateEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

export function RecoveryForm() {
  const [email, setEmail] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const { busy, showStubFeedback, reset, runStubSubmit } =
    useCredentialSubmitPhase({ stubDelayMs: 420 });
  const refEmail = useRef<HTMLInputElement>(null);

  function validate(): boolean {
    const next: Record<string, string> = {};
    const em = email.trim();
    if (!em) next.email = authFormErrors.emailRequired;
    else if (!validateEmail(em)) next.email = authFormErrors.emailInvalid;
    setErrors(next);
    if (next.email && refEmail.current) {
      scrollFieldIntoViewAndFocus(refEmail.current);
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
      aria-label="Recuperação de senha"
      noValidate
      onSubmit={onSubmit}
    >
      <FormField
        ref={refEmail}
        label={authFormLabels.emailRecovery}
        name="email"
        type="email"
        autoComplete="email"
        value={email}
        onChange={(e) => {
          setEmail(e.target.value);
          if (errors.email) setErrors((prev) => ({ ...prev, email: "" }));
        }}
        errorMessage={errors.email}
      />
      <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-muted-foreground">
        <span>Por segurança não revelamos se o endereço digitado existe.</span>
        <InfoTooltip label="Confidencialidade ao solicitar recuperação">
          <p className="font-medium text-card-foreground">Por que há silêncio sobre o resultado</p>
          <p className="text-muted-foreground">
            Evitar que ataques inferem cadastros a partir das respostas desta página. Use o mesmo e-mail
            que você cadastrou nesta conta VR Cloud.
          </p>
        </InfoTooltip>
      </div>
      {showStubFeedback ?
        <div key="stub-feedback" className="vr-soft-appear">
          <FeedbackMessage variant="info" title="Serviços ainda não ativos aqui">
            Em produção será enviado um link só para esse e-mail quando o fluxo de recuperação do
            identity provider público estiver habilitado.
          </FeedbackMessage>
        </div>
      : null}
      <PrimaryButton type="submit" pending={busy}>
        {busy ? "Enviando solicitação…" : "Enviar link seguro"}
      </PrimaryButton>
    </form>
  );
}
