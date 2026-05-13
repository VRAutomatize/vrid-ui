"use client";

import { cn } from "@/lib/utils";
import { primaryButtonVisual } from "@/components/vr/button-variants";
import { Loader2 } from "lucide-react";
import type { ButtonHTMLAttributes, ReactNode } from "react";

interface PrimaryButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  /** Indica envio/processamento — desabilita o botão, `aria-busy` e spinner. */
  pending?: boolean;
}

export function PrimaryButton({
  className,
  children,
  disabled,
  pending,
  ...props
}: PrimaryButtonProps) {
  const isBusy = Boolean(pending);
  return (
    <button
      {...props}
      disabled={disabled || isBusy}
      aria-busy={isBusy ? true : undefined}
      className={cn(
        primaryButtonVisual,
        "inline-flex items-center justify-center gap-2",
        "disabled:pointer-events-none disabled:opacity-50",
        className
      )}
    >
      {isBusy ? (
        <Loader2 className="size-4 shrink-0 animate-spin motion-reduce:animate-none" aria-hidden strokeWidth={2} />
      ) : null}
      {children}
    </button>
  );
}
