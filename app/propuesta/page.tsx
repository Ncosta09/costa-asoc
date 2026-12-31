import { PropuestaLanding, propuestaMetadata } from "@/components/propuesta/propuesta-landing";
import { propuestaVariants } from "@/content/propuesta";

/**
 * Landing de Google Ads (doc 08, "Landing dedicada /propuesta").
 *
 * - `noindex` por meta tag y NO bloqueada en robots.txt: si se bloquea, Googlebot no
 *   puede leer el noindex. Tampoco va al sitemap ni se linkea desde el nav o el footer.
 * - Sin nav ni footer del sitio (ver `components/layout/hide-on-routes.tsx`).
 * - El pedido arriba: en desktop el formulario ocupa la columna derecha del hero; en
 *   mobile va apenas debajo del H1 y de WhatsApp/teléfono, que convierten más.
 */

export const metadata = propuestaMetadata(propuestaVariants.base);

export default function PropuestaPage() {
  return <PropuestaLanding variant={propuestaVariants.base} />;
}
