import { honorariosFaq, servicesFaq, type FaqItem } from "@/content/faq";
import { serviceCategories, type Service } from "@/content/services";
import { site } from "@/content/site";
import { getPostBySlug } from "@/lib/blog";

/**
 * Variantes de la landing de Google Ads: una URL por grupo de anuncios, un solo
 * componente (`components/propuesta/propuesta-landing.tsx`).
 *
 * Importar solo desde server components: `lib/blog` lee el disco con `fs`.
 */

export type PropuestaSection = "incluye" | "zonas" | "cambio";

export type PropuestaVariant = {
  path: string;
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  h1: string;
  lede: string;
  /** Orden de las secciones entre el hero y las preguntas frecuentes. */
  sections: readonly PropuestaSection[];
  cambioTitle?: string;
  faq: readonly FaqItem[];
};

const CAMBIO_POST = "como-cambiar-de-administrador-de-consorcio";

/**
 * Preguntas legales tomadas del post, para que el texto viva en un solo lugar.
 * Si el post o la pregunta cambian de nombre, el build falla en vez de publicar
 * la landing incompleta.
 */
function faqFromPost(slug: string, questions: readonly string[]): FaqItem[] {
  const faq = getPostBySlug(slug)?.faq ?? [];
  return questions.map((question) => {
    const item = faq.find((f) => f.question === question);
    if (!item) throw new Error(`/propuesta: falta la pregunta "${question}" en el post ${slug}`);
    return item;
  });
}

const cuentasFaq = servicesFaq[1]!;
const cambioFaq = servicesFaq[2]!;
const solicitarFaq = servicesFaq[5]!;

export const propuestaVariants = {
  base: {
    path: "/propuesta",
    metaTitle: "Administración de consorcios en CABA",
    metaDescription:
      "Administración de consorcios en CABA con un Contador Público al frente. Cuentas a nombre del consorcio y período de evaluación sin penalidades.",
    eyebrow: `Estudio contable · Desde ${site.founded}`,
    h1: "Administración de consorcios en CABA",
    lede: "Un estudio contable con un Contador Público al frente: cuentas a nombre del consorcio, rendición clara y período de evaluación sin penalidades.",
    sections: ["incluye", "zonas", "cambio"],
    faq: [cuentasFaq, cambioFaq, honorariosFaq, solicitarFaq],
  },
  administrador: {
    path: "/propuesta/administrador-de-consorcios",
    metaTitle: "Administrador de consorcios en CABA",
    metaDescription:
      "¿Buscan administrador de consorcios en CABA? Estudio contable con un Contador Público al frente. Cuentas a nombre del consorcio y evaluación sin penalidades.",
    eyebrow: "Para consejos y propietarios",
    h1: "¿Buscan administrador de consorcios en CABA?",
    lede: "Un estudio contable para consorcios que quieren cambiar de administrador. Con un Contador Público al frente, cuentas a nombre del consorcio y período de evaluación sin penalidades.",
    sections: ["cambio", "incluye", "zonas"],
    cambioTitle: "Cambiar de administrador en cuatro pasos",
    faq: [
      ...faqFromPost(CAMBIO_POST, [
        "¿Quién decide el cambio de administrador de un consorcio?",
        "¿Se puede remover al administrador antes de que venza su mandato?",
        "¿Qué documentación debe entregar el administrador saliente, y en qué plazo?",
      ]),
      cambioFaq,
      cuentasFaq,
      honorariosFaq,
    ],
  },
} as const satisfies Record<string, PropuestaVariant>;

const services = serviceCategories.flatMap((c) => c.services);

/** Servicios de "Qué incluye", con las descripciones publicadas en /servicios. */
export const propuestaServices: Service[] = [
  "Liquidación mensual de expensas",
  "Control financiero y presupuestario",
  "Supervisión de personal y liquidación de haberes",
  "Coordinación de reparaciones y obras",
  "Convocatoria y asistencia a asambleas",
  "Cumplimiento legal, laboral e impositivo",
].map((title) => {
  const service = services.find((s) => s.title === title);
  if (!service) throw new Error(`/propuesta: falta el servicio "${title}" en content/services.ts`);
  return service;
});
