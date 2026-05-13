import Link from "next/link";
import { AuthShell } from "@/components/vr/AuthShell";
import { FeedbackMessage } from "@/components/vr/FeedbackMessage";
import { AuthCard } from "@/components/vr/AuthCard";
import { kratosPublic } from "@/lib/integrations/kratos";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Preferências",
  description: "Conta e preferências VR Cloud neste navegador.",
};

export default function SettingsPage() {
  return (
    <AuthShell>
      <AuthCard
        headingId="settings-heading"
        title="Conta e preferências"
        description="Preferências locais e atalhos públicos alinhados aos produtos VR Cloud (Flow, Docs, Dot e demais)."
      >
        <section className="space-y-4">
          <FeedbackMessage variant="success" title="Persistência atual">
            Preferências de tema ficam neste navegador pela chave{" "}
            <code className="font-mono text-card-foreground">vrcloud.theme</code> — altere pelo ícone no
            canto superior ao lado da marca VR Cloud (cicla sistema, claro e escuro).
          </FeedbackMessage>

          <FeedbackMessage variant="info" title="Em breve: sincronizar com a sua conta">
            Ações como &quot;sincronizar tema na conta&quot; aparecerão quando esta UI estiver ligada ao
            serviço de identidade. Enquanto isso use o painel público de preferências abrindo o link oficial
            abaixo.
          </FeedbackMessage>

          <p className="text-sm leading-relaxed text-muted-foreground">
            <Link
              prefetch={false}
              href={kratosPublic.settingsPath}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-card-foreground underline-offset-4 hover:underline"
            >
              Abrir preferências no serviço público de identidade
            </Link>
            {" "}
            <span className="block mt-2 break-all font-mono text-xs text-muted-foreground">
              {kratosPublic.settingsPath}
            </span>
          </p>

          <FeedbackMessage variant="warning" title="Sobre o painel completo">
            Recursos administrativos avançados permanecem fora desta conta UI; desenvolvedores continuam
            usando o domínio público já documentado pela VR Cloud quando necessário.
          </FeedbackMessage>
        </section>
        <nav className="mt-10 border-t border-border pt-8">
          <Link prefetch={false} className="text-sm font-medium text-card-foreground" href="/login">
            Voltar para entrada da VR Cloud
          </Link>
        </nav>
      </AuthCard>
    </AuthShell>
  );
}
