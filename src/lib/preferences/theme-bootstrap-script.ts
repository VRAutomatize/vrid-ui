import { VR_CLOUD_THEME_STORAGE_KEY } from "@/lib/preferences/constants";

/** Script síncrono (inline no `<head>`) para alinhar pintura inicial ao tema sem flash — espelha a lógica do provider. */
export function getThemeBootstrapInlineScript(): string {
  const key = JSON.stringify(VR_CLOUD_THEME_STORAGE_KEY);
  return `!function(){try{var K=${key},raw=localStorage.getItem(K),p=raw==="system"||raw==="light"||raw==="dark"?raw:"light",r=p==="system"?(window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"):p;var e=document.documentElement;e.classList.remove("light","dark"),e.classList.add(r),e.style.colorScheme=r}catch(_){}}();`;
}
