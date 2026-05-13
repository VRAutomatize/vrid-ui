/** Classes compartilhadas quando um `<Link>` deve parecer PrimaryButton ou SecondaryButton. */
export const primaryButtonVisual =
  "inline-flex min-h-[2.75rem] w-full items-center justify-center gap-2 rounded-lg px-4 text-[15px] font-medium tracking-tight bg-primary text-primary-foreground shadow-[inset_0_-1px_0_rgb(28_28_28/0.22)] motion-reduce:transition-none transition-[transform,opacity,box-shadow] duration-150 hover:brightness-105 active:translate-y-[0.5px]";

export const secondaryButtonVisual =
  "inline-flex min-h-[2.75rem] w-full items-center justify-center gap-2 rounded-lg border border-border bg-card px-4 text-[15px] font-medium tracking-tight text-card-foreground shadow-[0_1px_3px_-1px_var(--shadow-card)] motion-reduce:transition-none transition-colors duration-150 hover:border-input hover:bg-muted dark:hover:bg-muted/60";
