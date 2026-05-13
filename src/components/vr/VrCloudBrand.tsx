import Link from "next/link";

interface VrCloudBrandProps {
  /** Texto auxiliar sob a marca (ex.: produto ou tagline). */
  subtitle?: string;
  href?: string;
}

/** Marca visível principal: VR Cloud (identidade técnica fica em tooltips / rodapé). */
export function VrCloudBrand({
  subtitle = "Sua conta no ecossistema",
  href = "/login",
}: VrCloudBrandProps) {
  return (
    <Link
      href={href}
      className="group inline-flex flex-col gap-0.5 focus-visible:outline-none"
    >
      <span className="text-xl font-semibold tracking-tight text-foreground">
        VR Cloud
      </span>
      <span className="text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground group-hover:text-foreground motion-reduce:transition-none transition-colors duration-150">
        {subtitle}
      </span>
    </Link>
  );
}
