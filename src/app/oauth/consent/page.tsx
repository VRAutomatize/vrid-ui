import Link from "next/link";
import { HydraConsentActionButtons } from "./consent-actions-client";
import { AuthShell } from "@/components/vr/AuthShell";
import { ConsentAppCard } from "@/components/vr/ConsentAppCard";
import { ConsentLegalDetails } from "@/components/vr/ConsentLegalDetails";
import { AuthCard } from "@/components/vr/AuthCard";
import { FlowExpiredState } from "@/components/vr/FlowExpiredState";
import { PermissionList, type PermissionItem } from "@/components/vr/PermissionList";
import { firstQuery } from "@/lib/next-search-params";
import { buildHydraConsentStubUrl } from "@/lib/integrations/hydra";
import { displayProductSentence } from "@/lib/display-product";
import { isAllowedRedirectUrl, isCrossOriginFromAccountUi } from "@/lib/safe-redirect";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Consentimento OAuth",
  description: "Autorização de permissões solicitadas pela aplicação VR Cloud.",
};

const demoPermissions: PermissionItem[] = [
  {
    id: "openid",
    label: "Confirmar a sua identidade na VR Cloud",
    description:
      "Permite ao aplicativo identificar você com segurança, sem conhecer ou armazenar sua senha.",
  },
  {
    id: "profile",
    label: "Ler informações básicas do perfil",
    description:
      "Nome, organizações e foto quando existirem — sempre apenas o estritamente necessário.",
  },
  {
    id: "email",
    label: "Ler o seu endereço de e-mail verificado",
    description: "Utilizado apenas para comunicações transacionais e recuperação oficial.",
  },
  {
    id: "offline",
    label: "Renovar autorização com segurança",
    description: "Mantém a sessão delegada válida entre visitas repetidas autorizadas por você.",
  },
];

export default async function OAuthConsentPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const qp = await searchParams;
  const consentChallenge = firstQuery(qp.consent_challenge);
  const clientId = firstQuery(qp.client_id);
  const clientName = firstQuery(qp.client_name) ?? "VR Flow (visualização prévia)";
  const comeback =
    firstQuery(qp.redirect_uri) ?? firstQuery(qp.return_to) ?? null;
  const product = displayProductSentence(firstQuery(qp.product));
  const trustedReturn =
    comeback && isAllowedRedirectUrl(comeback) ? comeback : null;
  const comebackBlocked = Boolean(comeback && !trustedReturn);

  const hydraHref = buildHydraConsentStubUrl({ consentChallenge });

  const primaryConsent =
    trustedReturn ?
      {
        label: `Retornar para ${product} com segurança`,
        href: trustedReturn,
        external: isCrossOriginFromAccountUi(trustedReturn),
      }
    : undefined;

  return (
    <AuthShell>
      <AuthCard
        headingId="oauth-consent-heading"
        title="Autorizar acesso"
        description="Revise o aplicativo e cada permissão, depois escolha Autorizar ou Recusar."
      >
        {!consentChallenge ?
          <FlowExpiredState
            headline="Este pedido não está mais válido aqui no navegador"
            description={
              <>
                Geralmente falta ou expira o código{" "}
                <code className="font-mono text-card-foreground">consent_challenge</code>. Abrindo de
                novo a partir do produto garante dados frescos mantidos só até você finalizar todas as
                etapas solicitadas.
              </>
            }
            primaryAction={primaryConsent}
            blockedExternalHint={
              comebackBlocked ?
                <>
                  Solicitamos retornos somente dentro dos domínios confiáveis deste projeto. Se precisa
                  voltar a <strong>{product}</strong>, inicie novo fluxo no aplicativo solicitante que
                  abriu esta janela.
                </>
              : undefined
            }
            secondaryActions={[
              {
                label: "Central de entrada VR Cloud",
                href: "/login",
              },
            ]}
          />
        : <div className="flex flex-col gap-5 lg:gap-6">
            <ConsentAppCard
              appName={clientName}
              originLabel={
                clientId ??
                "Detalhes de cliente aparecerão assim que esta etapa for conectada ao serviço OAuth público"
              }
            />

            <ConsentLegalDetails />

            <PermissionList
              numbered
              variant="dense"
              heading="Permissões (detalhes expandíveis)"
              items={demoPermissions}
            />

            <HydraConsentActionButtons consentChallenge={consentChallenge} />

            {hydraHref ?
              <details className="text-xs text-muted-foreground">
                <summary className="cursor-pointer font-medium text-card-foreground/90">
                  URLs técnicas (desenvolvimento)
                </summary>
                <p className="mt-3 break-all font-mono text-card-foreground">{hydraHref}</p>
              </details>
            : null}
            <p className="text-sm text-muted-foreground">
              Desistir antes de responder?{" "}
              <Link prefetch={false} className="font-medium text-card-foreground" href="/login">
                Ir para entrada da VR Cloud
              </Link>
              .
            </p>
          </div>
        }
      </AuthCard>
    </AuthShell>
  );
}
