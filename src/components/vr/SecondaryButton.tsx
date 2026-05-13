"use client";

import { cn } from "@/lib/utils";
import { secondaryButtonVisual } from "@/components/vr/button-variants";
import type { ButtonHTMLAttributes, ReactNode } from "react";

interface SecondaryButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
}

export function SecondaryButton({
  className,
  children,
  ...props
}: SecondaryButtonProps) {
  return (
    <button
      {...props}
      className={cn(
        secondaryButtonVisual,
        "disabled:pointer-events-none disabled:opacity-50",
        className
      )}
    >
      {children}
    </button>
  );
}
