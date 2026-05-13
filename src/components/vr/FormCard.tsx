import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

export type FormCardVariant = "default" | "auth";

export interface FormCardProps {
  title: string;
  description?: ReactNode;
  /** Conteúdo ao lado do título (ex.: ícone de informação com tooltip). */
  headingAdornment?: ReactNode;
  children: ReactNode;
  footer?: ReactNode;
  className?: string;
  /** Evita IDs duplicados quando há vários FormCards na mesma página. */
  headingId?: string;
  /** Superfície de autenticação: tipografia e sombra mais contidas (plano §2.1 / §4.5). */
  variant?: FormCardVariant;
}

export function FormCard({
  title,
  description,
  headingAdornment,
  children,
  footer,
  className,
  headingId = "form-card-heading",
  variant = "default",
}: FormCardProps) {
  const isAuth = variant === "auth";

  return (
    <section
      style={
        isAuth ?
          {
            borderRadius: "var(--auth-card-radius)",
            boxShadow: "var(--auth-card-shadow)",
          }
        : undefined
      }
      className={cn(
        "border border-border bg-card",
        isAuth ? "p-7 sm:p-9" : "rounded-2xl p-8 shadow-[0_14px_40px_-32px_var(--shadow-card)]",
        className
      )}
      aria-labelledby={headingId}
    >
      <header className={cn("space-y-2", isAuth ? "pb-7 sm:pb-8" : "pb-8")}>
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
          <h1
            id={headingId}
            className={cn(
              "min-w-0 flex-1 font-semibold tracking-tight text-card-foreground",
              isAuth ?
                "text-xl sm:text-[1.375rem] sm:leading-snug"
              : "text-2xl"
            )}
          >
            {title}
          </h1>
          {headingAdornment ? (
            <div className="shrink-0">{headingAdornment}</div>
          ) : null}
        </div>
        {description ? (
          <div className="max-w-xl text-[0.938rem] leading-relaxed text-muted-foreground">
            {description}
          </div>
        ) : null}
      </header>
      <div className="space-y-6">{children}</div>
      {footer ? <footer className="mt-8 border-t border-border pt-8">{footer}</footer> : null}
    </section>
  );
}
