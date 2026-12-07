import Image from "next/image";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Reveal } from "@/components/ui/reveal";
import { AttendedBy } from "@/components/ui/attended-by";
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon";
import { site } from "@/content/site";
import { SuppliersNote } from "@/components/contacto/direct-contact";

const rows = [
  { icon: Phone, label: "Teléfono y WhatsApp", value: site.contact.phone, href: site.contact.phoneHref },
  { icon: Mail, label: "Email", value: site.contact.email, href: site.contact.emailHref },
  {
    icon: MapPin,
    label: "Oficina",
    value: "Campana 4710, piso 6° “B”, Villa Devoto, CABA",
    href: site.social.googleBusiness,
    external: true,
  },
  {
    icon: Clock,
    label: "Horario",
    value: "Lunes a viernes, de 8 a 18 hs",
    note: "Guardia para emergencias fuera de horario.",
  },
] as const;

export function ContactoDirecto() {
  return (
    <section className="bg-cream-100 py-20 sm:py-24 lg:py-[120px]">
      <Container className="xl:max-w-[80rem]">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-center lg:gap-20">
          <Reveal className="w-full lg:w-[560px] lg:shrink-0">
            <div className="relative aspect-square w-full overflow-hidden rounded-[20px] bg-cream-200">
              {/* TODO(figma): reemplazar por la foto de Gabriel con un propietario (cd01)
                  cuando esté la sesión de fotos; ahora es la foto de stock del Figma. */}
              <Image
                src="https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=1200&q=80"
                alt="Apretón de manos sobre un escritorio con documentos"
                fill
                sizes="(min-width: 1024px) 560px, 100vw"
                className="object-cover"
              />
            </div>
          </Reveal>

          <Reveal delay={0.06} className="flex flex-1 flex-col items-start gap-6">
            <Eyebrow>Contacto directo</Eyebrow>
            <h2 className="font-display text-[32px] leading-[1.15] tracking-[-0.035em] text-navy-900 sm:text-[44px] sm:leading-[1.2]">
              ¿Prefieren hablar
              <br className="hidden sm:block" /> directamente?
            </h2>
            <AttendedBy />

            <ul className="w-full">
              {rows.map((row) => {
                const Icon = row.icon;
                const content = (
                  <>
                    <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-navy-900 text-white">
                      <Icon aria-hidden="true" strokeWidth={1.75} className="h-[22px] w-[22px]" />
                    </span>
                    <span className="flex min-w-0 flex-col gap-0.5">
                      <span className="text-[14px] text-ink-700">{row.label}</span>
                      <span className="break-words text-[17px] font-semibold leading-[1.4] text-navy-900 sm:text-[20px]">
                        {row.value}
                      </span>
                      {"note" in row ? <span className="text-[15px] text-ink-900">{row.note}</span> : null}
                    </span>
                  </>
                );
                return (
                  <li key={row.label} className="border-t border-cream-300">
                    {"href" in row ? (
                      <a
                        href={row.href}
                        {...("external" in row ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                        className="flex items-center gap-4 py-[18px] hover:[&_span.font-semibold]:underline hover:[&_span.font-semibold]:underline-offset-4"
                      >
                        {content}
                      </a>
                    ) : (
                      <div className="flex items-center gap-4 py-[18px]">{content}</div>
                    )}
                  </li>
                );
              })}
            </ul>

            <div className="flex w-full flex-col gap-2.5 border-t border-cream-300 pt-5 sm:flex-row">
              <Button href={`${site.contact.whatsappHref}?text=${encodeURIComponent(site.contact.whatsappText)}`} variant="primary" size="lg">
                Escribir por WhatsApp
                <WhatsAppIcon className="h-[18px] w-[18px] text-current" />
              </Button>
              <Button href={site.contact.phoneHref} variant="secondary" size="lg">
                <Phone aria-hidden="true" strokeWidth={1.75} className="h-5 w-5" />
                Llamar
              </Button>
            </div>
            <SuppliersNote />
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
