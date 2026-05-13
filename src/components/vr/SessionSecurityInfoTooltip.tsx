"use client";

import { InfoTooltip } from "@/components/vr/InfoTooltip";
import { kratosPublic } from "@/lib/integrations/kratos";

/**
 * Explicação curta de segurança/sessão — sem expor jargão de produto interno no rótulo acessível.
 */
export function SessionSecurityInfoTooltip() {
  return (
    <InfoTooltip label="Como a VR Cloud protege este fluxo de acesso">
      <p className="font-medium text-card-foreground">Proteção da sua sessão</p>
      <p className="text-muted-foreground">
        Esta interface não armazena a sua senha. A confirmação de identidade ocorre através do
        serviço público de identidade associado à VR Cloud, em{" "}
        <span className="break-all font-mono text-[0.78rem] text-card-foreground">
          {kratosPublic.baseUrl}
        </span>
        .
      </p>
      <p className="text-muted-foreground">
        Em desenvolvimento, mantenha variáveis <code className="font-mono text-card-foreground">NEXT_PUBLIC_*</code>{" "}
        alinhadas aos hosts aprovados pelo seu time de operação.
      </p>
    </InfoTooltip>
  );
}
