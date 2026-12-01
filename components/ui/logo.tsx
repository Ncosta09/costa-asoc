import { cn } from "@/lib/utils";
import { ISOTIPO_PATH, ISOTIPO_VIEWBOX } from "@/lib/brand";

/**
 * Marca del rediseño (Figma 2026-11): isotipo "CE" + lockup "Estudio Costa / & Asociados".
 * SVG inline con `currentColor`: el mismo trazo va en blanco sobre el hero y el footer
 * y en navy sobre fondos claros. Reemplaza a los PNG de /public/logos.
 */

export function Isotipo({ className }: { className?: string }) {
  return (
    <svg
      viewBox={ISOTIPO_VIEWBOX}
      aria-hidden="true"
      fill="currentColor"
      className={cn("h-8 w-[50px] shrink-0", className)}
    >
      <path d={ISOTIPO_PATH} fillRule="evenodd" clipRule="evenodd" />
    </svg>
  );
}

type LogoProps = {
  size?: "default" | "lg";
  className?: string;
  /** Texto accesible. El lockup visible es decorativo para lectores de pantalla. */
  ariaLabel?: string;
};

export function Logo({ size = "default", className, ariaLabel = "Costa & Asociados" }: LogoProps) {
  const lg = size === "lg";
  return (
    <span
      role="img"
      aria-label={ariaLabel}
      className={cn("inline-flex items-center", lg ? "gap-[18px]" : "gap-3 sm:gap-3.5", className)}
    >
      <Isotipo className={lg ? "h-[41.6px] w-[65px]" : "h-[26px] w-[41px] sm:h-8 sm:w-[50px]"} />
      <span
        aria-hidden="true"
        className={cn(
          "font-medium leading-[1.1] tracking-normal whitespace-nowrap",
          lg ? "text-[22px]" : "text-[15px] sm:text-[17px]",
        )}
      >
        Estudio Costa
        <br />
        &amp; Asociados
      </span>
    </span>
  );
}
