import { cn } from "@/lib/utils";

/** "Etiqueta" del rediseño: punto de 6px + texto en mayúsculas espaciadas. */
export function Eyebrow({
  children,
  tone = "light",
  className,
}: {
  children: React.ReactNode;
  /** light = sobre fondo claro (#415A77); dark = sobre navy (#C5D5EA). */
  tone?: "light" | "dark";
  className?: string;
}) {
  return (
    <p
      className={cn(
        "inline-flex items-center gap-2.5 text-[13px] font-semibold uppercase tracking-[0.06em] sm:text-[14px]",
        tone === "dark" ? "text-navy-200" : "text-navy-500",
        className,
      )}
    >
      <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-current" />
      {children}
    </p>
  );
}

/** Titular de sección (48px en desktop, semibold, tracking -0.035em). */
export const sectionTitle =
  "font-display text-[32px] leading-[1.15] tracking-[-0.035em] text-balance sm:text-[40px] lg:text-wrap lg:text-[48px] lg:leading-[1.2]";
