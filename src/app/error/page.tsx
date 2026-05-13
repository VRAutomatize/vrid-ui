import Link from "next/link";
import { AuthShell } from "@/components/vr/AuthShell";
import { FeedbackMessage } from "@/components/vr/FeedbackMessage";
import { AuthCard } from "@/components/vr/AuthCard";
import {
  primaryButtonVisual,
  secondaryButtonVisual,
} from "@/components/vr/button-variants";
import { cn } from "@/lib/utils";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Erro no fluxo",
  description: "Orientação para recuperar o fluxo de identidade VR Cloud.",
};

export default function ErrorPage() {
  return (
    <AuthShell>
      <AuthCard
        headingId="error-heading"
        title="Algo não saiu como esperado"
        description="Não se preocupe — nada indica comprometimento da sua sessão. Geralmente é uma instabilidade temporária ou um parâmetro de fluxo que expirou."
      >
        <FeedbackMessage variant="destructive" title="O que fazer agora">
          Volte ao app VR Cloud onde você iniciou e tente novamente. Se o problema persistir, abra um
          chamado com o administrador da sua organização informando o horário aproximado do incidente.
        </FeedbackMessage>
        <div className="flex flex-wrap gap-3">
          <Link
            prefetch={false}
            href="/login"
            className={cn(primaryButtonVisual, "flex-1 min-w-[10rem]")}
          >
            Entrar na VR Cloud
          </Link>
          <Link
            prefetch={false}
            href="/settings"
            className={cn(secondaryButtonVisual, "flex-1 min-w-[10rem]")}
          >
            Preferências de conta
          </Link>
        </div>
      </AuthCard>
    </AuthShell>
  );
}
