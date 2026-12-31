import { PropuestaLanding, propuestaMetadata } from "@/components/propuesta/propuesta-landing";
import { propuestaVariants } from "@/content/propuesta";

/**
 * Variante de la landing de Ads para el grupo "Administrador CABA" (quienes buscan
 * administrador o quieren cambiarlo). Mismas reglas que `app/propuesta/page.tsx`:
 * `noindex` por meta tag, fuera del sitemap y sin links desde el sitio.
 */

export const metadata = propuestaMetadata(propuestaVariants.administrador);

export default function PropuestaAdministradorPage() {
  return <PropuestaLanding variant={propuestaVariants.administrador} />;
}
