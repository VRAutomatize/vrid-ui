"use client";

import { cn } from "@/lib/utils";
import { Eye, EyeOff } from "lucide-react";
import type { InputHTMLAttributes } from "react";
import { forwardRef, useId, useState } from "react";

interface SecureInputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  errorMessage?: string;
  helperText?: string;
}

export const SecureInput = forwardRef<HTMLInputElement, SecureInputProps>(
  function SecureInput(
    { label, id, errorMessage, helperText, className, type = "text", ...rest },
    ref
  ) {
    const autoId = useId();
    const fieldId =
      id ?? rest.name ?? `vr-field-${label.replace(/\s+/g, "-")}-${autoId}`;
    const errId = errorMessage ? `${fieldId}-error` : undefined;
    const hintId = helperText && !errorMessage ? `${fieldId}-hint` : undefined;
    const describedBy = [hintId, errId].filter(Boolean).join(" ") || undefined;

    const [revealed, setRevealed] = useState(false);
    const isPassword = type === "password";
    const inputType = isPassword && revealed ? "text" : type;

    return (
      <div className="flex flex-col gap-2">
        <label htmlFor={fieldId} className="text-sm font-medium text-card-foreground">
          {label}
        </label>
        <div className="relative">
          <input
            ref={ref}
            id={fieldId}
            type={inputType}
            aria-invalid={errorMessage ? true : undefined}
            aria-describedby={describedBy}
            className={cn(
              "h-11 w-full rounded-lg border bg-card py-2 text-[15px] text-card-foreground shadow-inner shadow-black/5 outline-none placeholder:text-muted-foreground",
              isPassword ? "pl-3.5 pr-11" : "px-3.5",
              "transition-[color,border-color,box-shadow] duration-150 motion-reduce:transition-none",
              errorMessage
                ? "border-destructive ring-2 ring-destructive/15"
                : "border-border focus-visible:border-transparent focus-visible:ring-2 focus-visible:ring-ring",
              rest.disabled ? "cursor-not-allowed opacity-60" : "",
              className
            )}
            {...rest}
          />
          {isPassword ? (
            <button
              type="button"
              className={cn(
                "absolute right-1.5 top-1/2 flex size-8 -translate-y-1/2 items-center justify-center rounded-md",
                "text-muted-foreground outline-none hover:text-card-foreground",
                "focus-visible:ring-2 focus-visible:ring-ring"
              )}
              aria-label={revealed ? "Ocultar senha" : "Mostrar senha"}
              aria-pressed={revealed}
              disabled={rest.disabled}
              onClick={() => setRevealed((v) => !v)}
            >
              {revealed ? (
                <EyeOff className="size-[1.125rem]" strokeWidth={1.75} aria-hidden />
              ) : (
                <Eye className="size-[1.125rem]" strokeWidth={1.75} aria-hidden />
              )}
            </button>
          ) : null}
        </div>
        {helperText && !errorMessage ? (
          <p id={hintId} className="text-xs text-muted-foreground">
            {helperText}
          </p>
        ) : null}
        {errorMessage ? (
          <p id={errId} className="text-sm text-destructive" role="alert">
            {errorMessage}
          </p>
        ) : null}
      </div>
    );
  }
);
