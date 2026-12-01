import { ArrowRight, ChartColumn, ClipboardList, Receipt, ShieldCheck, Users, Wrench } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { Eyebrow, sectionTitle } from "@/components/ui/eyebrow";
import { cn } from "@/lib/utils";

const services = [
  {
    icon: Receipt,
    title: "Liquidación mensual de expensas",
    body: "Cálculo, emisión y distribución de expensas conforme a la normativa vigente. Detalle claro por unidad y rubro.",
  },
  {
    icon: ChartColumn,
    title: "Control financiero y presupuestario",
    body: "Planificación anual, seguimiento mensual del presupuesto y proyección de fondos para gastos extraordinarios.",
  },
  {
    icon: Users,
    title: "Supervisión de personal y liquidación de haberes",
    body: "Encargados, suplentes y personal contratado. Liquidación, aportes, recibos y obligaciones sindicales.",
  },
  {
    icon: Wrench,
    title: "Coordinación de reparaciones y obras",
    body: "Presupuestos, cotejo de proveedores, supervisión de avance y certificación de obras según lineamientos del consejo.",
  },
  {
    icon: ClipboardList,
    title: "Convocatoria y asistencia a asambleas",
    body: "Asambleas ordinarias y extraordinarias: convocatoria formal, asistencia, redacción de actas y seguimiento de resoluciones.",
  },
  {
    icon: ShieldCheck,
    title: "Guardia para emergencias",
    body: "Atención para contingencias edilicias fuera del horario de oficina, con contacto directo.",
  },
] as const;

export function ServicesPreview() {
  return (
    <section className="bg-cream-100 p-2 sm:p-4">
      <div className="rounded-[24px] bg-gradient-to-b from-[#dce4ee] to-[#f1f4f7] py-16 sm:rounded-[32px] sm:py-24 lg:py-[120px]">
        <Container className="xl:max-w-[80rem]">
          <Reveal>
            <div className="flex flex-col items-start gap-8 md:flex-row md:items-end md:justify-between">
              <div className="flex flex-col items-start gap-6">
                <Eyebrow>Servicios</Eyebrow>
                <h2 className={cn(sectionTitle, "max-w-[620px] text-navy-900")}>
                  Administración integral, sin tercerizar lo importante
                </h2>
              </div>
              <Button href="/servicios" variant="secondary" size="lg" className="shrink-0">
                Ver todos los servicios
                <ArrowRight aria-hidden="true" strokeWidth={2} className="h-[18px] w-[18px]" />
              </Button>
            </div>
          </Reveal>

          <Reveal delay={0.06}>
            <ul className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:mt-14 lg:grid-cols-3">
              {services.map(({ icon: Icon, title, body }) => (
                <li
                  key={title}
                  // Figma muestra la segunda tarjeta en navy: se lee como el estado
                  // destacado, así que la usamos como hover (en touch quedan todas blancas).
                  className="group flex flex-col gap-4 rounded-[20px] bg-white px-6 py-7 transition-colors duration-300 ease-[var(--ease-out-soft)] hover:bg-navy-900 sm:px-[30px] sm:py-8"
                >
                  <span className="inline-flex h-[52px] w-[52px] items-center justify-center rounded-full bg-navy-900 text-white transition-colors duration-300 group-hover:bg-navy-200 group-hover:text-navy-900 sm:h-[60px] sm:w-[60px]">
                    <Icon aria-hidden="true" strokeWidth={1.75} className="h-6 w-6 sm:h-7 sm:w-7" />
                  </span>
                  <h3 className="max-w-[16em] text-[21px] font-semibold leading-[1.25] tracking-[-0.015em] text-navy-900 transition-colors duration-300 group-hover:text-white sm:text-[23px]">
                    {title}
                  </h3>
                  <p className="text-[16px] leading-[1.6] text-ink-900 transition-colors duration-300 group-hover:text-white/88 sm:text-[17px]">
                    {body}
                  </p>
                </li>
              ))}
            </ul>
          </Reveal>
        </Container>
      </div>
    </section>
  );
}
