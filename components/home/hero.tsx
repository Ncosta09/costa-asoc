import Image from "next/image";
import { ArrowRight, Check, Clock, Landmark, ShieldCheck, User } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { HeroVideo } from "@/components/home/hero-video";
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon";
import { site } from "@/content/site";

const whatsappHref = `${site.contact.whatsappHref}?text=${encodeURIComponent(
  "Hola, escribo por la administración de nuestro consorcio.",
)}`;

const datos = [
  { icon: Clock, title: `Desde ${site.founded}`, body: "Trayectoria del estudio" },
  { icon: Landmark, title: "100%", body: "Cuentas bancarias a nombre del consorcio" },
  { icon: User, title: "Contador Público", body: `${site.principal.name}, titular del estudio` },
  { icon: ShieldCheck, title: "Guardia", body: "Emergencias edilicias fuera de horario" },
] as const;

export function Hero() {
  return (
    <>
      {/* -mt = alto del header (site-header.tsx): el hero sube y queda debajo del header transparente. */}
      <section data-surface="dark" className="relative isolate -mt-[72px] flex min-h-[640px] items-center overflow-hidden bg-[#3a403e] pb-28 pt-[120px] sm:min-h-[760px] lg:-mt-[96px] lg:min-h-[860px] lg:items-start lg:pb-40 lg:pt-[232px]">
        {/* Fondo: poster (LCP) + video que aparece encima + velos del Figma (negro 60% y degradé arriba/abajo) */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
          <Image
            src="/home/hero-poster.jpg"
            alt=""
            fill
            priority
            className="object-cover"
            sizes="100vw"
          />
          <HeroVideo />
          <div className="absolute inset-0 bg-[rgba(5,6,7,0.6)]" />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(5,6,7,0.6)_0%,rgba(5,6,7,0)_25%,rgba(5,6,7,0)_69%,rgba(5,6,7,0.6)_100%)]" />
        </div>

        <Container className="w-full xl:max-w-[80rem]">
          <div className="flex max-w-[900px] flex-col items-start gap-6">
            <h1 className="font-display text-[38px] leading-[1.15] tracking-[-0.035em] text-white sm:text-[52px] lg:text-[60px] lg:leading-[1.2]">
              Administración profesional de <span className="text-navy-200">consorcios</span> en
              Buenos&nbsp;Aires
            </h1>

            <p className="max-w-[600px] text-pretty text-[17px] leading-[1.6] text-white/88 sm:text-[19px]">
              Un estudio contable al frente del consorcio: gestión transparente y control
              financiero riguroso para edificios residenciales y corporativos de la Ciudad.
            </p>

            <div className="flex items-center gap-3">
              <Button href="/contacto" variant="light" size="lg" className="px-6 text-[16px] sm:px-7 sm:text-[17px]">
                Solicitar propuesta sin cargo
                <ArrowRight aria-hidden="true" strokeWidth={2} className="hidden h-[18px] w-[18px] sm:block" />
              </Button>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Escribir por WhatsApp"
                className="group inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-full border-2 border-white transition-colors hover:bg-white"
              >
                <WhatsAppIcon className="h-6 w-6 text-white transition-colors group-hover:text-navy-900" />
              </a>
            </div>

            <p className="flex items-center gap-2 text-[15px] text-white/88">
              <Check aria-hidden="true" strokeWidth={2} className="h-[18px] w-[18px]" />
              Período de evaluación sin penalidades
            </p>
          </div>
        </Container>
      </section>

      {/* "Datos superpuestos": la tarjeta blanca se monta sobre el borde inferior del hero. */}
      <div className="relative z-10 -mt-20 lg:-mt-24">
        <Container className="xl:max-w-[80rem]">
          <ul className="grid grid-cols-2 rounded-[20px] bg-white shadow-card lg:grid-cols-4">
            {datos.map(({ icon: Icon, title, body }, i) => (
              <li
                key={title}
                className={[
                  "relative flex flex-col gap-4 px-5 py-6 sm:gap-5 sm:px-8 sm:py-9",
                  // Divisores: verticales entre columnas (sin llegar a los bordes) y uno
                  // horizontal entre filas en mobile.
                  i % 2 === 1 ? "before:absolute before:inset-y-6 before:left-0 before:w-px before:bg-[#d6d9d4] sm:before:inset-y-9" : "",
                  i === 2 ? "lg:before:absolute lg:before:inset-y-9 lg:before:left-0 lg:before:w-px lg:before:bg-[#d6d9d4]" : "",
                  i >= 2 ? "border-t border-[#d6d9d4] lg:border-t-0" : "",
                ].join(" ")}
              >
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-navy-900 text-white sm:h-[52px] sm:w-[52px]">
                  <Icon aria-hidden="true" strokeWidth={1.75} className="h-5 w-5 sm:h-6 sm:w-6" />
                </span>
                <span className="flex flex-col gap-2">
                  <span className="text-[20px] font-semibold leading-tight tracking-[-0.02em] text-navy-900 sm:text-[28px]">
                    {title}
                  </span>
                  <span className="text-balance text-[14px] leading-[1.4] text-ink-900 sm:text-[16px]">{body}</span>
                </span>
              </li>
            ))}
          </ul>
        </Container>
      </div>
    </>
  );
}
