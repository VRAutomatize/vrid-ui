"use client";

import { useThemePreference } from "@/components/providers/theme-preference-provider";
import { Moon, Sun, SunMoon } from "lucide-react";

/**
 * Toggle compacto: ciclo system → light → dark (persistência `vrcloud.theme`).
 */
export function ThemeToggle({
  variant = "icon",
}: {
  variant?: "icon" | "icon-label";
}) {
  const { preference, setPreference } = useThemePreference();

  function cycle(): void {
    const order = ["system", "light", "dark"] as const;
    const i = order.indexOf(preference);
    setPreference(order[(i + 1) % order.length]);
  }

  const label =
    preference === "system"
      ? "Seguir tema do sistema"
      : preference === "light"
        ? "Tema claro"
        : "Tema escuro";

  const Icon =
    preference === "system"
      ? SunMoon
      : preference === "light"
        ? Sun
        : Moon;

  return (
    <button
      type="button"
      onClick={() => cycle()}
      className="inline-flex h-11 min-w-[2.75rem] items-center justify-center gap-2 rounded-lg border border-border bg-card px-3 text-muted-foreground shadow-[0_1px_3px_-1px_var(--shadow-card)] hover:border-input hover:bg-muted hover:text-foreground motion-reduce:transition-none transition-colors duration-150"
      title={label}
      aria-label={`Tema: ${label}. Clique para alternar`}
    >
      <Icon className="size-[1.125rem] shrink-0" strokeWidth={1.85} aria-hidden />
      {variant === "icon-label" && (
        <span className="hidden text-xs font-medium sm:inline">{label}</span>
      )}
    </button>
  );
}
