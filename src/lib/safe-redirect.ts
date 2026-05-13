/** Origens explícitas: Account UI (`NEXT_PUBLIC_ACCOUNT_UI_URL`) + CSV `NEXT_PUBLIC_TRUSTED_APP_ORIGINS`. */
function collectAllowedOriginSet(): Set<string> {
  const s = new Set<string>();
  const accountBase =
    typeof process.env.NEXT_PUBLIC_ACCOUNT_UI_URL === "string"
      ? process.env.NEXT_PUBLIC_ACCOUNT_UI_URL.trim()
      : "";

  try {
    if (accountBase) {
      s.add(new URL(accountBase).origin);
    }
  } catch {
    /* inválido */
  }

  const csv =
    typeof process.env.NEXT_PUBLIC_TRUSTED_APP_ORIGINS === "string"
      ? process.env.NEXT_PUBLIC_TRUSTED_APP_ORIGINS
      : "";
  for (const part of csv.split(",")) {
    const raw = part.trim();
    if (!raw) continue;
    try {
      const u = new URL(raw.includes("://") ? raw : `https://${raw}`);
      s.add(u.origin);
    } catch {
      /* ignora entrada inválida */
    }
  }

  return s;
}

/** URL absoluta apenas http(s). */
export function parseAbsoluteHttpUrl(link: string): URL | null {
  try {
    const u = new URL(link.trim());
    if (u.protocol !== "https:" && u.protocol !== "http:") return null;
    return u;
  } catch {
    return null;
  }
}

export function isAllowedRedirectUrl(href: string): boolean {
  const u = parseAbsoluteHttpUrl(href);
  if (!u) return false;
  const origin = `${u.protocol}//${u.host}`;
  return collectAllowedOriginSet().has(origin);
}

/** Para CTAs OAuth: navegação fora da Account UI com `<a>` clássica. */
export function isCrossOriginFromAccountUi(href: string): boolean {
  const u = parseAbsoluteHttpUrl(href);
  if (!u) return false;
  const accountRaw =
    typeof process.env.NEXT_PUBLIC_ACCOUNT_UI_URL === "string"
      ? process.env.NEXT_PUBLIC_ACCOUNT_UI_URL.trim()
      : "";
  try {
    if (!accountRaw) return true;
    return new URL(accountRaw).origin !== u.origin;
  } catch {
    return true;
  }
}
