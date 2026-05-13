import Link from "next/link";
import { LoginForm } from "@/app/login/login-form";
import { AuthShell } from "@/components/vr/AuthShell";
import { firstQuery } from "@/lib/next-search-params";
import { AuthCard } from "@/components/vr/AuthCard";
import { ProductContextBadge } from "@/components/vr/ProductContextBadge";
import { SessionSecurityInfoTooltip } from "@/components/vr/SessionSecurityInfoTooltip";
import { FeedbackMessage } from "@/components/vr/FeedbackMessage";
import { kratosPublic } from "@/lib/integrations/kratos";
import { isAllowedRedirectUrl } from "@/lib/safe-redirect";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Entrar",
  description: "Entrar na conta VR Cloud com segurança.",
};

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const qp = await searchParams;
  const productName = firstQuery(qp.product);
  const returnRaw = firstQuery(qp.return_to);
  const allowedReturnHref =
    returnRaw && isAllowedRedirectUrl(returnRaw) ? returnRaw : null;

  const returnBlocked = Boolean(returnRaw) && !allowedReturnHref;

  return (
    <AuthShell
      preamble={
        <ProductContextBadge productName={productName} />
      }
    >
      <AuthCard
        headingId="login-form-heading"
        title="Entrar"
        headingAdornment={<SessionSecurityInfoTooltip />}
        footer={
          <p className="text-[0.938rem] leading-relaxed text-muted-foreground">
            Ainda não possui conta?{" "}
            <Link prefetch={false} className="font-medium text-card-foreground" href="/register">
              Registrar
            </Link>{" "}
            ·{" "}
            <Link prefetch={false} href="/recovery">
              Esqueci minha senha
            </Link>
          </p>
        }
      >
        {returnBlocked ? (
          <FeedbackMessage variant="warning" title="Retorno indicado não pôde ser validado aqui">
            O parâmetro de retorno recebido não corresponde a domínios confiáveis listados neste
            projeto (consulte operators VR Cloud sobre{" "}
            <code className="font-mono">NEXT_PUBLIC_ACCOUNT_UI_URL</code> e{" "}
            <code className="font-mono">NEXT_PUBLIC_TRUSTED_APP_ORIGINS</code>). Você pode entrar na
            mesma conta e voltar pelo produto iniciando novo fluxo.
          </FeedbackMessage>
        ) : null}
        <LoginForm allowedReturnHref={allowedReturnHref} productRaw={productName} />
        <details className="group mt-8 text-xs text-muted-foreground">
          <summary className="cursor-pointer font-medium text-card-foreground/90">
            URLs técnicas (desenvolvimento)
          </summary>
          <p className="mt-3 break-all font-mono text-card-foreground">{kratosPublic.loginFlowPath}</p>
        </details>
      </AuthCard>
    </AuthShell>
  );
}
