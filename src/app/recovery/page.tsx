import Link from "next/link";
import { RecoveryForm } from "@/app/recovery/recovery-form";
import { AuthShell } from "@/components/vr/AuthShell";
import { AuthCard } from "@/components/vr/AuthCard";
import { SessionSecurityInfoTooltip } from "@/components/vr/SessionSecurityInfoTooltip";
import { kratosPublic } from "@/lib/integrations/kratos";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Recuperar acesso",
  description: "Solicitar redefinição de senha da conta VR Cloud.",
};

export default function RecoveryPage() {
  return (
    <AuthShell>
      <AuthCard
        headingId="recovery-form-heading"
        title="Recuperar acesso"
        headingAdornment={<SessionSecurityInfoTooltip />}
        footer={
          <span className="text-[0.938rem] text-muted-foreground">
            <Link prefetch={false} className="font-medium text-card-foreground" href="/login">
              Voltar para entrar
            </Link>
          </span>
        }
      >
        <RecoveryForm />
        <details className="group mt-8 text-xs text-muted-foreground">
          <summary className="cursor-pointer font-medium text-card-foreground/90">
            URLs técnicas (desenvolvimento)
          </summary>
          <p className="mt-3 break-all font-mono text-card-foreground">
            {kratosPublic.recoveryFlowPath}
          </p>
        </details>
      </AuthCard>
    </AuthShell>
  );
}
