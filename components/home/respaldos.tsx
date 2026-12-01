import { ExternalLink, MapPin, ShieldCheck, User, Users } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { Eyebrow, sectionTitle } from "@/components/ui/eyebrow";
import { site } from "@/content/site";
import { cn } from "@/lib/utils";

const rpa = site.registries.find((r) => r.short.startsWith("RPA"))!;
const caphai = site.registries.find((r) => r.short.startsWith("CAPHAI"))!;

const items = [
  {
    icon: ShieldCheck,
    label: "Matrícula de administrador",
    title: rpa.short,
    body: "Registro Público de Administradores de Consorcios del Gobierno de la Ciudad.",
    cta: "Verificar matrícula",
    href: rpa.url,
  },
  {
    icon: Users,
    label: "Cámara del sector",
    title: caphai.short,
    body: "Cámara Argentina de Propiedad Horizontal y Actividades Inmobiliarias.",
    cta: "Ver la cámara",
    href: caphai.url,
  },
  {
    icon: MapPin,
    label: "Oficina a la que pueden venir",
    title: "Campana 4710",
    body: "Piso 6° “B”, Villa Devoto, Ciudad Autónoma de Buenos Aires.",
    cta: "Cómo llegar",
    href: site.social.googleBusiness,
  },
  {
    icon: User,
    label: "Quién está al frente",
    title: site.principal.name,
    body: "Contador Público, titular del estudio.",
    cta: "Ver perfil en LinkedIn",
    href: site.principal.linkedin,
  },
];

export function Respaldos({ id }: { id?: string } = {}) {
  return (
    <section id={id} data-surface="dark" className="scroll-mt-header bg-navy-900 py-20 text-white [--ring:#fff] [--surface:var(--color-navy-900)] sm:py-24 lg:py-[120px]">
      <Container className="xl:max-w-[80rem]">
        <Reveal>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
            <div className="flex flex-col items-start gap-6">
              <Eyebrow tone="dark">Respaldos verificables</Eyebrow>
              <h2 className={cn(sectionTitle, "text-white")}>Verifiquen a su administrador</h2>
            </div>
            <p className="max-w-[480px] text-[16px] leading-[1.7] text-white/88 sm:text-[18px]">
              En CABA, el administrador debe estar matriculado en el Registro Público de
              Administradores (Ley 941) y rendir cuentas documentadas al consejo. Todo lo nuestro
              se puede comprobar.
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.06}>
          <ul className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:mt-14 lg:grid-cols-4">
            {items.map(({ icon: Icon, label, title, body, cta, href }) => (
              <li key={label} className="flex flex-col rounded-[20px] bg-white/[0.06] px-6 py-7 sm:px-7 sm:py-8">
                <div className="flex min-h-[52px] items-center gap-3">
                  <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-navy-200 text-navy-900">
                    <Icon aria-hidden="true" strokeWidth={1.75} className="h-[22px] w-[22px]" />
                  </span>
                  <span className="max-w-[170px] text-[13px] font-semibold uppercase tracking-[0.06em] text-navy-200 sm:text-[14px]">
                    {label}
                  </span>
                </div>
                <p className="mt-6 text-[23px] font-semibold leading-[1.25] tracking-[-0.015em]">{title}</p>
                <p className="mt-2 text-[16px] leading-[1.55] text-white/85">{body}</p>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-auto inline-flex w-fit items-center gap-2 pt-7 text-[16px] font-semibold hover:underline hover:underline-offset-4"
                >
                  {cta}
                  <ExternalLink aria-hidden="true" strokeWidth={1.75} className="h-4 w-4" />
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
      </Container>
    </section>
  );
}
