import Image from "next/image";
import { Umbrella } from "lucide-react";
import { Container } from "@/components/ui/container";

/**
 * Franja "Organismos": ante quién gestiona el estudio en nombre del consorcio.
 * No son logos de clientes ni de partners: el titular lo aclara.
 * Mobile: carrusel infinito (lista duplicada, la copia es aria-hidden).
 * Desde sm, o con reduce-motion: fila/grilla estática.
 */

function Logos() {
  return (
    <>
      <li className="shrink-0">
        <Image
          src="/home/organismos/buenos-aires-ciudad.png"
          alt="Gobierno de la Ciudad de Buenos Aires"
          width={113}
          height={46}
          className="h-[46px] w-auto opacity-70"
        />
      </li>
      <li className="shrink-0">
        <Image
          src="/home/organismos/arca.png"
          alt="ARCA"
          width={110}
          height={48}
          className="h-[48px] w-auto opacity-70"
        />
      </li>
      <li className="shrink-0">
        <span className="text-[28px] font-extrabold tracking-[0.02em] text-[#3d4252] opacity-80 sm:text-[34px]">
          ANSES
        </span>
      </li>
      <li className="flex shrink-0 items-center gap-2.5 text-[#3e4352] opacity-85">
        <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border-2 border-current sm:h-[42px] sm:w-[42px]">
          <Umbrella aria-hidden="true" strokeWidth={1.75} className="h-5 w-5" />
        </span>
        <span className="whitespace-nowrap text-[19px] font-bold tracking-[-0.02em] sm:text-[24px]">
          Aseguradoras
        </span>
      </li>
    </>
  );
}

export function Organismos() {
  return (
    <section className="bg-cream-100 pb-4 pt-14 sm:pt-16 lg:pb-0 lg:pt-[124px]">
      <Container className="flex flex-col items-center gap-8 xl:max-w-[80rem]">
        <p className="max-w-[34ch] text-balance text-center text-[13px] font-semibold uppercase leading-[1.4] tracking-[0.06em] text-ink-500 sm:max-w-none sm:text-[14px]">
          Gestionamos en nombre del consorcio ante organismos y aseguradoras
        </p>

        {/* Mobile: carrusel. Rompe el gutter del Container para correr de borde a borde. */}
        <div className="-mx-5 w-[calc(100%+2.5rem)] overflow-hidden grayscale [mask-image:linear-gradient(to_right,transparent,#000_12%,#000_88%,transparent)] sm:hidden motion-reduce:hidden">
          <div className="flex w-max animate-[marquee_22s_linear_infinite]">
            <ul className="flex shrink-0 items-center gap-12 pr-12">
              <Logos />
            </ul>
            <ul aria-hidden="true" className="flex shrink-0 items-center gap-12 pr-12">
              <Logos />
            </ul>
          </div>
        </div>

        <ul className="hidden w-full grid-cols-2 items-center justify-items-center gap-x-6 gap-y-8 grayscale motion-reduce:grid sm:flex sm:justify-between motion-reduce:sm:flex">
          <Logos />
        </ul>
      </Container>
    </section>
  );
}
