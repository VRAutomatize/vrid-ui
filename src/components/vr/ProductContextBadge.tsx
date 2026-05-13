"use client";

import { InfoTooltip } from "@/components/vr/InfoTooltip";
import { Cpu } from "lucide-react";

interface ProductContextBadgeProps {
  productName?: string | null;
  className?: string;
}

/**
 * Contexto do app VR Cloud («Continuar em …») + detalhe curto no tooltip.
 */
export function ProductContextBadge({
  productName,
  className = "",
}: ProductContextBadgeProps) {
  const name =
    typeof productName === "string" && productName.trim().length > 0
      ? productName.trim()
      : "VR Flow";

  return (
    <div
      className={`inline-flex max-w-full flex-wrap items-center gap-2 rounded-lg border border-border bg-card px-3 py-2 text-sm shadow-[0_1px_3px_-1px_var(--shadow-card)] ${className}`}
      role="status"
      aria-live="polite"
    >
      <span
        className="flex size-8 shrink-0 items-center justify-center rounded-md bg-muted text-muted-foreground"
        aria-hidden
      >
        <Cpu className="size-4" strokeWidth={1.75} />
      </span>
      <span className="min-w-0 flex-1 leading-snug">
        Continuar em{" "}
        <strong className="font-medium text-card-foreground">{name}</strong>
      </span>
      <InfoTooltip label={`Mais sobre retornar ao aplicativo ${name}`}>
        <p className="font-medium text-card-foreground">Por que aparece {name}?</p>
        <p className="text-muted-foreground">
          Este fluxo costuma vir de um aplicativo VR Cloud que pediu um acesso seguro à sua conta. Com a integração plena ligada,
          você pode retornar a <strong className="text-card-foreground">{name}</strong> automaticamente assim que existir um endereço de retorno válido e permitido pela sua organização.
        </p>
      </InfoTooltip>
    </div>
  );
}
