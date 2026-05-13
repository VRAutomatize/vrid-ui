"use client";

import { VrCloudBrand } from "@/components/vr/VrCloudBrand";
import { ThemeToggle } from "@/components/vr/ThemeToggle";
import { cn } from "@/lib/utils";
import Link from "next/link";
import type { ReactNode } from "react";

/** Âncora do skip link «Ir ao conteúdo» — manter alinhado ao `id` do `<main>`. */
export const AUTH_MAIN_CONTENT_ID = "vrcloud-main-content";

function focusMainContent(): void {
  const el = document.getElementById(AUTH_MAIN_CONTENT_ID);
  if (el instanceof HTMLElement) el.focus();
}

interface AuthShellProps {
  /** Conteúdo principal (cartão de formulário, fluxo OAuth, etc.) */
  children: ReactNode;
  /**
   * Contexto antes do formulário (ex.: ProductContextBadge).
   * Alias semântico: use `context` — `preamble` mantém compatibilidade.
   */
  context?: ReactNode;
  /** @deprecated Preferir `context` (mesmo conteúdo). */
  preamble?: ReactNode;
  /**
   * Substitui o rodapé legal padrão do shell.
   * Alias: `footerLegal` — `footer` mantém compatibilidade.
   */
  footerLegal?: ReactNode;
  /** @deprecated Preferir `footerLegal` quando for só o bloco legal alternativo. */
  footer?: ReactNode;
  className?: string;
}

/** Layout oficial mobile-first Conta VR Cloud — marca, contexto opcional antes do formulário. */
export function AuthShell({
  children,
  preamble,
  context,
  footer,
  footerLegal,
  className,
}: AuthShellProps) {
  const contextNode = context ?? preamble;
  const footerNode = footerLegal ?? footer;

  return (
    <div
      className={cn(
        "relative flex flex-1 flex-col bg-background vr-auth-root vr-auth-surface",
        className
      )}
    >
      <a
        href={`#${AUTH_MAIN_CONTENT_ID}`}
        onClick={() => {
          queueMicrotask(() => {
            requestAnimationFrame(() => focusMainContent());
          });
        }}
        className={cn(
          "sr-only focus-visible:not-sr-only focus-visible:absolute focus-visible:left-4 focus-visible:top-4 focus-visible:z-[200]",
          "focus-visible:rounded-md focus-visible:bg-primary focus-visible:px-4 focus-visible:py-2",
          "focus-visible:text-sm focus-visible:font-medium focus-visible:text-primary-foreground focus-visible:shadow-lg",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
        )}
      >
        Ir ao conteúdo principal
      </a>
      <header className="border-b border-border/80 bg-background/90 backdrop-blur-sm supports-[backdrop-filter]:bg-background/70">
        <div className="mx-auto flex max-w-xl flex-col gap-5 px-4 py-7 sm:px-6 lg:max-w-none lg:px-14 lg:py-9">
          <div className="flex items-center justify-between gap-8">
            <div className="flex min-w-0 flex-col gap-1">
              <p className="text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                Conta VR Cloud
              </p>
              <VrCloudBrand />
            </div>
            <ThemeToggle variant="icon" />
          </div>
        </div>
      </header>
      <main
        id={AUTH_MAIN_CONTENT_ID}
        tabIndex={-1}
        className="mx-auto flex w-full max-w-xl flex-1 flex-col px-4 py-12 outline-none focus-visible:ring-2 focus-visible:ring-ring/40 sm:px-6 lg:max-w-xl lg:px-0 xl:py-14"
      >
        {contextNode ? <div className="mb-9 space-y-5">{contextNode}</div> : null}
        {children}
        {footerNode ?? (
          <p className="mt-16 text-center text-xs leading-relaxed text-muted-foreground">
            Infraestrutura VR Cloud ·{" "}
            <Link prefetch={false} className="hover:text-card-foreground" href="https://id.vrcloud.app">
              serviço de identidade público
            </Link>
            {" "}
            ·{" "}
            <Link prefetch={false} className="hover:text-card-foreground" href="https://oauth.vrcloud.app">
              OAuth público
            </Link>
          </p>
        )}
      </main>
    </div>
  );
}
