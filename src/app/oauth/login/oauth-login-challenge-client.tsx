"use client";

import { LoadingState } from "@/components/vr/LoadingState";
import type { ReactNode } from "react";
import { useEffect, useState } from "react";

const DEFAULT_DELAY_MS = 480;

/**
 * Demonstra uso de LoadingState antes de mensagens públicas assim que há desafio ativo no fluxo.
 */
export function OAuthLoginChallengeBody({
  challengePreview,
  children,
}: {
  challengePreview: ReactNode;
  children: ReactNode;
}) {
  const [validated, setValidated] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const delayMs = mq.matches ? 0 : DEFAULT_DELAY_MS;
    const timer = window.setTimeout(() => setValidated(true), delayMs);
    return () => window.clearTimeout(timer);
  }, []);

  if (!validated) {
    return <LoadingState message="Checando parâmetros públicos do fluxo…" />;
  }

  return (
    <div className="space-y-6">
      {challengePreview}
      {children}
    </div>
  );
}
