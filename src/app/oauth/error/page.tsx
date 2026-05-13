import Link from "next/link";
import { AuthShell } from "@/components/vr/AuthShell";
import { FeedbackMessage } from "@/components/vr/FeedbackMessage";
import { AuthCard } from "@/components/vr/AuthCard";
import { firstQuery } from "@/lib/next-search-params";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "OAuth — erro no fluxo",
  description: "Fluxo OAuth interrompido; orientações de retorno VR Cloud.",
};

const DESCRIPTION_PREVIEW_CHARS = 300;

export default async function OAuthErrorPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const qp = await searchParams;
  const rawDescription = firstQuery(qp.error_description);
  const errorDescription = rawDescription ?? null;
  const errorCode = firstQuery(qp.error);
  const state = firstQuery(qp.state);

  const fallback =
    "Não foi possível concluir a autorização. Geralmente basta iniciar de novo pelo aplicativo onde você clicou para entrar.";
  const isLongDesc =
    errorDescription !== null &&
    errorDescription.length > DESCRIPTION_PREVIEW_CHARS;
  const userSummaryPreview =
    errorDescription && isLongDesc
      ? `${errorDescription.slice(0, DESCRIPTION_PREVIEW_CHARS).trim()}…`
      : (errorDescription ?? fallback);

  return (
    <AuthShell>
      <AuthCard
        headingId="oauth-error-heading"
        title="Autorização interrompida"
        description="Algo impediu este fluxo de seguir até o consentimento. Na maioria dos casos você pode tentar novamente pelo produto solicitante sem risco para a conta."
      >
        <div className="space-y-5">
          <FeedbackMessage variant="destructive" title="O que fazer agora">
            <p className="text-[0.938rem] leading-relaxed">{userSummaryPreview}</p>
            {errorDescription && isLongDesc ?
              <details className="mt-3 rounded-lg border border-border/80 bg-muted/25 p-3 text-[0.9rem] text-muted-foreground">
                <summary className="cursor-pointer font-medium text-card-foreground">
                  Ver mensagem completa
                </summary>
                <p className="mt-3 max-h-[min(24rem,50vh)] overflow-y-auto whitespace-pre-wrap break-words text-card-foreground">
                  {errorDescription}
                </p>
              </details>
            : null}
            <p className="mt-3 text-[0.938rem] leading-relaxed text-muted-foreground">
              Para apresentar chamado ao suporte ou administrador da organização, abra{" "}
              <strong className="text-card-foreground">«Detalhes para suporte TI»</strong> abaixo e
              encaminhe código e texto exibidos.
            </p>
          </FeedbackMessage>

          <details className="rounded-xl border border-border bg-muted/20 p-4 text-sm">
            <summary className="cursor-pointer font-medium text-card-foreground">
              Detalhes para suporte TI
            </summary>
            <dl className="mt-4 grid gap-3 text-[0.9rem]">
              <div>
                <dt className="text-xs uppercase tracking-wide text-muted-foreground">
                  Código de erro
                </dt>
                <dd className="font-mono text-card-foreground">
                  {errorCode ?? "(não informado na URL)"}
                </dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-wide text-muted-foreground">State</dt>
                <dd className="break-all font-mono text-muted-foreground">
                  {state ?? "(não recebido — verifique o cliente OAuth configurado)"}
                </dd>
              </div>
            </dl>
          </details>

          <FeedbackMessage variant="info" title="Relatório automatizado">
            Integração futura vai permitir abrir relatório já preenchido; por enquanto use os detalhes
            acima no chamado ao time responsável pela aplicação.
          </FeedbackMessage>

          <p className="text-sm text-muted-foreground">
            Ou acesse diretamente a{" "}
            <Link prefetch={false} className="font-medium text-card-foreground" href="/login">
              página de entrada da VR Cloud
            </Link>{" "}
            e inicie novo fluxo a partir daí.
          </p>
        </div>
      </AuthCard>
    </AuthShell>
  );
}
