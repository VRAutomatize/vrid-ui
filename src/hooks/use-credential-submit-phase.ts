"use client";

import { getKratosIntegrationMode } from "@/lib/kratos-flow-wire";
import { useCallback, useState } from "react";

export type CredentialSubmitPhase = "idle" | "submitting" | "done";

/**
 * Contrato cliente para submit de credenciais antes da integração real com o fluxo browser.
 * Hoje apenas simula tempo de rede; substitua o corpo de `runStubSubmit` quando `getKratosIntegrationMode()` deixar de ser `stub`.
 */
export function useCredentialSubmitPhase(options?: { stubDelayMs?: number }) {
  const delay = options?.stubDelayMs ?? 450;
  const [phase, setPhase] = useState<CredentialSubmitPhase>("idle");

  const reset = useCallback(() => setPhase("idle"), []);

  const runStubSubmit = useCallback(async () => {
    setPhase("submitting");
    await new Promise((r) => setTimeout(r, delay));
    setPhase("done");
  }, [delay]);

  return {
    integrationMode: getKratosIntegrationMode(),
    phase,
    reset,
    runStubSubmit,
    busy: phase === "submitting",
    showStubFeedback: phase === "done",
  };
}

/** Alias nominal alinhado ao plano («useKratosFlow» stub até integração browser). */
export const useKratosFlowStub = useCredentialSubmitPhase;
