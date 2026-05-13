"use client";

import { FeedbackMessage } from "@/components/vr/FeedbackMessage";
import { FormField } from "@/components/vr/FormField";
import { InfoTooltip } from "@/components/vr/InfoTooltip";
import { PrimaryButton } from "@/components/vr/PrimaryButton";
import {
  verificationFormErrors,
  verificationFormHelp,
  verificationFormLabels,
  verificationFormTooltipTitle,
  verificationStubMessages,
} from "@/lib/verification-copy";
import { useCredentialSubmitPhase } from "@/hooks/use-credential-submit-phase";
import { scrollFieldIntoViewAndFocus } from "@/lib/scroll-field";
import { useRef, useState, type FormEvent } from "react";

export function VerificationForm() {
  const [code, setCode] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const { busy, showStubFeedback, reset, runStubSubmit } =
    useCredentialSubmitPhase({ stubDelayMs: 400 });
  const refCode = useRef<HTMLInputElement>(null);

  function validate(): boolean {
    const next: Record<string, string> = {};
    const t = code.trim();
    if (!t) next.verification_code = verificationFormErrors.codeRequired;
    else if (t.length < 4) next.verification_code = verificationFormErrors.codeIncomplete;
    setErrors(next);
    if (next.verification_code && refCode.current) {
      scrollFieldIntoViewAndFocus(refCode.current);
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
      aria-label="Verificação de e-mail"
      noValidate
      onSubmit={onSubmit}
    >
      <FormField
        ref={refCode}
        label={verificationFormLabels.code}
        name="verification_code"
        autoComplete="one-time-code"
        inputMode="numeric"
        value={code}
        onChange={(e) => {
          setCode(e.target.value);
          if (errors.verification_code) setErrors((prev) => ({ ...prev, verification_code: "" }));
        }}
        helperText={errors.verification_code ? undefined : verificationFormHelp.codeHint}
        errorMessage={errors.verification_code}
      />
      <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-muted-foreground">
        <span>{verificationFormHelp.inlineNotice}</span>
        <InfoTooltip label={verificationFormTooltipTitle.panel}>
          <p className="font-medium text-card-foreground">{verificationFormTooltipTitle.headline}</p>
          <p>
            Ao finalizar esta integração, o formato exato será checado no servidor público de identidade —
            até lá esta tela só ensaia os dados aqui mesmo.
          </p>
          <p className="text-muted-foreground">
            Precisa gerar novo código? Use o próprio aplicativo onde começou o cadastro ou, quando o fluxo permitir,
            as preferências de conta publicadas oficialmente pela VR Cloud.
          </p>
        </InfoTooltip>
      </div>
      {showStubFeedback ?
        <div key="stub-feedback" className="vr-soft-appear">
          <FeedbackMessage variant="info" title={verificationStubMessages.title}>
            {verificationStubMessages.body}
          </FeedbackMessage>
        </div>
      : null}
      <PrimaryButton type="submit" pending={busy}>
        {busy ? "Validando código…" : "Confirmar e-mail"}
      </PrimaryButton>
    </form>
  );
}
