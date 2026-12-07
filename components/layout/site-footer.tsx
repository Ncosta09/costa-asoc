import Link from "next/link";
import { ArrowRight, Clock, Landmark, Mail, MapPin, Phone, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/ui/logo";
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon";
import { HideOnCampaignRoutes } from "@/components/layout/hide-on-routes";
import { site, navLinks } from "@/content/site";

// Isotipo "al corte" de fondo (Figma: 1073x687, opacity 8%, celeste). Decorativo.
const ISOTIPO_AL_CORTE =
  "M745.129 0C895.41 0.00103285 1023.25 98.2441 1068.27 234.071L1068.79 235.821C1073.57 253.887 1059.84 271.948 1040.92 271.949H669.448C654.54 271.948 641.421 262.131 636.95 247.866L635.219 242.55C617.174 188.682 584.848 141.36 542.756 105.081C476.417 162.329 434.257 247.111 434.257 341.57C434.259 436.028 476.417 520.807 542.796 578.052C584.327 542.241 616.375 495.606 634.53 442.574L635.002 441.286C640.073 428.151 652.627 419.307 666.82 419.306H1038.1C1057.91 419.307 1072.03 439.021 1065.21 457.769C1017.71 589.061 892.163 683.084 745.129 683.084C669.382 683.084 599.333 658.114 542.712 615.955C486.131 658.069 416.135 683.084 340.432 683.084C146.614 683.084 -9.92427 519.699 0.491352 323.009C9.76295 148.325 151.675 7.60309 325.892 0.326118C407.172 -3.09779 482.548 22.2932 542.756 67.0935C599.372 24.9728 669.382 0.00074626 745.129 0ZM29.6788 336.374C29.6164 338.121 29.5596 339.822 29.5596 341.57C29.564 513.521 169.016 653.442 340.432 653.442C406.886 653.442 468.51 632.39 519.093 596.569C449.004 533.988 404.713 442.888 404.711 341.57C404.711 339.821 404.769 338.067 404.83 336.374H29.6788ZM663.48 448.949C644.451 506.429 610.645 557.155 566.53 596.596C617.112 632.359 678.707 653.442 745.129 653.442C878.907 653.442 993.226 568.168 1036.95 448.949H663.48ZM340.432 29.6549C180.729 29.6567 48.811 151.07 31.4936 306.73H406.542C415.412 219.47 457.123 141.842 519.088 86.5243C468.502 50.7373 406.883 29.6555 340.432 29.6549ZM745.129 29.6549C678.667 29.6556 617.072 50.7368 566.53 86.5301C612.695 127.796 647.609 181.493 666.065 242.306H1039.79C998.359 118.817 881.955 29.656 745.129 29.6549Z";

function LinkedInIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor" className={className}>
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45Z" />
    </svg>
  );
}

const iconClass = "mt-[3px] h-5 w-5 shrink-0 text-white/90";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    // En /propuesta (landing de Ads) el footer con links no va: la página trae uno propio.
    <HideOnCampaignRoutes>
      <footer className="bg-cream-100 p-2 sm:p-4">
        <div data-surface="dark" className="relative isolate overflow-hidden rounded-[24px] bg-[#050607] px-6 pb-[76px] pt-14 sm:pb-8 text-white [--ring:#fff] [--surface:#050607] sm:rounded-[32px] sm:px-10 sm:pt-20 lg:flex lg:min-h-[640px] lg:flex-col lg:justify-between lg:px-[112px] lg:pb-10 lg:pt-24">
          <svg
            aria-hidden="true"
            viewBox="0 0 1073.4 686.976"
            className="pointer-events-none absolute -z-10 left-[30%] top-[45%] h-auto w-[900px] opacity-[0.08] sm:left-[38%] lg:left-[38%] lg:top-[140px] lg:w-[1073px]"
            fill="#C5D5EA"
          >
            <path d={ISOTIPO_AL_CORTE} fillRule="evenodd" clipRule="evenodd" />
          </svg>

          <div className="flex flex-col gap-12 lg:flex-row lg:gap-[72px]">
            <div className="flex flex-col items-start gap-6 lg:flex-1">
              <Logo size="lg" />
              <p className="max-w-[320px] text-[16px] leading-[1.6] text-white/78">
                Estudio contable matriculado · CABA. Administración profesional de consorcios desde{" "}
                {site.founded}.
              </p>
              <Button href="/contacto" variant="light" size="lg">
                Solicitar propuesta
                <ArrowRight aria-hidden="true" strokeWidth={2} className="h-[18px] w-[18px]" />
              </Button>
              <ul className="flex gap-3">
                <li>
                  <a
                    href={site.principal.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`LinkedIn de ${site.principal.name}`}
                    className="inline-flex h-12 w-12 items-center justify-center rounded-full border-2 border-white transition-colors hover:bg-white hover:text-[#050607]"
                  >
                    <LinkedInIcon className="h-5 w-5" />
                  </a>
                </li>
                <li>
                  <a
                    href={`${site.contact.whatsappHref}?text=${encodeURIComponent(site.contact.whatsappText)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Escribir por WhatsApp"
                    className="group inline-flex h-12 w-12 items-center justify-center rounded-full border-2 border-white transition-colors hover:bg-white"
                  >
                    <WhatsAppIcon className="h-5 w-5 text-white group-hover:text-[#050607]" />
                  </a>
                </li>
              </ul>
            </div>

            <div className="grid grid-cols-1 gap-10 sm:grid-cols-[auto_auto] sm:gap-x-14 lg:flex lg:gap-14">
              <nav aria-label="Pie de página">
                <h2 className="text-[17px] font-semibold">Navegación</h2>
                <ul className="mt-3.5 flex flex-col gap-1">
                  {navLinks.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="inline-block py-1 text-[16px] text-white/78 transition-colors hover:text-white"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>

              <div>
                <h2 className="text-[17px] font-semibold">Matrículas</h2>
                <ul className="mt-4 flex flex-col gap-4">
                  {site.registries.map((r, i) => {
                    const Icon = i === 0 ? ShieldCheck : Landmark;
                    const full = r.short.startsWith("CAPHAI")
                      ? "Cámara Argentina de Propiedad Horizontal"
                      : r.full;
                    return (
                      <li key={r.label}>
                        <a
                          href={r.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group flex gap-3"
                        >
                          <Icon aria-hidden="true" strokeWidth={1.75} className={iconClass} />
                          <span className="flex max-w-[190px] flex-col gap-0.5 leading-[1.5]">
                            <span className="text-[16px] font-medium text-white/92 group-hover:underline group-hover:underline-offset-4">
                              {r.short}
                            </span>
                            <span className="text-[15px] text-white/70">{full}</span>
                          </span>
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </div>

              <div className="sm:col-span-2 lg:col-span-1">
                <h2 className="text-[17px] font-semibold">Contacto</h2>
                <ul className="mt-4 flex flex-col gap-3.5 text-[16px] font-medium leading-[1.5] text-white/92">
                  <li>
                    <a
                      href={site.social.googleBusiness}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex gap-3"
                    >
                      <MapPin aria-hidden="true" strokeWidth={1.75} className={iconClass} />
                      <span className="flex flex-col">
                        <span className="group-hover:underline group-hover:underline-offset-4">
                          Campana 4710, piso 6° “B”
                        </span>
                        <span className="text-[15px] font-normal text-white/70">Villa Devoto · CABA</span>
                      </span>
                    </a>
                  </li>
                  <li>
                    <a href={site.contact.phoneHref} className="flex gap-3 hover:underline hover:underline-offset-4">
                      <Phone aria-hidden="true" strokeWidth={1.75} className={iconClass} />
                      {site.contact.phone}
                    </a>
                  </li>
                  <li>
                    <a href={site.contact.emailHref} className="flex gap-3 break-all hover:underline hover:underline-offset-4">
                      <Mail aria-hidden="true" strokeWidth={1.75} className={iconClass} />
                      {site.contact.email}
                    </a>
                  </li>
                  <li className="text-[15px] font-normal text-white/70">
                    {site.contact.suppliersNote}{" "}
                    <a
                      href={`${site.contact.emailHref}?subject=${encodeURIComponent("Propuesta de proveedor")}`}
                      className="break-all underline underline-offset-2 hover:no-underline"
                    >
                      {site.contact.email}
                    </a>
                    .
                  </li>
                  <li className="flex gap-3">
                    <Clock aria-hidden="true" strokeWidth={1.75} className={iconClass} />
                    {site.hours.label}
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="mt-14 flex flex-col gap-5 lg:mt-24">
            <div className="h-px w-full bg-white/14" />
            <div className="flex flex-col gap-2 text-[14px] text-white/62 lg:flex-row lg:items-center lg:gap-8">
              <p>
                © {year} {site.legalName}. Todos los derechos reservados.
              </p>
              {/* Firma del estudio que hizo el sitio. Sin nofollow ni noreferrer a propósito:
                  el enlace transfiere autoridad y la visita se ve como referida.
                  Va a la izquierda (y con pb extra en mobile) porque el WhatsApp flotante
                  ocupa la esquina inferior derecha y la taparía. */}
              <p>
                Diseño y desarrollo web por{" "}
                <a
                  href="https://www.justzigzag.com/"
                  target="_blank"
                  rel="noopener"
                  className="font-semibold text-white/92 underline decoration-white/30 underline-offset-4 transition-colors hover:text-white hover:decoration-white"
                >
                  JUSTZIGZAG
                </a>
              </p>
            </div>
          </div>
        </div>
      </footer>
    </HideOnCampaignRoutes>
  );
}
