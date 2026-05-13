import Link from "next/link";
import { VerificationForm } from "@/app/verification/verification-form";
import { AuthShell } from "@/components/vr/AuthShell";
import { AuthCard } from "@/components/vr/AuthCard";
import { SessionSecurityInfoTooltip } from "@/components/vr/SessionSecurityInfoTooltip";
import { kratosPublic } from "@/lib/integrations/kratos";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Verificar e-mail",
  description: "Confirmar código de verificação do e-mail da conta VR Cloud.",
};

export default function VerificationPage() {
  return (
    <AuthShell>
      <AuthCard
        headingId="verification-form-heading"
        title="Confirmar e-mail"
        headingAdornment={<SessionSecurityInfoTooltip />}
        footer={
          <span className="text-[0.938rem] text-muted-foreground">
            <Link prefetch={false} className="font-medium text-card-foreground" href="/login">
              Entrar na VR Cloud
            </Link>
          </span>
        }
      >
        <VerificationForm />
        <details className="group mt-8 text-xs text-muted-foreground">
          <summary className="cursor-pointer font-medium text-card-foreground/90">
            URLs técnicas (desenvolvimento)
          </summary>
          <p className="mt-3 break-all font-mono text-card-foreground">
            {kratosPublic.verificationFlowPath}
          </p>
        </details>
      </AuthCard>
    </AuthShell>
  );
}
