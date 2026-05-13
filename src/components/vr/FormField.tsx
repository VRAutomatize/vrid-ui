"use client";

import { SecureInput } from "@/components/vr/SecureInput";
import { forwardRef, type ComponentPropsWithRef } from "react";

/** Wrapper semântico em torno de `SecureInput` (campos de texto / e-mail). */
export const FormField = SecureInput;

export type PasswordFieldProps = Omit<
  ComponentPropsWithRef<typeof SecureInput>,
  "type"
>;

/** Campo de senha com `type="password"` e mesma API de `SecureInput`. */
export const PasswordField = forwardRef<HTMLInputElement, PasswordFieldProps>(
  function PasswordField(props, ref) {
    return <SecureInput ref={ref} type="password" {...props} />;
  }
);

PasswordField.displayName = "PasswordField";
