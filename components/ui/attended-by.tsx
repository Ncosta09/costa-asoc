import Image from "next/image";
import { site } from "@/content/site";
import { cn } from "@/lib/utils";

/**
 * "Los atiende Gabriel A. Costa": pone cara y matrícula al lado del pedido.
 * Hasta ahora el nombre del titular estaba en el schema pero nunca en pantalla
 * en las páginas que venden (auditoría de /servicios, 2026-09-18).
 */

const rpa = site.registries.find((r) => r.short.startsWith("RPA"))?.short ?? "";

type AttendedByProps = {
  tone?: "light" | "dark";
  className?: string;
};

export function AttendedBy({ tone = "light", className }: AttendedByProps) {
  const dark = tone === "dark";
  return (
    <div className={cn("flex items-center gap-3.5", className)}>
      <span
        className={cn(
          "relative h-14 w-14 shrink-0 overflow-hidden rounded-full ring-1",
          dark ? "bg-navy-800 ring-white/25" : "bg-cream-200 ring-transparent",
        )}
      >
        <Image
          // Recorte cuadrado de /nosotros/gabriel-costa.jpg (cara y hombros), hecho
          // con sips: la foto entera en 56px dejaba la cara del tamaño de un botón.
          src="/nosotros/gabriel-costa-avatar.jpg"
          // El nombre ya está al lado en texto: la foto es decorativa.
          alt=""
          fill
          sizes="56px"
          className="object-cover"
        />
      </span>
      <p className="flex flex-col gap-0.5">
        <span className={cn("text-[16px] sm:text-[17px]", dark ? "text-white/85" : "text-navy-900")}>
          Los atiende{" "}
          <span className={cn("font-semibold", dark ? "text-white" : "text-navy-900")}>
            {site.principal.name}
          </span>
        </span>
        <span className={cn("text-[14px] sm:text-[15px]", dark ? "text-white/70" : "text-ink-700")}>
          {site.principal.credential} · {rpa}
        </span>
      </p>
    </div>
  );
}
