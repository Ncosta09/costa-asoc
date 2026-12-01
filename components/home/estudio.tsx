import Image from "next/image";
import { Landmark } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { AttendedBy } from "@/components/ui/attended-by";
import { Reveal } from "@/components/ui/reveal";

export function Estudio() {
  return (
    <section className="bg-gradient-to-b from-cream-100 to-[#e9eef3] py-20 sm:py-24 lg:py-[120px]">
      <Container className="xl:max-w-[80rem]">
        <div className="flex flex-col gap-12 lg:flex-row lg:items-center lg:gap-20">
          <Reveal className="flex flex-1 flex-col items-start gap-8 lg:gap-11">
            <Eyebrow>El estudio</Eyebrow>
            <p className="text-[26px] font-medium leading-[1.25] tracking-[-0.03em] text-navy-900 text-pretty sm:text-[34px] lg:text-[40px] lg:leading-[1.2]">
              Más de 15 años acompañando a consejos de
              administración con reportes claros, planificación financiera realista y una
              atención que no requiere insistir.
            </p>
            <AttendedBy className="mt-2 lg:mt-1.5" />
          </Reveal>

          <Reveal delay={0.08} className="w-full lg:w-[480px] lg:shrink-0">
            <div className="relative aspect-[480/420] w-full overflow-hidden rounded-[20px] bg-cream-200">
              <Image
                src="/home/estudio-reunion.jpg"
                alt="Reunión de trabajo con un consejo de administración"
                fill
                sizes="(min-width: 1024px) 480px, 100vw"
                className="object-cover object-bottom"
              />
              <div className="absolute bottom-5 left-5 flex items-center gap-3 rounded-xl bg-white px-[18px] py-3.5">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-navy-900 text-white">
                  <Landmark aria-hidden="true" strokeWidth={1.75} className="h-5 w-5" />
                </span>
                <span className="flex flex-col gap-0.5">
                  <span className="text-[16px] font-semibold text-navy-900">Cuentas bancarias</span>
                  <span className="text-[14px] text-ink-700">A nombre de cada consorcio</span>
                </span>
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
