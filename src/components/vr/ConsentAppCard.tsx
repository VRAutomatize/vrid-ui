import { AppWindow } from "lucide-react";

interface ConsentAppCardProps {
  appName: string;
  /** Origem solicitante exibível (client_id, hostname, produto VR Cloud) */
  originLabel?: string | null;
}

/**
 * Cartão de contexto OAuth: cliente confiável em evidência antes da lista de permissões.
 */
export function ConsentAppCard({ appName, originLabel }: ConsentAppCardProps) {
  return (
    <div className="flex gap-4 rounded-2xl border border-border bg-card p-6 shadow-[0_14px_40px_-36px_var(--shadow-card)]">
      <span
        className="flex size-14 shrink-0 items-center justify-center rounded-xl bg-muted text-muted-foreground"
        aria-hidden
      >
        <AppWindow className="size-7 opacity-95" strokeWidth={1.5} />
      </span>
      <div className="min-w-0 space-y-1">
        <p className="text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">
          Solicitando acesso
        </p>
        <p className="truncate text-xl font-semibold tracking-tight text-card-foreground">
          {appName}
        </p>
        {originLabel ? (
          <p className="font-mono text-xs text-muted-foreground break-all">{originLabel}</p>
        ) : (
          <p className="text-sm text-muted-foreground">
            Detalhes de origem serão confirmados assim que este fluxo for conectado ao serviço OAuth público.
          </p>
        )}
      </div>
    </div>
  );
}
