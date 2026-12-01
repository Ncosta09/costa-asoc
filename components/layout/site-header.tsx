"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowRight, Phone } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/ui/logo";
import { MobileDrawer } from "@/components/layout/mobile-drawer";
import { isCampaignRoute } from "@/components/layout/hide-on-routes";
import { site, navLinks } from "@/content/site";
import { cn } from "@/lib/utils";

// El rediseño saca "Inicio" del nav (el logo ya lleva a la home); el footer lo conserva.
const headerLinks = navLinks.filter((l) => l.href !== "/");

/** Alto del header. El hero de la home se sube lo mismo (`-mt-[72px] lg:-mt-[96px]`)
 *  para quedar debajo: si cambia uno, cambiar el otro (components/home/hero.tsx). */
const HEADER_HEIGHT_CLASS = "h-[72px] lg:h-[96px]";

export function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  // Landing de Ads: sin nav, sin menú y sin CTA a /contacto (serían fugas).
  // Queda el logo y el teléfono, que es una conversión en sí misma.
  const campaign = isCampaignRoute(pathname);
  // En la home el header va transparente y en blanco sobre el video del hero
  // hasta que se scrollea; en el resto de las páginas, navy sobre claro.
  const overHero = pathname === "/" && !scrolled;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-40 w-full transition-[background-color,backdrop-filter,border-color,color] duration-300 ease-[var(--ease-out-soft)]",
        overHero
          ? "border-b border-transparent bg-transparent text-white [--ring:#fff] [--surface:var(--color-navy-900)]"
          : scrolled
            ? "border-b border-cream-300/70 bg-white/85 text-navy-900 backdrop-blur-md supports-[backdrop-filter]:bg-white/75"
            : "border-b border-transparent bg-transparent text-navy-900",
      )}
    >
      <Container
        className={cn(
          "grid grid-cols-[1fr_auto_1fr] items-center gap-6 xl:max-w-[80rem]",
          HEADER_HEIGHT_CLASS,
        )}
      >
        <Link
          href="/"
          aria-label="Costa & Asociados, ir al inicio"
          className="-m-1 inline-flex items-center justify-self-start rounded-sm p-1"
        >
          <Logo />
        </Link>

        {campaign ? null : (
          <nav aria-label="Principal" className="hidden justify-self-center lg:block">
            <ul className="flex items-center gap-2 xl:gap-4">
              {headerLinks.map((link) => {
                const active = pathname.startsWith(link.href);
                return (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "relative inline-flex items-center px-3 py-2 text-[17px] transition-opacity duration-200",
                        overHero ? "text-white/85 hover:text-white" : "text-navy-900/80 hover:text-navy-900",
                        active && (overHero ? "text-white" : "text-navy-900"),
                      )}
                    >
                      {link.label}
                      {active ? (
                        <span
                          aria-hidden="true"
                          className="absolute inset-x-3 bottom-0.5 h-[2px] rounded-full bg-current"
                        />
                      ) : null}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
        )}

        <div className="col-start-3 flex items-center gap-4 justify-self-end">
          <a
            href={site.contact.phoneHref}
            className={cn(
              "items-center gap-2 whitespace-nowrap rounded-full py-2 text-[17px] transition-opacity hover:opacity-80",
              campaign ? "inline-flex" : "hidden xl:inline-flex",
            )}
          >
            <Phone aria-hidden="true" strokeWidth={1.75} className="h-[18px] w-[18px]" />
            <span>
              <span className="sr-only">Llamar al </span>
              {site.contact.phone}
            </span>
          </a>
          {campaign ? null : (
            <>
              <Button
                href="/contacto"
                variant={overHero ? "light" : "primary"}
                size="lg"
                className="hidden lg:inline-flex"
              >
                Solicitar propuesta
                <ArrowRight aria-hidden="true" strokeWidth={2} className="h-[18px] w-[18px]" />
              </Button>
              <Button
                href="/contacto"
                variant={overHero ? "light" : "primary"}
                size="sm"
                className="hidden sm:inline-flex lg:hidden"
              >
                Solicitar propuesta
              </Button>
              <MobileDrawer tone={overHero ? "light" : "dark"} />
            </>
          )}
        </div>
      </Container>
    </header>
  );
}
