import type { Metadata } from "next";
import { BadgeCheck, ShieldCheck } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { AttendedBy } from "@/components/ui/attended-by";
import { FaqSection } from "@/components/ui/faq-section";
import { ContactForm } from "@/components/contacto/contact-form";
import { DirectContact } from "@/components/contacto/direct-contact";
import { ComoEsElCambio } from "@/components/home/como-es-el-cambio";
import { buildMetadata } from "@/lib/seo";
import { propuestaServices, type PropuestaVariant } from "@/content/propuesta";
import { site } from "@/content/site";
import { coverageZones } from "@/content/zones";

/**
 * Cuerpo compartido de las landings de Ads (/propuesta y sus variantes). Lo que
 * cambia entre URLs vive en `content/propuesta.ts`.
 */

const FORM_ID = "pedir-propuesta";

/** Metadata de la variante, con `noindex` (ver el comentario de app/propuesta/page.tsx). */
export function propuestaMetadata(variant: PropuestaVariant): Metadata {
  return {
    ...buildMetadata({
      title: variant.metaTitle,
      description: variant.metaDescription,
      path: variant.path,
    }),
    robots: {
      index: false,
      follow: true,
      googleBot: { index: false, follow: true },
    },
  };
}

type SectionTone = "default" | "muted";

function SectionHeading({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <>
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="mt-3 font-display text-3xl leading-[1.18] tracking-[-0.03em] text-balance text-navy-900 sm:text-[2.5rem]">
        {title}
      </h2>
    </>
  );
}

function QueIncluye({ tone }: { tone: SectionTone }) {
  return (
    // El id se conserva de la sección anterior: hay un sitelink de Ads que apunta acá.
    <Section id="como-trabajamos" tone={tone}>
      <Container>
        <Reveal>
          <div className="mb-14 max-w-[58ch]">
            <SectionHeading eyebrow="Qué incluye" title="Qué incluye la administración del consorcio" />
          </div>
        </Reveal>
        <Reveal delay={0.08}>
          <ul className="grid grid-cols-1 gap-3 sm:gap-4 md:grid-cols-2 lg:grid-cols-3">
            {propuestaServices.map(({ title, description, icon: Icon }) => (
              <li key={title} className="card flex h-full flex-col gap-4 p-7 sm:p-8">
                <Icon aria-hidden="true" strokeWidth={1.75} className="h-6 w-6 text-terra-700" />
                <h3 className="font-display text-[1.25rem] leading-tight tracking-[-0.03em] text-navy-900">
                  {title}
                </h3>
                <p className="text-[14.5px] leading-relaxed text-ink-700">{description}</p>
              </li>
            ))}
          </ul>
        </Reveal>
      </Container>
    </Section>
  );
}

/** Barrios como texto, sin links a las landings orgánicas: serían fugas. */
function Zonas({ tone }: { tone: SectionTone }) {
  return (
    <Section id="zonas" spacing="tight" tone={tone}>
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Cobertura"
            title="Zonas de la Ciudad de Buenos Aires donde trabajamos"
          />
          <p className="mt-4 text-[16.5px] leading-relaxed text-ink-700">
            Entre otros barrios de CABA (Capital Federal):
          </p>
          <ul className="mt-6 flex flex-wrap items-center gap-2.5">
            {coverageZones.map((zone) => (
              <li key={zone}>
                <span className="inline-flex items-center rounded-full bg-cream-100 px-3.5 py-1.5 text-[13px] font-medium text-navy-900 ring-1 ring-cream-300">
                  {zone}
                </span>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-[14.5px] leading-relaxed text-ink-700">
            La oficina del estudio está en Villa Devoto: Campana 4710, piso 6° &quot;B&quot;.
          </p>
        </Reveal>
      </Container>
    </Section>
  );
}

export function PropuestaLanding({ variant }: { variant: PropuestaVariant }) {
  return (
    <>
      <Section spacing="tight" className="pt-6 pb-16 sm:pt-14 lg:pt-16 lg:pb-24">
        <Container>
          {/* Orden del DOM = orden en mobile: titular, contacto directo con quién
              atiende, formulario, matrículas. En desktop el formulario sube a la columna derecha. */}
          <div className="grid grid-cols-1 gap-x-16 gap-y-7 lg:grid-cols-12 lg:gap-y-8">
            <div className="lg:col-span-7 lg:row-start-1 lg:pt-6">
              <p className="eyebrow">{variant.eyebrow}</p>
              <h1 className="font-display text-[2.05rem] leading-[1.15] tracking-[-0.035em] text-balance text-navy-900 mt-2 sm:mt-3 sm:text-[3rem] lg:text-[3.5rem]">
                {variant.h1}
              </h1>
              <p className="mt-4 max-w-[54ch] text-pretty text-[16.5px] leading-relaxed text-ink-800 sm:mt-6 sm:text-[18px]">
                {variant.lede}
              </p>
            </div>

            <div className="lg:col-span-7 lg:row-start-2 lg:max-w-[30rem]">
              <DirectContact />
              <AttendedBy className="mt-6" />
            </div>

            <div
              id={FORM_ID}
              className="scroll-mt-header lg:col-span-5 lg:col-start-8 lg:row-span-3 lg:row-start-1"
            >
              <div className="card p-6 sm:p-10">
                <h2 className="font-display text-[1.4rem] leading-tight tracking-[-0.03em] text-navy-900 sm:text-[1.6rem]">
                  Déjennos un teléfono y los llamamos
                </h2>
                <p className="mt-2 flex items-start gap-2 text-[14px] leading-snug text-ink-700">
                  <ShieldCheck
                    aria-hidden="true"
                    strokeWidth={1.75}
                    className="mt-px h-4 w-4 shrink-0 text-terra-700"
                  />
                  Propuesta sin cargo. Período de evaluación sin penalidades.
                </p>
                <ContactForm variant="quick" source="propuesta" className="mt-5" />
              </div>
            </div>

            <div className="lg:col-span-7 lg:row-start-3">
              <ul className="flex flex-wrap items-center gap-2.5">
                {site.registries.map((r) => (
                  <li key={r.label}>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-cream-100 px-3.5 py-1.5 text-[13px] font-medium text-navy-900 ring-1 ring-cream-300">
                      <BadgeCheck aria-hidden="true" strokeWidth={1.75} className="h-3.5 w-3.5 text-terra-700" />
                      {r.label}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </Section>

      {/* Respaldos (con "Verificar matrícula") sale de la landing paga hasta que el
          registro del GCBA muestre la matrícula actualizada (01-12-2026 figura
          "SIN ACTUALIZAR" y con domicilio viejo). Volver a sumarlo: <Respaldos id="respaldos" />. */}
      {variant.sections.map((section, i) => {
        // Fondos alternados desde el hero (claro). `ComoEsElCambio` es siempre
        // cream-100, así que en `sections` tiene que ir en posición impar (1.ª o 3.ª).
        const tone = i % 2 === 0 ? "muted" : "default";
        if (section === "incluye") return <QueIncluye key={section} tone={tone} />;
        if (section === "zonas") return <Zonas key={section} tone={tone} />;
        return (
          <ComoEsElCambio
            key={section}
            id="cambio"
            ctaHref={`#${FORM_ID}`}
            title={variant.cambioTitle}
          />
        );
      })}

      <FaqSection
        items={variant.faq}
        title="Lo que suelen preguntar antes de cambiar"
        tone="default"
      />

      <Section tone="muted" spacing="tight">
        <Container>
          <Reveal>
            <div className="card grid grid-cols-1 px-6 py-10 sm:px-12 sm:py-14 lg:px-16 gap-10 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7">
                <h2 className="font-display text-[2rem] leading-[1.15] tracking-[-0.035em] text-balance text-navy-900 sm:text-[2.5rem]">
                  Hablemos del edificio
                </h2>
                <p className="mt-4 max-w-[54ch] text-[16.5px] leading-relaxed text-ink-700">
                  Una primera reunión sin compromiso para conocer el consorcio y armar
                  una propuesta a medida. {site.hours.responseNote}
                </p>
                <AttendedBy className="mt-8" />
              </div>
              <div className="flex flex-col gap-4 lg:col-span-5">
                <DirectContact />
                <Button
                  href={`#${FORM_ID}`}
                  variant="primary"
                  size="lg"
                  className="w-full"
                >
                  Completar el formulario
                </Button>
              </div>
            </div>
          </Reveal>
        </Container>
      </Section>

      {/* Footer propio: datos de la oficina, sin links de navegación. */}
      <footer className="border-t border-cream-200 bg-cream-100 text-ink-700">
        <Container className="flex flex-col gap-3 pt-10 pb-24 text-[13.5px] leading-relaxed sm:flex-row sm:items-center sm:justify-between sm:pb-10">
          <p>
            <span className="font-medium text-navy-900">{site.name}</span> ·{" "}
            {site.address.street}, {site.address.region} · {site.hours.label}
          </p>
          <p>
            {site.registries.map((r) => r.short).join(" · ")} · ©{" "}
            {new Date().getFullYear()}
          </p>
        </Container>
      </footer>
    </>
  );
}
