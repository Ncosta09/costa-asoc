import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Eyebrow, sectionTitle } from "@/components/ui/eyebrow";
import { Reveal } from "@/components/ui/reveal";
import { ContactForm } from "@/components/contacto/contact-form";
import { cn } from "@/lib/utils";

/**
 * Sello circular "Propuesta sin cargo · Sin compromiso" (Figma: 168px, celeste con
 * flecha navy al centro). Texto sobre <textPath>: decorativo, lo mismo está escrito
 * en el párrafo de al lado.
 */
function Sello({ className }: { className?: string }) {
  return (
    <div aria-hidden="true" className={cn("relative h-[168px] w-[168px] shrink-0", className)}>
      <svg viewBox="0 0 168 168" className="h-full w-full">
        <defs>
          <path id="sello-circulo" d="M84 20a64 64 0 1 1 0 128a64 64 0 1 1 0-128" />
        </defs>
        <circle cx="84" cy="84" r="84" fill="#C5D5EA" />
        <g className="origin-center motion-safe:animate-[sello-spin_22s_linear_infinite] [transform-box:view-box]">
        <text fontSize="13" fontWeight="700" fill="#122750" dominantBaseline="central">
          <textPath href="#sello-circulo" startOffset="0" textLength="396" lengthAdjust="spacing">
            PROPUESTA SIN CARGO · SIN COMPROMISO ·
          </textPath>
        </text>
        </g>
        <circle cx="84" cy="84" r="30" fill="#122750" />
      </svg>
      <ArrowRight
        strokeWidth={2}
        className="absolute left-1/2 top-1/2 h-6 w-6 -translate-x-1/2 -translate-y-1/2 text-white"
      />
    </div>
  );
}

export function Propuesta() {
  return (
    <section id="propuesta" className="scroll-mt-header bg-cream-100 p-2 sm:p-4">
      <div className="rounded-[24px] bg-gradient-to-b from-[#ccdaea] to-[#eef3f8] py-16 sm:rounded-[32px] sm:py-24 lg:py-[120px]">
        <Container className="xl:max-w-[80rem]">
          <div className="flex flex-col gap-10 lg:flex-row lg:items-stretch lg:gap-20">
            <Reveal className="flex flex-col justify-between gap-10 lg:w-[440px] lg:shrink-0">
              <div className="flex flex-col items-start gap-6">
                <Eyebrow>Propuesta sin cargo</Eyebrow>
                <h2 className={cn(sectionTitle, "text-navy-900")}>
                  ¿Evaluando un cambio de administración?
                </h2>
                <p className="text-[16px] leading-[1.7] text-ink-900 sm:text-[18px]">
                  Coordinamos una reunión sin compromiso para conocer las necesidades del consorcio y
                  presentar una propuesta a medida. Los primeros seis meses trabajamos en conjunto con el consejo.
                </p>
              </div>
              <Sello className="hidden lg:block" />
            </Reveal>

            <Reveal delay={0.06} className="flex-1">
              <div className="rounded-[20px] bg-white p-6 sm:p-10 lg:p-12">
                <div className="mb-6 flex flex-col gap-1.5">
                  <h3 className="text-[24px] font-semibold tracking-[-0.02em] text-navy-900 sm:text-[28px]">
                    Solicitar propuesta
                  </h3>
                  <p className="text-[15px] text-ink-700 sm:text-[16px]">
                    Tres datos alcanzan. El resto lo vemos en la primera reunión.
                  </p>
                </div>
                <ContactForm variant="compact" source="home" />
              </div>
            </Reveal>
          </div>
        </Container>
      </div>
    </section>
  );
}
