"use client";

import { InfoTooltip } from "@/components/vr/InfoTooltip";
import { getGoogleLoginHref, isGoogleLoginUiEnabled } from "@/lib/google-login-public";
import { cn } from "@/lib/utils";

/** ID do cabeçalho acessível da região «e-mail» em formulários com Google (login/registo). */
export const VR_EMAIL_AUTH_HEADING_ID = "vr-email-auth-heading";

interface SocialLoginSectionProps {
  className?: string;
}

function GoogleDisabledCopy() {
  const enabled = isGoogleLoginUiEnabled();
  const href = getGoogleLoginHref();

  if (enabled && !href) {
    return (
      <div className="space-y-2">
        <p className="font-medium text-card-foreground">URL de início em falta</p>
        <p className="text-muted-foreground">
          Defina <code className="font-mono text-card-foreground">NEXT_PUBLIC_GOOGLE_LOGIN_URL</code> com a
          URL pública que inicia o fluxo Google no seu ambiente.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-2">
      <p className="font-medium text-card-foreground">Continuar com Google em breve</p>
      <p className="text-muted-foreground">
        Esta opção ficará disponível quando a infraestrutura de identidade estiver configurada para o método
        Google no seu ambiente VR Cloud.
      </p>
      <p className="text-muted-foreground">
        Ative definindo{" "}
        <code className="font-mono text-card-foreground">NEXT_PUBLIC_GOOGLE_LOGIN_ENABLED=true</code>
        {enabled ? null : (
          <>
            {" "}
            e, em seguida,{" "}
            <code className="font-mono text-card-foreground">NEXT_PUBLIC_GOOGLE_LOGIN_URL</code> com o endereço
            de início do fluxo.
          </>
        )}
      </p>
    </div>
  );
}

/**
 * Bloco “Continuar com Google” + divisor “ou e-mail”.
 * Sem integração ativa: botão desabilitado com tooltip explicativo (evita aparência de mock).
 */
export function SocialLoginSection({ className }: SocialLoginSectionProps) {
  const enabled = isGoogleLoginUiEnabled();
  const href = getGoogleLoginHref();
  const interactive = enabled && Boolean(href);

  return (
    <section
      className={cn("space-y-4", className)}
      aria-label="Início de sessão social"
    >
      <div className="flex flex-col gap-2">
        {interactive ?
          <a
            href={href!}
            className={cn(
              "inline-flex min-h-[2.75rem] w-full items-center justify-center gap-2 rounded-xl border border-border bg-card px-4 text-[15px] font-medium tracking-tight text-card-foreground shadow-[0_1px_3px_-1px_var(--shadow-card)]",
              "hover:border-input hover:bg-muted motion-reduce:transition-none transition-colors duration-150"
            )}
          >
            <GoogleGlyph className="size-5 shrink-0" aria-hidden />
            Continuar com Google
          </a>
        : <button
            type="button"
            disabled
            className="inline-flex min-h-[2.75rem] w-full cursor-not-allowed items-center justify-center gap-2 rounded-xl border border-dashed border-border bg-muted/30 px-4 text-[15px] font-medium text-muted-foreground opacity-85"
          >
            <GoogleGlyph className="size-5 shrink-0 opacity-80" aria-hidden />
            Continuar com Google
            <span className="sr-only">
              {enabled && !href
                ? "Indisponível: defina NEXT_PUBLIC_GOOGLE_LOGIN_URL"
                : "Indisponível até a integração ficar pronta"}
            </span>
          </button>
        }
        {!interactive ?
          <div className="flex justify-center">
            <InfoTooltip label="Por que o Google ainda não está disponível">
              <GoogleDisabledCopy />
            </InfoTooltip>
          </div>
        : null}
      </div>
      <div
        className="relative flex items-center justify-center gap-3 text-xs uppercase tracking-[0.12em] text-muted-foreground"
        role="group"
        aria-label="Ou continue com e-mail"
      >
        <span className="h-px flex-1 bg-border" aria-hidden />
        <span>Ou continue com e-mail</span>
        <span className="h-px flex-1 bg-border" aria-hidden />
      </div>
    </section>
  );
}

function GoogleGlyph({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden>
      <path
        fill="currentColor"
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
      />
      <path
        fill="currentColor"
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
        opacity="0.9"
      />
      <path
        fill="currentColor"
        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
        opacity="0.85"
      />
      <path
        fill="currentColor"
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
        opacity="0.95"
      />
    </svg>
  );
}
