import { Check, Clock, Landmark, ShieldCheck } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { Eyebrow, sectionTitle } from "@/components/ui/eyebrow";
import { valueProps } from "@/content/philosophy";
import { site } from "@/content/site";
import { cn } from "@/lib/utils";

/**
 * "Tres compromisos": cada uno con una pieza ilustrativa (no datos reales de un cliente,
 * por eso el chip "Ejemplo ilustrativo"). Desktop alterna texto/ilustración; en mobile
 * va siempre texto arriba e ilustración abajo.
 */

const bars = [
  { m: "Ene", p: 81, r: 75 },
  { m: "Feb", p: 91, r: 86 },
  { m: "Mar", p: 75, r: 78 },
  { m: "Abr", p: 104, r: 94 },
  { m: "May", p: 86, r: 82 },
  { m: "Jun", p: 96, r: 91 },
];

function IllustrativeChip() {
  return (
    <span className="shrink-0 whitespace-nowrap rounded-full border border-cream-300 bg-cream-100 px-2.5 py-0.5 text-[13px] text-ink-700 sm:text-[14px]">
      Ejemplo ilustrativo
    </span>
  );
}

function Panel({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-[260px] flex-1 flex-col justify-center rounded-xl bg-white p-6 sm:min-h-[280px] sm:p-10 lg:h-[320px]">
      {children}
    </div>
  );
}

function PresupuestoPanel() {
  return (
    <Panel>
      <div className="flex flex-col gap-3.5" role="img" aria-label="Gráfico de ejemplo: presupuesto previsto contra gasto real, de enero a junio">
        <div className="flex items-center justify-between gap-3">
          <p className="text-[16px] font-semibold text-navy-900">Presupuesto anual</p>
          <IllustrativeChip />
        </div>
        <div className="flex gap-3.5 text-[14px] text-ink-700">
          <span className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-[3px] bg-cream-300" /> Previsto
          </span>
          <span className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-[3px] bg-navy-900" /> Real
          </span>
        </div>
        <div className="flex items-end gap-1" aria-hidden="true">
          {bars.map((b) => (
            <div key={b.m} className="flex flex-1 flex-col items-center gap-1.5">
              <div className="flex items-end gap-[3px]">
                <span className="w-3 rounded-[3px] bg-cream-300" style={{ height: b.p }} />
                <span className="w-3 rounded-[3px] bg-navy-900" style={{ height: b.r }} />
              </div>
              <span className="text-[14px] text-ink-700">{b.m}</span>
            </div>
          ))}
        </div>
      </div>
    </Panel>
  );
}

const movimientos = [
  { label: "Pago a proveedor", doc: "Comprobante" },
  { label: "Sueldo del encargado", doc: "Recibo" },
  { label: "Servicios del edificio", doc: "Factura" },
];

function MovimientosPanel() {
  return (
    <Panel>
      <div className="flex flex-col gap-2.5">
        <div className="flex items-center justify-between gap-3">
          <p className="text-[16px] font-semibold text-navy-900">Movimientos del mes</p>
          <IllustrativeChip />
        </div>
        <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-navy-100 px-3 py-1 text-[14px] font-semibold text-navy-900">
          <Landmark aria-hidden="true" strokeWidth={1.75} className="h-4 w-4" />
          Cuenta a nombre del consorcio
        </span>
        <ul>
          {movimientos.map((m) => (
            <li
              key={m.label}
              className="flex items-center justify-between gap-3 border-t border-cream-300 py-[9px] text-[15px] text-navy-900"
            >
              {m.label}
              <span className="flex items-center gap-1.5 text-[14px] font-semibold">
                <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-navy-200">
                  <Check aria-hidden="true" strokeWidth={2.25} className="h-3 w-3" />
                </span>
                {m.doc}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </Panel>
  );
}

function AtencionPanel() {
  return (
    <Panel>
      <div className="flex flex-col gap-3">
        <p className="text-[16px] font-semibold text-navy-900">Cómo los atendemos</p>
        {[
          { icon: Clock, title: site.hours.label, sub: "Atención en oficina", dark: true },
          { icon: ShieldCheck, title: "Fuera de horario", sub: "Guardia para emergencias edilicias", dark: false },
        ].map(({ icon: Icon, title, sub, dark }) => (
          <div key={title} className="flex items-center gap-3 rounded-xl bg-cream-100 px-3.5 py-3">
            <span
              className={cn(
                "inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full",
                dark ? "bg-navy-900 text-white" : "bg-navy-200 text-navy-900",
              )}
            >
              <Icon aria-hidden="true" strokeWidth={1.75} className="h-[18px] w-[18px]" />
            </span>
            <span className="flex flex-col gap-0.5">
              <span className="text-[15px] font-semibold text-navy-900">{title}</span>
              <span className="text-[14px] text-ink-700">{sub}</span>
            </span>
          </div>
        ))}
      </div>
    </Panel>
  );
}

const panels = [PresupuestoPanel, MovimientosPanel, AtencionPanel];

export function Compromisos() {
  return (
    <section className="bg-white py-20 sm:py-24 lg:py-[120px]">
      <Container className="xl:max-w-[80rem]">
        <Reveal>
          <div className="flex flex-col items-center gap-6 text-center">
            <Eyebrow>Por qué un estudio contable</Eyebrow>
            <h2 className={cn(sectionTitle, "max-w-[820px] text-navy-900")}>
              Tres compromisos que sostenemos en cada consorcio
            </h2>
          </div>
        </Reveal>

        <ol className="mt-10 flex flex-col gap-3 sm:gap-4 lg:mt-14">
          {valueProps.map((vp, i) => {
            const PanelC = panels[i]!;
            const flip = i % 2 === 1;
            return (
              <li key={vp.title}>
                <Reveal>
                  <div className="flex flex-col gap-6 rounded-[20px] bg-cream-200 p-4 sm:p-8 lg:flex-row lg:items-center lg:gap-16">
                    <div
                      className={cn(
                        "flex flex-1 flex-col gap-3 px-2 pt-2 sm:gap-4 sm:p-0",
                        flip && "lg:order-2",
                      )}
                    >
                      <span className="text-[15px] font-semibold text-navy-500">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <h3 className="text-[26px] font-semibold tracking-[-0.025em] text-navy-900 sm:text-[32px]">
                        {vp.title}
                      </h3>
                      <p className="max-w-[460px] text-[16px] leading-[1.7] text-ink-900 sm:text-[18px]">
                        {vp.body}
                      </p>
                    </div>
                    <PanelC />
                  </div>
                </Reveal>
              </li>
            );
          })}
        </ol>
      </Container>
    </section>
  );
}
