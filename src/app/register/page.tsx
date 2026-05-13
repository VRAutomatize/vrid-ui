import Link from "next/link";
import { RegisterForm } from "@/app/register/register-form";
import { AuthShell } from "@/components/vr/AuthShell";
import { AuthCard } from "@/components/vr/AuthCard";
import { ProductContextBadge } from "@/components/vr/ProductContextBadge";
import { SessionSecurityInfoTooltip } from "@/components/vr/SessionSecurityInfoTooltip";
import { firstQuery } from "@/lib/next-search-params";
import { kratosPublic } from "@/lib/integrations/kratos";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Criar conta",
  description: "Criar conta VR Cloud no serviço público de identidade.",
};

export default async function RegisterPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const qp = await searchParams;
  const productName = firstQuery(qp.product);

  return (
    <AuthShell
      preamble={<ProductContextBadge productName={productName} />}
    >
      <AuthCard
        headingId="register-form-heading"
        title="Criar conta VR Cloud"
        headingAdornment={<SessionSecurityInfoTooltip />}
        footer={
          <span className="text-[0.938rem] text-muted-foreground">
            Já tem conta VR Cloud?{" "}
            <Link prefetch={false} className="font-medium text-card-foreground" href="/login">
              Entrar
            </Link>
          </span>
        }
      >
        <RegisterForm productRaw={productName} />
        <details className="group mt-8 text-xs text-muted-foreground">
          <summary className="cursor-pointer font-medium text-card-foreground/90">
            URLs técnicas (desenvolvimento)
          </summary>
          <p className="mt-3 break-all font-mono text-card-foreground">
            {kratosPublic.registrationFlowPath}
          </p>
        </details>
      </AuthCard>
    </AuthShell>
  );
}
