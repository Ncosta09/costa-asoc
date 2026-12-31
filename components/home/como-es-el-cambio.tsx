import { ArrowRight, ChartColumn, ClipboardList, ShieldCheck, Users } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { Eyebrow, sectionTitle } from "@/components/ui/eyebrow";
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon";
import { howWeWork } from "@/content/philosophy";
import { site } from "@/content/site";
import { cn } from "@/lib/utils";

const icons = [Users, ClipboardList, ShieldCheck, ChartColumn];

/**
 * Línea de tiempo vertical. Desktop: línea al centro y tarjetas alternadas a cada lado
 * (impares a la derecha, como en Figma). Mobile: línea a la izquierda, tarjetas a la derecha.
 */
export function ComoEsElCambio({
  id,
  ctaHref = "/contacto",
  title = "Cuatro pasos hasta operar el consorcio",
}: {
  id?: string;
  /** En la landing de Ads apunta al formulario de la misma página. */
  ctaHref?: string;
  title?: string;
} = {}) {
  return (
    <section id={id} className="scroll-mt-header bg-cream-100 py-20 sm:py-24 lg:py-[120px]">
      <Container className="xl:max-w-[80rem]">
        <Reveal>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
            <div className="flex flex-col items-start gap-6">
              <Eyebrow>Cómo es el cambio</Eyebrow>
              <h2 className={cn(sectionTitle, "max-w-[620px] text-navy-900")}>
                {title}
              </h2>
            </div>
            <p className="max-w-[480px] text-[16px] leading-[1.7] text-ink-900 sm:text-[18px]">
              El cambio lo decide la asamblea y no interrumpe la operación del edificio si se hace
              en paralelo.
            </p>
          </div>
        </Reveal>

        <ol className="relative mt-12 flex flex-col gap-6 lg:mx-auto lg:mt-14 lg:max-w-[1088px] lg:gap-2">
          {howWeWork.map((step, i) => {
            const Icon = icons[i]!;
            const right = i % 2 === 0;
            return (
              <li
                key={step.step}
                className={cn(
                  "relative grid grid-cols-[48px_1fr] items-start gap-4 lg:grid-cols-[1fr_64px_1fr] lg:gap-8",
                )}
              >
                {/* Tramo de línea desde el centro de este nodo hasta el centro del siguiente
                    (mobile: nodo 48px con mt-4 → centro a 40px, gap 24; desktop: 64px con
                    mt-8 → centro a 64px, gap 8). El último paso no lleva tramo. */}
                {i < howWeWork.length - 1 ? (
                  <span
                    aria-hidden="true"
                    className="absolute -bottom-16 left-[23px] top-10 w-0.5 bg-[#b9c0c8] lg:-bottom-[72px] lg:left-1/2 lg:top-16 lg:-translate-x-1/2"
                  />
                ) : null}
                <span
                  aria-hidden="true"
                  className="relative z-10 mt-4 inline-flex h-12 w-12 items-center justify-center rounded-full border-[5px] border-cream-200 bg-navy-900 text-white lg:col-start-2 lg:row-start-1 lg:mt-8 lg:h-16 lg:w-16 lg:border-[6px]"
                >
                  <Icon strokeWidth={1.75} className="h-5 w-5 lg:h-[26px] lg:w-[26px]" />
                </span>
                <Reveal
                  className={cn(
                    "lg:row-start-1",
                    right ? "lg:col-start-3" : "lg:col-start-1",
                  )}
                >
                  <div className="flex flex-col items-start gap-3.5 rounded-[20px] bg-white p-6 sm:p-8 lg:max-w-[480px] lg:justify-self-auto">
                    <p className="text-[13px] font-bold uppercase tracking-[0.08em] text-navy-500 sm:text-[14px]">
                      Paso {i + 1} de {howWeWork.length}
                    </p>
                    <h3 className="text-[22px] font-semibold leading-[1.2] tracking-[-0.015em] text-navy-900 sm:text-[24px]">
                      {step.title}
                    </h3>
                    <p className="text-[16px] leading-[1.6] text-ink-900/85">{step.body}</p>
                    {i === 2 ? (
                      <span className="rounded-full bg-navy-200 px-3 py-[5px] text-[14px] font-semibold text-navy-900">
                        Sin penalidades
                      </span>
                    ) : null}
                  </div>
                </Reveal>
              </li>
            );
          })}
        </ol>

        <div className="mt-12 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center lg:mt-14">
          <Button href={ctaHref} variant="primary" size="lg">
            Solicitar propuesta sin cargo
            <ArrowRight aria-hidden="true" strokeWidth={2} className="h-[18px] w-[18px]" />
          </Button>
          <Button
            href={`${site.contact.whatsappHref}?text=${encodeURIComponent("Hola, soy propietario / del consejo de un consorcio de __ unidades y queremos consultar por el cambio de administración.")}`}
            variant="secondary"
            size="lg"
          >
            <WhatsAppIcon className="h-6 w-6 text-current" />
            Escribir por WhatsApp
          </Button>
        </div>
      </Container>
    </section>
  );
}
