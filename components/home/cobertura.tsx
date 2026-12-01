import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { Eyebrow, sectionTitle } from "@/components/ui/eyebrow";
import { CoberturaInteractive } from "@/components/home/cobertura-map";
import { zoneHrefs } from "@/content/zones";
import { cn } from "@/lib/utils";

/**
 * Cobertura: mapa de barrios de CABA (generado desde BA Data, ver content/caba-map.ts)
 * con los barrios numerados. Cada barrio de la leyenda que tiene landing es un link.
 * El nombre visible usa tildes; el del GeoJSON no, de ahí el mapeo.
 */

const foco: { n: number; name: string }[] = [
  { n: 1, name: "Belgrano" },
  { n: 2, name: "Recoleta" },
  { n: 3, name: "Puerto Madero" },
];

const otros: { n: number; name: string }[] = [
  { n: 4, name: "Núñez" },
  { n: 5, name: "Villa Urquiza" },
  { n: 6, name: "Palermo" },
  { n: 7, name: "Colegiales" },
  { n: 8, name: "Villa Pueyrredón" },
  { n: 9, name: "Villa Devoto" },
  { n: 10, name: "San Nicolás (Microcentro)" },
  { n: 11, name: "Villa del Parque" },
  { n: 12, name: "Caballito" },
  { n: 13, name: "Monte Castro" },
];

// "San Nicolás (Microcentro)" vive en zones.ts como "Microcentro".
const aliases: Record<string, string> = { "San Nicolás (Microcentro)": "Microcentro" };

function hrefFor(name: string) {
  return (zoneHrefs as Record<string, string | undefined>)[aliases[name] ?? name];
}

export function Cobertura() {
  return (
    <section data-surface="dark" className="bg-navy-900 py-20 text-white [--ring:#fff] [--surface:var(--color-navy-900)] sm:py-24 lg:py-[120px]">
      <Container className="xl:max-w-[80rem]">
        <Reveal>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
            <div className="flex flex-col items-start gap-6">
              <Eyebrow tone="dark">Cobertura</Eyebrow>
              <h2 className={cn(sectionTitle, "max-w-[620px] text-white")}>
                Administramos consorcios en toda la Ciudad de Buenos Aires
              </h2>
            </div>
            <p className="max-w-[480px] text-[16px] leading-[1.7] text-white/85 sm:text-[18px]">
              Con foco en edificios residenciales y torres corporativas de Recoleta, Belgrano y
              Puerto Madero.
            </p>
          </div>
        </Reveal>

        <CoberturaInteractive
          foco={foco.map((z) => ({ ...z, href: hrefFor(z.name) }))}
          otros={otros.map((z) => ({ ...z, href: hrefFor(z.name) }))}
          footnote={
            <p className="text-[15px] leading-[1.6] text-white/80">
              Barrio Norte forma parte de Recoleta. La oficina del estudio está en Villa Devoto (9):
              Campana 4710, piso 6° “B”.
            </p>
          }
        />
      </Container>
    </section>
  );
}
