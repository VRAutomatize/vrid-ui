import { FormCard, type FormCardProps } from "@/components/vr/FormCard";

/** Alias semântico para cartões dentro do fluxo Conta VR Cloud. */
export function AuthCard(props: Omit<FormCardProps, "variant">) {
  return <FormCard variant="auth" {...props} />;
}
