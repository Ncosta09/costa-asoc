"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { cabaBarrios, MAP_VIEWBOX, type MapBarrio } from "@/content/caba-map";
import { cn } from "@/lib/utils";

/**
 * Mapa + leyenda de Cobertura, interactivos: al pasar el mouse (o enfocar con teclado)
 * por un barrio de la leyenda o del mapa, ese barrio "se levanta" de la ciudad
 * (sube, crece un poco y proyecta sombra) y su número se destaca en los dos lados.
 * Clic en un barrio del mapa = clic en su nombre de la leyenda: lleva a su landing
 * (Clarity mostraba clics muertos sobre el mapa). Los links del SVG no entran al
 * orden de tabulación: el teclado y los lectores de pantalla usan la leyenda.
 */

export type Zone = { n: number; name: string; href?: string };

const fills = { foco: "#DCE5EF", otro: "#778DA9", base: "#1E3461" } as const;

function Marker({ b, active }: { b: MapBarrio; active: boolean }) {
  const focus = b.tier === "foco";
  return (
    <g
      aria-hidden="true"
      className="pointer-events-none transition-transform duration-300 ease-[var(--ease-out-soft)] [transform-box:fill-box] [transform-origin:center]"
      style={{ transform: active ? "translateY(-10px) scale(1.18)" : undefined }}
    >
      <circle
        cx={b.cx}
        cy={b.cy}
        r={14}
        fill={focus || active ? "#122750" : "#fff"}
        stroke={focus || active ? "#fff" : "#122750"}
        strokeWidth={2}
      />
      <text
        x={b.cx}
        y={b.cy}
        textAnchor="middle"
        dominantBaseline="central"
        fontSize="14"
        fontWeight="700"
        fill={focus || active ? "#fff" : "#122750"}
      >
        {b.n}
      </text>
    </g>
  );
}

function LegendMarker({ n, focus, active }: { n: number; focus: boolean; active: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 text-[15px] font-bold transition-[transform,background-color,color] duration-300 ease-[var(--ease-out-soft)]",
        focus || active ? "border-white bg-navy-900 text-white" : "border-navy-900 bg-white text-navy-900",
        active && "-translate-y-0.5 scale-110 bg-navy-200 text-navy-900 border-navy-200",
      )}
    >
      {n}
    </span>
  );
}

export function CoberturaInteractive({
  foco,
  otros,
  footnote,
}: {
  foco: Zone[];
  otros: Zone[];
  footnote: React.ReactNode;
}) {
  const router = useRouter();
  const [active, setActive] = useState<number | null>(null);
  const hrefs = new Map([...foco, ...otros].filter((z) => z.href).map((z) => [z.n, z.href!]));
  const lifted = active ? cabaBarrios.find((b) => b.n === active) : undefined;

  const bind = (n: number) => ({
    onMouseEnter: () => setActive(n),
    onMouseLeave: () => setActive((cur) => (cur === n ? null : cur)),
    onFocus: () => setActive(n),
    onBlur: () => setActive((cur) => (cur === n ? null : cur)),
  });

  const item = (z: Zone, focus: boolean) => {
    const on = active === z.n;
    const inner = (
      <>
        <LegendMarker n={z.n} focus={focus} active={on} />
        <span
          className={cn(
            "transition-colors duration-300",
            focus ? "text-[18px] font-semibold" : "text-[17px] font-medium",
            on && "text-navy-200",
          )}
        >
          {z.name}
        </span>
      </>
    );
    const cls = cn("flex items-center gap-3 rounded-md", focus ? "py-2.5" : "py-2");
    return (
      <li key={z.n}>
        {z.href ? (
          <Link href={z.href} className={cn(cls, "underline-offset-4 hover:underline")} {...bind(z.n)}>
            {inner}
          </Link>
        ) : (
          <span className={cn(cls, "cursor-default")} {...bind(z.n)}>
            {inner}
          </span>
        )}
      </li>
    );
  };

  return (
    <div className="mt-10 flex flex-col gap-10 lg:mt-14 lg:flex-row lg:items-center lg:gap-20">
      <div className="w-full rounded-[20px] bg-white/[0.04] p-4 sm:p-8 lg:w-[664px] lg:shrink-0">
        <svg
          viewBox={MAP_VIEWBOX}
          className="h-auto w-full overflow-visible"
          role="img"
          aria-label="Mapa de los barrios de la Ciudad de Buenos Aires con las zonas donde administramos consorcios resaltadas"
        >
          <defs>
            <filter id="lift-shadow" x="-30%" y="-30%" width="160%" height="170%">
              <feDropShadow dx="0" dy="14" stdDeviation="10" floodColor="#050607" floodOpacity="0.55" />
            </filter>
          </defs>
          {cabaBarrios.map((b) => {
            const href = b.n ? hrefs.get(b.n) : undefined;
            const shape = (
              <path
                key={b.name}
                d={b.d}
                fill={fills[b.tier]}
                stroke={b.tier === "base" ? "#2A4475" : "#122750"}
                strokeWidth={b.tier === "base" ? 0.8 : 1}
                strokeLinejoin="round"
                className={cn(
                  "transition-opacity duration-300",
                  b.n && "cursor-pointer",
                  active && active !== b.n && "opacity-60",
                )}
                {...(b.n ? bind(b.n) : {})}
              />
            );
            if (!href) return shape;
            return (
              <a
                key={b.name}
                href={href}
                tabIndex={-1}
                onClick={(e) => {
                  // Clic normal: navegación de Next. Cmd/Ctrl/Shift/medio: lo maneja el browser.
                  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                  e.preventDefault();
                  router.push(href);
                }}
              >
                {shape}
              </a>
            );
          })}
          {/* Copia "levantada" del barrio activo, arriba de todo: sube, crece y proyecta sombra. */}
          {lifted ? (
            <path
              key={`lift-${lifted.name}`}
              d={lifted.d}
              fill="#FFFFFF"
              stroke="#122750"
              strokeWidth={1.2}
              strokeLinejoin="round"
              filter="url(#lift-shadow)"
              className="pointer-events-none origin-center animate-[barrio-lift_380ms_var(--ease-out-soft)_forwards] [transform-box:fill-box]"
            />
          ) : null}
          {cabaBarrios
            .filter((b) => b.n)
            .map((b) => (
              <Marker key={`m-${b.name}`} b={b} active={active === b.n} />
            ))}
          <text x="478" y="52" fontSize="16" fontWeight="600" fill="#fff" aria-hidden="true">
            Río de la Plata
          </text>
        </svg>
      </div>

      <div className="flex flex-1 flex-col gap-7">
        <div className="flex flex-col gap-3.5">
          <p className="flex items-center gap-2.5 text-[14px] font-semibold uppercase tracking-[0.06em] text-navy-100">
            <span aria-hidden="true" className="h-[18px] w-[18px] rounded-[5px] bg-navy-100" />
            Foco principal
          </p>
          <ul className="flex flex-col gap-1.5">{foco.map((z) => item(z, true))}</ul>
        </div>

        <div className="flex flex-col gap-3.5">
          <p className="flex items-center gap-2.5 text-[14px] font-semibold uppercase tracking-[0.06em] text-navy-200">
            <span aria-hidden="true" className="h-[18px] w-[18px] rounded-[5px] bg-terra-500" />
            También administramos en
          </p>
          {/* Dos columnas en orden de lectura por columna (4,6,8… / 5,7,9…), como en Figma. */}
          <ul className="grid grid-flow-col grid-cols-2 grid-rows-5 gap-x-4">
            {[...otros.filter((z) => z.n % 2 === 0), ...otros.filter((z) => z.n % 2 === 1)].map((z) =>
              item(z, false),
            )}
          </ul>
        </div>

        {footnote}
      </div>
    </div>
  );
}
