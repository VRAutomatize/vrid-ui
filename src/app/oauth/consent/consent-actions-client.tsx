"use client";

import { FeedbackMessage } from "@/components/vr/FeedbackMessage";
import { PrimaryButton } from "@/components/vr/PrimaryButton";
import { SecondaryButton } from "@/components/vr/SecondaryButton";
import {
  prepareAcceptConsentRequest,
  prepareRejectConsentRequest,
} from "@/lib/integrations/hydra-consent-actions";
import { useMemo, useState } from "react";

export function HydraConsentActionButtons({
  consentChallenge,
}: {
  consentChallenge: string;
}) {
  const [lastAction, setLastAction] = useState<"idle" | "accept" | "reject">(
    "idle"
  );

  const acceptPlan = useMemo(
    () => prepareAcceptConsentRequest({ consentChallenge }),
    [consentChallenge]
  );
  const rejectPlan = useMemo(
    () => prepareRejectConsentRequest({ consentChallenge }),
    [consentChallenge]
  );

  return (
    <div className="space-y-4">
      <div className="grid gap-3 sm:grid-cols-2">
        <PrimaryButton type="button" onClick={() => setLastAction("accept")}>
          Autorizar
        </PrimaryButton>
        <SecondaryButton type="button" onClick={() => setLastAction("reject")}>
          Recusar de forma segura
        </SecondaryButton>
      </div>

      {lastAction === "idle" ? null : (
        <div key={lastAction} className="vr-soft-appear">
          <FeedbackMessage variant="info" title="Integração com o servidor ainda não está ativa">
            <p className="text-[0.938rem] leading-relaxed">
              {lastAction === "accept"
                ? "Para concluir a autorização, este ambiente precisa estar ligado ao servidor OAuth público da VR Cloud. Por enquanto nada foi enviado ao servidor."
                : "Sua recusa foi apenas simulada nesta tela. Quando o fluxo estiver ativo, você será redirecionado conforme as regras do aplicativo solicitante."}
            </p>
            {process.env.NODE_ENV === "development" ? (
              <details className="mt-4 rounded-xl border border-border bg-muted/30 p-4 text-[0.85rem] text-muted-foreground">
                <summary className="cursor-pointer font-medium text-card-foreground">
                  Detalhes técnicos (desenvolvimento)
                </summary>
                <p className="mt-3 break-all font-mono text-[0.8rem] text-card-foreground">
                  POST {lastAction === "accept" ? acceptPlan.url : rejectPlan.url}
                </p>
                <p className="mt-2 break-all font-mono text-[0.8rem]">
                  {lastAction === "accept" ?
                    acceptPlan.body.toString().length > 220
                      ? `${acceptPlan.body.toString().slice(0, 220)}…`
                      : acceptPlan.body.toString()
                  : rejectPlan.body.toString()}
                </p>
                <p className="mt-3 text-muted-foreground">
                  O envio POST real dependerá de cookies, CSRF e versão configurados no gateway OAuth.
                </p>
              </details>
            ) : (
              <details className="mt-4 rounded-xl border border-border bg-muted/30 p-4 text-[0.85rem] text-muted-foreground">
                <summary className="cursor-pointer font-medium text-card-foreground">
                  Detalhes para suporte
                </summary>
                <p className="mt-3 break-all font-mono text-[0.72rem] leading-relaxed text-card-foreground">
                  consent_challenge (trecho):{" "}
                  {consentChallenge.length > 48
                    ? `${consentChallenge.slice(0, 48)}…`
                    : consentChallenge}
                </p>
                <p className="mt-3 leading-relaxed">
                  Se você é da equipe de produto ou suporte TI, registre esta tela como &quot;
                  consentimento preparado&quot; até o backend aceitar POST reais neste projeto.
                </p>
              </details>
            )}
          </FeedbackMessage>
        </div>
      )}
    </div>
  );
}
