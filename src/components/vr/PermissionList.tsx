/**
 * Lista de escopos / permissões antes do usuário conceder OAuth.
 */
import { CircleCheckBig } from "lucide-react";

export interface PermissionItem {
  id: string;
  label: string;
  description?: string;
}

interface PermissionListProps {
  heading?: string;
  items: PermissionItem[];
  /** Descrições longas em bloco recolhível. */
  variant?: "default" | "dense";
  numbered?: boolean;
}

export function PermissionList({
  heading = "Permissões que você está concedendo",
  items,
  variant = "default",
  numbered = false,
}: PermissionListProps) {
  const isDense = variant === "dense";

  if (items.length === 0) {
    return null;
  }

  return (
    <section className="space-y-3" aria-label="Lista de permissões">
      <h2 className="text-[0.938rem] font-medium text-card-foreground">{heading}</h2>
      <ol className="list-none space-y-2">
        {items.map((item, idx) => {
          const n = numbered ? `${idx + 1} · ` : "";
          return (
            <li
              key={item.id}
              className="flex gap-3 rounded-xl border border-border bg-muted/35 px-3 py-3 text-muted-foreground sm:px-4 sm:py-3.5"
            >
              <CircleCheckBig
                className="mt-px size-[1.055rem] shrink-0 text-primary"
                aria-hidden
                strokeWidth={1.75}
              />
              <span className="min-w-0 flex-1 space-y-1.5">
                <span className="block text-[0.938rem] font-medium text-card-foreground">
                  <span aria-hidden>{n}</span>
                  {item.label}
                </span>
                {!item.description ? null : isDense ? (
                  <details className="rounded-md border border-border/60 bg-card/35 px-2 py-1.5">
                    <summary className="cursor-pointer text-xs font-medium text-card-foreground">
                      Ver detalhes
                    </summary>
                    <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                      {item.description}
                    </p>
                  </details>
                ) : (
                  <span className="block text-sm leading-relaxed">{item.description}</span>
                )}
              </span>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
