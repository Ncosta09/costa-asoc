import { Phone } from "lucide-react";
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon";
import { CallbackRequest } from "@/components/contacto/callback-request";
import { site } from "@/content/site";
import { cn } from "@/lib/utils";

/**
 * WhatsApp y teléfono, con el mismo peso visual entre sí y frente al formulario.
 * GA4 a 90 días: en este rubro escriben o llaman antes que completar un form.
 *
 * Los clicks los mide el listener delegado de `components/analytics/analytics.tsx`
 * (`wa.me` → whatsapp_click, `tel:` → phone_click). No hay que cablear nada acá:
 * alcanza con que los href sigan siendo `wa.me/...` y `tel:...`.
 *
 * Con `callbackFallbackHref` suma "Prefiero que me llamen" (solo /propuesta, tono
 * claro): despliega un pedido de llamada inline; sin JS es un link a ese ancla.
 */

const MENSAJE = site.contact.whatsappText;

const base =
  "inline-flex h-14 w-full items-center justify-center gap-2.5 rounded-full px-4 text-[16px] font-semibold transition-[background-color,color,transform] duration-200 ease-[var(--ease-out-soft)] active:translate-y-px focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--surface,var(--color-cream-50))] focus-visible:ring-[var(--ring,var(--color-navy-900))]";

const tones = {
  light: "bg-navy-900 text-sky-100 hover:bg-navy-700",
  dark: "bg-navy-200 text-navy-900 hover:bg-white",
} as const;

type DirectContactProps = {
  tone?: keyof typeof tones;
  /** Muestra debajo el número y el horario de atención. */
  showDetails?: boolean;
  /** Activa "Prefiero que me llamen"; es el ancla del formulario principal. */
  callbackFallbackHref?: string;
  /** Línea "¿Sos proveedor?" que deriva a los proveedores al mail. */
  showSuppliersNote?: boolean;
  className?: string;
};

export function SuppliersNote({
  tone = "light",
  className,
}: {
  tone?: keyof typeof tones;
  className?: string;
}) {
  return (
    <p
      className={cn(
        "mt-2 text-[13px] leading-snug",
        tone === "dark" ? "text-cream-100/75" : "text-ink-700",
        className,
      )}
    >
      {site.contact.suppliersNote}{" "}
      <a
        href={`${site.contact.emailHref}?subject=${encodeURIComponent("Propuesta de proveedor")}`}
        className="underline underline-offset-2 hover:no-underline"
      >
        {site.contact.email}
      </a>
      .
    </p>
  );
}

export function DirectContact({
  tone = "light",
  showDetails = true,
  callbackFallbackHref,
  showSuppliersNote = true,
  className,
}: DirectContactProps) {
  return (
    <div className={className}>
      <div className="grid grid-cols-2 gap-3">
        <a
          href={`${site.contact.whatsappHref}?text=${encodeURIComponent(MENSAJE)}`}
          target="_blank"
          rel="noopener noreferrer"
          className={cn(base, tones[tone])}
        >
          <WhatsAppIcon className="h-[18px] w-[18px]" />
          WhatsApp
        </a>
        <a href={site.contact.phoneHref} className={cn(base, tones[tone])}>
          <Phone aria-hidden="true" strokeWidth={1.75} className="h-4 w-4" />
          Llamar
        </a>
      </div>
      {callbackFallbackHref ? (
        <CallbackRequest fallbackHref={callbackFallbackHref} baseClassName={base} />
      ) : null}
      {showDetails ? (
        <p
          className={cn(
            "mt-2.5 text-[13px] leading-snug",
            tone === "dark" ? "text-cream-100/75" : "text-ink-700",
          )}
        >
          {site.contact.phone} · {site.hours.label}
        </p>
      ) : null}
      {showSuppliersNote ? <SuppliersNote tone={tone} /> : null}
    </div>
  );
}
