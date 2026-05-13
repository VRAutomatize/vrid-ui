import { cn } from "@/lib/utils";

/** Jurídico/informativo colapsável — vem antes da lista longa de permissões. */
export function ConsentLegalDetails({ className }: { className?: string }) {
  return (
    <details
      className={cn(
        "rounded-xl border border-border/80 bg-muted/20 p-4 text-muted-foreground",
        "[& summary]:outline-none [& summary:focus-visible]:ring-2 [& summary:focus-visible]:ring-ring [& summary:focus-visible]:ring-offset-2 [& summary:focus-visible]:ring-offset-background [& summary]:rounded-md",
        className
      )}
    >
      <summary className="cursor-pointer text-sm font-semibold text-card-foreground">
        Saiba mais sobre esta autorização
      </summary>
      <div className="mt-4 space-y-3 text-[0.9rem] leading-relaxed [&_strong]:font-medium [&_strong]:text-card-foreground">
        <p>
          Ao autorizar você permite apenas que o aplicativo listado nesta página utilize as permissões que
          escolher. O escopo sempre fica restrito ao que aparece nos itens abaixo — não estende a outros
          usos nem a dados não descritos ali.
        </p>
        <p>
          Quando este fluxo estiver ligado aos servidores públicos configurados pela VR Cloud, você poderá{" "}
          <strong>revogar este acesso pelas suas preferências de conta</strong> assim que esse recurso
          estiver disponível aqui ou no produto de origem.
        </p>
        <p>
          A confirmação definitiva ficará válida apenas quando esta etapa estiver ligada ao servidor OAuth
          público configurado pela <strong>VR Cloud</strong>.
        </p>
      </div>
    </details>
  );
}
