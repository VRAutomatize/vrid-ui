import Link from "next/link";
import { AuthShell } from "@/components/vr/AuthShell";
import { FeedbackMessage } from "@/components/vr/FeedbackMessage";
import { AuthCard } from "@/components/vr/AuthCard";
import { FlowExpiredState } from "@/components/vr/FlowExpiredState";
import { primaryButtonVisual } from "@/components/vr/button-variants";
import { cn } from "@/lib/utils";
import { firstQuery } from "@/lib/next-search-params";
import { buildHydraLogoutStubUrl } from "@/lib/integrations/hydra";
import { displayProductSentence } from "@/lib/display-product";
import {
  isAllowedRedirectUrl,
  isCrossOriginFromAccountUi,
} from "@/lib/safe-redirect";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Encerrar sessão OAuth",
  description: "Fluxo público para encerrar autorizações delegadas.",
};

export default async function OAuthLogoutPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const qp = await searchParams;
  const logoutChallenge = firstQuery(qp.logout_challenge);
  const comeback =
    firstQuery(qp.post_logout_redirect_uri) ??
    firstQuery(qp.redirect_uri) ??
    firstQuery(qp.return_to);

  const prod = displayProductSentence(firstQuery(qp.product));

  const trustedReturn =
    comeback && isAllowedRedirectUrl(comeback) ? comeback : null;

  const comebackBlocked = Boolean(comeback && !trustedReturn);

  const primaryConsent =
    trustedReturn ?
      {
        label: `Concluir e voltar a ${prod}`,
        href: trustedReturn,
        external: isCrossOriginFromAccountUi(trustedReturn),
      }
    : undefined;

  const logoutUrl = buildHydraLogoutStubUrl({ logoutChallenge });

  const challengeSnippet =
    logoutChallenge ?
      logoutChallenge.length > 48
        ? `${logoutChallenge.slice(0, 48)}…`
        : logoutChallenge
    : null;

  return (
    <AuthShell>
      <AuthCard
        headingId="oauth-logout-heading"
        title="Encerrar autorizações delegadas"
        description={
          <>
            Quando esta camada estiver integrada ao serviço OAuth público você confirma aqui; caso contrário use
            o link oficial para concluir no servidor onde a sessão delegada existe.
          </>
        }
      >
        {!logoutChallenge ?
          <FlowExpiredState
            headline="Não há convite válido para encerrar sessão aqui agora"
            description={
              <>
                Normalmente aparece explicitamente um{" "}
                <code className="font-mono text-card-foreground">logout_challenge</code> seguro criado pelo
                serviço OAuth. Se veio até aqui navegando manualmente feche esta aba ou repita até o momento em que{" "}
                <strong>{prod}</strong> abrir esse passo pra você novamente.
              </>
            }
            primaryAction={primaryConsent}
            blockedExternalHint={
              comebackBlocked ?
                <>
                  Tentamos ler um redirect pós logout que não faz parte das origens aprovadas. Peça aos
                  operadores atualizarem NEXT_PUBLIC_ACCOUNT_UI_URL/NEXT_PUBLIC_TRUSTED_APP_ORIGINS ou só
                  conclua saindo do produto e abrindo de novo onde começou.
                </>
              : undefined
            }
            secondaryActions={[
              {
                label: "Entrar na VR Cloud",
                href: "/login",
              },
            ]}
          />
        : <div className="space-y-6">
            <FeedbackMessage variant="info" title="O que acontece neste fluxo">
              Esta página apenas prepara você para encerrar autorizações delegadas no servidor OAuth público da
              VR Cloud. Nenhum formulário será enviado automaticamente pelo Account UI até a integração
              estar ativa aqui — o próximo passo seguro é concluir no servidor OAuth público usando o botão oficial abaixo.
            </FeedbackMessage>

            {logoutUrl ?
              <FeedbackMessage variant="warning" title="Continuar encerramento no servidor OAuth público">
                <p className="text-[0.938rem] leading-relaxed">
                  Abrir o link oficial leva você ao formulário no domínio OAuth público da VR Cloud (nova
                  aba); confirme ali se deseja encerrar a sessão delegada deste fluxo.
                </p>
                <p className="mt-4">
                  <a
                    href={logoutUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cn(primaryButtonVisual, "w-full")}
                  >
                    Abrir página oficial de encerramento
                  </a>
                </p>
              </FeedbackMessage>
            : null}

            <FeedbackMessage variant="info" title="Preferir não abrir nova aba?">
              Feche este fluxo pelo produto solicitante ou retorne quando o app abrir esse passo de novo;
              até lá você também pode usar a{" "}
              <Link prefetch={false} className="font-medium text-card-foreground underline underline-offset-2" href="/login">
                página de entrada da VR Cloud
              </Link>
              .
            </FeedbackMessage>

            {challengeSnippet ?
              <details className="rounded-xl border border-border bg-muted/20 p-4 text-xs text-muted-foreground">
                <summary className="cursor-pointer font-medium text-card-foreground">
                  Detalhes para suporte TI
                </summary>
                <p className="mt-3 leading-relaxed text-muted-foreground">
                  Trecho seguro para identificar o fluxo no chamado (não cole em canais públicos):
                </p>
                <p className="mt-2 break-all font-mono text-[0.8rem] text-card-foreground">
                  logout_challenge … {challengeSnippet}
                </p>
              </details>
            : null}

            <details className="text-xs text-muted-foreground">
              <summary className="cursor-pointer font-medium text-card-foreground/90">
                URLs técnicas (desenvolvimento)
              </summary>
              <p className="mt-3 break-all font-mono text-[0.8rem] text-card-foreground">
                {logoutUrl ?? "(montagem da URL falhou)"}
              </p>
            </details>
          </div>
        }
      </AuthCard>
    </AuthShell>
  );
}
