import Link from "next/link";
import { OAuthLoginChallengeBody } from "./oauth-login-challenge-client";
import { AuthShell } from "@/components/vr/AuthShell";
import { FeedbackMessage } from "@/components/vr/FeedbackMessage";
import { AuthCard } from "@/components/vr/AuthCard";
import { FlowExpiredState } from "@/components/vr/FlowExpiredState";
import { firstQuery } from "@/lib/next-search-params";
import { hydraPublic } from "@/lib/integrations/hydra";
import { displayProductSentence } from "@/lib/display-product";
import {
  isAllowedRedirectUrl,
  isCrossOriginFromAccountUi,
} from "@/lib/safe-redirect";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "OAuth login",
  description: "Fluxo de login autorizado pela camada OAuth pública VR Cloud.",
};

export default async function OAuthLoginRoutePage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const qp = await searchParams;
  const loginChallenge = firstQuery(qp.login_challenge);
  const comeback =
    firstQuery(qp.redirect_uri) ?? firstQuery(qp.return_to) ?? null;
  const prod = displayProductSentence(firstQuery(qp.product));

  const trustedReturn =
    comeback && isAllowedRedirectUrl(comeback) ? comeback : null;

  const comebackBlocked = Boolean(comeback && !trustedReturn);

  const primaryConsent =
    trustedReturn ?
      {
        label: `Continuar fluxo seguro (${prod})`,
        href: trustedReturn,
        external: isCrossOriginFromAccountUi(trustedReturn),
      }
    : undefined;

  return (
    <AuthShell>
      <AuthCard
        headingId="oauth-login-heading"
        title="Fluxo OAuth"
        description={
          <>
            Próximo passo: garantir uma solicitação ativa iniciada pelo app que te enviou até aqui. Os
            passos seguintes usam apenas o serviço OAuth público em{" "}
            <span className="font-mono text-[0.8rem] text-card-foreground">oauth.vrcloud.app</span>.
          </>
        }
      >
        {!loginChallenge ?
          <FlowExpiredState
            headline="Nenhum desafio de login público aparece neste endereço"
            description={
              <>
                Esperávamos o parâmetro{" "}
                <code className="font-mono text-card-foreground">login_challenge</code> válido.
                Prefira sempre abrir esse passo clicando dentro de{" "}
                <strong>{prod}</strong> para que o servidor consiga iniciar novo fluxo.
              </>
            }
            primaryAction={primaryConsent}
            blockedExternalHint={
              comebackBlocked ?
                <>
                  O aplicativo transmitiu uma URL que não faz parte das origens autorizadas deste projeto.
                  Fale com a equipe de operação antes de repetir esse retorno automatizado ou inicie novo
                  login diretamente dentro do produto.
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
        : <OAuthLoginChallengeBody
            challengePreview={
              <FeedbackMessage variant="success" title="Fluxo válido identificado temporariamente">
                Desafio ativo até concluíremos integração ao fluxo OAuth público (
                <code className="font-mono break-all text-card-foreground">{loginChallenge}</code>
                ).
              </FeedbackMessage>
            }
          >
            <div className="flex flex-wrap gap-3">
              <Link
                prefetch={false}
                href="/oauth/consent?consent_challenge=demo-preview"
                className="text-sm font-medium text-card-foreground underline decoration-border underline-offset-4"
              >
                Visualizar layout de consentimento (pré-visualização)
              </Link>
            </div>
          </OAuthLoginChallengeBody>
        }

        <details className="group mt-8 text-xs text-muted-foreground">
          <summary className="cursor-pointer font-medium text-card-foreground/90">
            Informação apenas para admins técnicos
          </summary>
          <p className="mt-3 break-all font-mono text-card-foreground">{hydraPublic.baseUrl}</p>
        </details>
      </AuthCard>
    </AuthShell>
  );
}
