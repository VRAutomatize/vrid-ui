import { Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

interface LoadingStateProps {
  /** Texto tranquilizador, sem urgência artificial */
  message?: string;
  className?: string;
}

export function LoadingState({
  message = "Carregando…",
  className,
}: LoadingStateProps) {
  return (
    <output
      className={cn(
        "flex flex-col items-center justify-center gap-4 rounded-xl border border-border bg-card px-10 py-12 text-muted-foreground shadow-inner",
        className
      )}
      aria-busy="true"
      aria-live="polite"
    >
      <Loader2 className="size-8 animate-spin motion-reduce:animate-none opacity-85" aria-hidden strokeWidth={1.5} />
      <p className="text-sm font-medium text-card-foreground">{message}</p>
    </output>
  );
}
