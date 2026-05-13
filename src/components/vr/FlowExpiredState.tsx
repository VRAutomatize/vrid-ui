"use client";

import Link from "next/link";
import { primaryButtonVisual, secondaryButtonVisual } from "@/components/vr/button-variants";
import { FeedbackMessage } from "@/components/vr/FeedbackMessage";
import { cn } from "@/lib/utils";
import { Fragment, type ReactNode } from "react";

export interface FlowExpiredActionSpec {
  label: string;
  href: string;
  external?: boolean;
}

interface FlowExpiredStateProps {
  headline?: string;
  description?: ReactNode;
  /** CTA principal. Se omitido = “Entrar na VR Cloud” interno. */
  primaryAction?: FlowExpiredActionSpec;
  /** Links secundários (estilo ghost). */
  secondaryActions?: FlowExpiredActionSpec[];
  /** Quando o fluxo tinha redirect mas a URL falhou na allowlist. */
  blockedExternalHint?: ReactNode;
}

const defaultPrimary: FlowExpiredActionSpec = {
  label: "Entrar na VR Cloud",
  href: "/login",
  external: false,
};

/** Estado fluxo OAuth expirado ou parâmetro ausente — saídas explícitas. */
export function FlowExpiredState({
  headline = "Este passo já não está disponível",
  description = (
    <>
      Fluxos seguros são temporários. Comece novamente pelo produto solicitante — suas informações só
      são usadas até você completar todas as etapas.
    </>
  ),
  primaryAction,
  secondaryActions = [],
  blockedExternalHint,
}: FlowExpiredStateProps) {
  const primary = primaryAction ?? defaultPrimary;
  const showLoginSecondary = primary.href !== defaultPrimary.href;

  const secondaryDedup = showLoginSecondary
    ? secondaryActions.filter((a) => a.href !== defaultPrimary.href)
    : secondaryActions;

  function renderLink(a: FlowExpiredActionSpec, primaryVisual: boolean) {
    const base = cn(
      primaryVisual ? primaryButtonVisual : secondaryButtonVisual,
      "flex w-full shrink-0 sm:w-fit"
    );

    if (a.external) {
      return (
        <a href={a.href} className={cn(base)} rel="noopener">
          {a.label}
        </a>
      );
    }
    return (
      <Link href={a.href} className={base} prefetch={false}>
        {a.label}
      </Link>
    );
  }

  return (
    <div className="space-y-6 text-muted-foreground">
      <header className="space-y-2">
        <h2 className="text-lg font-semibold text-card-foreground">{headline}</h2>
        <div className="max-w-prose space-y-3 leading-relaxed text-[0.938rem]">{description}</div>
        {blockedExternalHint ? (
          <FeedbackMessage variant="warning" title="Retorno ao app não autorizado neste ambiente">
            {blockedExternalHint}
          </FeedbackMessage>
        ) : null}
      </header>
      <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-stretch">
        {renderLink(primary, true)}
        {secondaryDedup.map((a) => (
          <Fragment key={`${a.href}:${a.label}`}>{renderLink(a, false)}</Fragment>
        ))}
        {showLoginSecondary ? renderLink(defaultPrimary, false) : null}
      </div>
    </div>
  );
}
