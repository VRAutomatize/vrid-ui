/** Centraliza campo em foco sem animação quando o usuário pediu menos movimento. */
export function scrollFieldIntoViewAndFocus(el: HTMLElement | null | undefined): void {
  if (!el || typeof window === "undefined") return;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  el.scrollIntoView({
    behavior: reduceMotion ? "instant" : "smooth",
    block: "center",
  });
  el.focus({ preventScroll: true });
}
