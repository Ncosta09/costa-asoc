"use client";

import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { site } from "@/content/site";
import { cn } from "@/lib/utils";
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon";

/**
 * CTA persistente de WhatsApp, anclado abajo a la derecha.
 *
 * NO es un widget de chat que salta al entrar (eso está prohibido por el brief).
 * Aparece recién cuando el CTA del hero se fue de pantalla, que es justo donde
 * arranca la zona sin ningún pedido: medido el 2026-09-18 en `/servicios`, son
 * 7,6 pantallas seguidas a 390x844 sin una sola acción de conversión.
 *
 * Aparece cuando el visitante pasó el primer viewport. Al volver arriba se esconde:
 * ahí el CTA del hero ya está a la vista y el flotante sobra.
 *
 * Banner de cookies: mientras está abierto, el botón se sube por encima de él
 * (`--consent-offset`, que publica `consent-banner.tsx`) en vez de quedar tapado.
 * Antes esperaba a que se resolviera el banner y quedaba sin WhatsApp hasta elegir.
 *
 * El click lo mide solo el listener delegado de `components/analytics/analytics.tsx`,
 * que engancha cualquier `href` con `wa.me` y emite `whatsapp_click`. No hay que
 * cablear nada acá.
 */

const MENSAJE = "Hola, escribo por la administración de nuestro consorcio.";

export function WhatsAppFloat() {
  const [pasoElHero, setPasoElHero] = useState(false);
  // Sobre secciones oscuras (data-surface="dark") el botón se invierte a blanco.
  const [sobreOscuro, setSobreOscuro] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let frame = 0;
    const medir = () => {
      frame = 0;
      setPasoElHero(window.scrollY > window.innerHeight * 0.8);
      const el = ref.current;
      if (el) {
        const r = el.getBoundingClientRect();
        const hit = document
          .elementsFromPoint(r.left + r.width / 2, r.top + r.height / 2)
          .find((n) => !el.contains(n));
        setSobreOscuro(Boolean(hit?.closest('[data-surface="dark"]')));
      }
    };
    const onScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(medir);
    };
    medir();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  const visible = pasoElHero;

  return (
    <div
      ref={ref}
      className={cn(
        "fixed right-4 z-[60] sm:right-6 [--float-gap:1rem] sm:[--float-gap:1.5rem]",
        // Sin banner: 1rem (+ safe area) / 1.5rem del borde. Con banner: encima de él.
        "bottom-[calc(var(--consent-offset,env(safe-area-inset-bottom,0px))+var(--float-gap))]",
        "transition-[bottom,opacity,transform] duration-300 ease-[var(--ease-out-soft)] motion-reduce:transition-none",
        visible
          ? "translate-y-0 opacity-100"
          : "pointer-events-none translate-y-2 opacity-0",
      )}
      // Mientras está oculto no debe ser alcanzable por teclado ni por lectores.
      inert={!visible}
    >
      <Button
        href={`${site.contact.whatsappHref}?text=${encodeURIComponent(MENSAJE)}`}
        variant={sobreOscuro ? "light" : "navy"}
        size="default"
        // El ring del botón asume superficie cream. Acá flota sobre cualquier
        // fondo, así que el offset se apaga y el ring se dibuja en cream.
        className={cn(
          "shadow-elevated ring-1 focus-visible:ring-offset-0",
          sobreOscuro
            ? "bg-white ring-navy-900/10 hover:bg-navy-100 focus-visible:ring-navy-900"
            : "ring-white/25 focus-visible:ring-white",
        )}
      >
        <WhatsAppIcon className="h-[18px] w-[18px]" />
        Escribir por WhatsApp
      </Button>
    </div>
  );
}
