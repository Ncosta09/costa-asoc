import type { Metadata } from "next";
import Image from "next/image";
import {
  Anchor,
  BadgeCheck,
  Building2,
  Calculator,
  House,
  KeyRound,
  Landmark,
  Luggage,
  MapPin,
  Plane,
} from "lucide-react";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { RelatedPosts } from "@/components/blog/related-posts";
import { FaqSection } from "@/components/ui/faq-section";
import { buildMetadata } from "@/lib/seo";
import { barrioServiceSchema, breadcrumbSchema } from "@/lib/schema";
import { site } from "@/content/site";
import type { FaqItem } from "@/content/faq";
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon";

export const metadata: Metadata = buildMetadata({
  title: "Administración de Consorcios en Puerto Madero",
  description:
    "Torres y docks de Puerto Madero con dueños a distancia, inquilinos y alquiler temporario: contadores con RPA 8192 que ordenan asambleas, avisos y reglamento.",
  path: "/administracion-de-consorcios-puerto-madero",
});

const linkClass =
  "font-medium text-terra-700 underline decoration-terra-700/30 underline-offset-4 transition-colors hover:decoration-terra-700";
const sourceLinkClass =
  "underline decoration-ink-700/30 underline-offset-2 hover:decoration-ink-700";

const CCYC_URL =
  "https://servicios.infoleg.gob.ar/infolegInternet/anexos/235000-239999/235975/texact.htm";
const LEY_6255_URL = "https://boletinoficial.buenosaires.gob.ar/normativaba/norma/501695";
const REGISTRO_ATT_URL = "https://turismo.buenosaires.gob.ar/es/alquileres-temporarios";
const FICHA_BARRIO_URL = "https://buenosaires.gob.ar/laciudad/barrios/puerto-madero";
const MUJERES_PM_URL = "https://turismo.buenosaires.gob.ar/es/article/las-mujeres-de-puerto-madero";

// FAQ propia de la landing: ángulo propietarios a distancia, ocupantes y alquiler temporario.
// Sin honorarios, cambio de administrador, auditoría, amenities ni fachadas (ya están en las otras landings).
const puertoMaderoFaq: FaqItem[] = [
  {
    question: "Vivo fuera del país. ¿Dónde me tienen que llegar las convocatorias?",
    answer:
      "La forma de convocar y de notificar la fija el reglamento de propiedad horizontal (artículo 2056, inciso m, del Código Civil y Comercial). Si no quieren recibirlas en la unidad, el artículo 2046 los obliga a notificar de manera fehaciente al administrador un domicilio especial distinto. Sin ese aviso, la convocatoria va a la unidad funcional.",
  },
  {
    question: "Si no puedo ir a la asamblea, ¿cómo cuenta mi voto?",
    answer:
      "Pueden mandar a alguien con carta poder, dentro del límite de poderes por persona que fije el reglamento (artículo 2056, inciso n). Y aunque no vayan, las decisiones que proponga la mayoría de los presentes se les tienen que comunicar por medio fehaciente: quedan aprobadas a los quince días de notificadas, salvo que los ausentes se opongan antes por el mismo medio y con mayoría suficiente (artículo 2060).",
  },
  {
    question: "El inquilino de una unidad no respeta el reglamento. ¿Qué puede hacer el consorcio?",
    answer:
      "Las prohibiciones del artículo 2047 alcanzan a propietarios y ocupantes por igual. Ante una infracción, el artículo 2069 le da al consorcio, y a cualquier propietario afectado, una acción para hacerla cesar por la vía procesal más breve. Si el infractor es un ocupante no propietario y las infracciones se repiten, puede ser desalojado.",
  },
  {
    question: "¿El consorcio puede prohibir el alquiler temporario turístico?",
    answer:
      "La Ley 6255 de la Ciudad dice que la actividad no debe estar prohibida por el reglamento de copropiedad, así que lo primero es leer qué destino le da el reglamento a las unidades. Si la intención es prohibirla o limitarla con una reforma, el artículo 2057 del Código Civil y Comercial pide dos tercios de la totalidad de los propietarios. Y si la reforma suprime o limita derechos de las unidades más allá del funcionamiento cotidiano, el artículo 2061 exige además la conformidad expresa de sus titulares.",
  },
  {
    question: "Un propietario alquila por noche. ¿Qué le tiene que avisar al consorcio?",
    answer:
      "Según el artículo 14 de la Ley 6255, el anfitrión tiene que notificar al consorcio por los canales habituales que la unidad se ofrece en alquiler temporario turístico, informarle al huésped que existe un reglamento de copropiedad y dejarle una copia a disposición. La ley también le exige inscribir la unidad en el registro del Ente de Turismo, contratar un seguro de responsabilidad civil por daños a terceros y publicar el número de inscripción en cada anuncio.",
  },
];

// Las cuatro figuras que conviven en un mismo edificio y qué norma rige a cada una.
const figuras = [
  {
    icon: House,
    quien: "El propietario que vive en la unidad",
    texto:
      "Cumple el reglamento, conserva su unidad, paga las expensas en la proporción de su parte indivisa y deja entrar para reparar partes comunes cuando hace falta.",
    norma: "CCyC, art. 2046",
  },
  {
    icon: Plane,
    quien: "El propietario que vive en otro lado",
    texto:
      "Tiene las mismas obligaciones. Si quiere recibir los avisos en otro domicilio, lo tiene que notificar de forma fehaciente al administrador. No se libera de las expensas por no usar la unidad ni por abandonarla.",
    norma: "CCyC, arts. 2046, inc. f) y 2049",
  },
  {
    icon: KeyRound,
    quien: "El inquilino u ocupante",
    texto:
      "Las prohibiciones del edificio lo alcanzan igual que al dueño. Si las infringe en forma reiterada, puede ser desalojado. Las expensas siguen siendo deuda del propietario frente al consorcio.",
    norma: "CCyC, arts. 2047 y 2069",
  },
  {
    icon: Luggage,
    quien: "El huésped de un alquiler temporario",
    texto:
      "Se aloja entre una noche y tres meses en una unidad con destino habitacional. El anfitrión tiene que informarle que existe un reglamento de copropiedad y darle acceso a una copia.",
    norma: "Ley 6255 CABA, arts. 2 y 14",
  },
];

// Recorrido de una asamblea cuando buena parte de los propietarios no vive en el edificio.
const pasosAsamblea = [
  {
    titulo: "La convocatoria llega a donde corresponde",
    texto:
      "El reglamento fija cómo se convoca, con qué periodicidad y cómo se notifica. Si un propietario informó un domicilio especial, la citación va ahí.",
    norma: "Arts. 2056, inc. m) y 2046, inc. f)",
  },
  {
    titulo: "Un orden del día que no deja temas afuera",
    texto:
      "Tiene que estar redactado en forma precisa y completa. Tratar otro tema es nulo, salvo que estén presentes todos los propietarios y acepten por unanimidad.",
    norma: "Art. 2059",
  },
  {
    titulo: "Cartas poder, con el límite del reglamento",
    texto:
      "Quien no puede ir puede hacerse representar. El reglamento puede limitar cuántos poderes junta cada titular de unidad.",
    norma: "Art. 2056, inc. n)",
  },
  {
    titulo: "Mayorías sobre el total, no sobre los presentes",
    texto:
      "La mayoría absoluta se calcula sobre la totalidad de los propietarios, con doble exigencia: cantidad de unidades y partes proporcionales indivisas.",
    norma: "Art. 2060",
  },
  {
    titulo: "Los ausentes tienen quince días",
    texto:
      "Lo que proponga la mayoría de los presentes se comunica a los ausentes por medio fehaciente y queda aprobado a los quince días, salvo que se opongan antes con mayoría suficiente.",
    norma: "Art. 2060",
  },
  {
    titulo: "Treinta días para impugnar",
    texto:
      "La acción judicial de nulidad de la asamblea caduca a los treinta días contados desde la fecha de la reunión.",
    norma: "Art. 2060",
  },
];

// Obligaciones del anfitrión del art. 14 de la Ley 6255 que tocan al consorcio.
const obligacionesAnfitrion = [
  "Notificar al consorcio, por los canales habituales, que la unidad se da en alquiler temporario turístico.",
  "Ofrecerla solo si la actividad no está prohibida por el reglamento de copropiedad.",
  "Informar al huésped que existe un reglamento de copropiedad y dejarle una copia a disposición.",
  "Contratar un seguro de responsabilidad civil por daños a terceros.",
  "Inscribir la unidad en el registro del Ente de Turismo y publicar el número en cada anuncio.",
];

const barrioFacts = [
  {
    icon: Anchor,
    title: "Dieciséis docks de ladrillo",
    text: "Eduardo Madero propuso a fines del siglo XIX un puerto de diques cerrados y dos dársenas, y el presidente Roca aprobó el proyecto a fines de 1884. Entre 1900 y 1905 se levantaron dieciséis depósitos de ladrillo rojo para granos y otros productos de exportación. Hacia 1910 ya no alcanzaba, y en 1911 empezó una ampliación con dársenas en forma de peine proyectadas por el ingeniero Luis Augusto Huergo.",
  },
  {
    icon: Landmark,
    title: "De la Corporación al barrio 47",
    text: "En 1989, con la creación de la Corporación Antiguo Puerto Madero, empezó la recuperación de unas 170 hectáreas. En 1996 arrancó la venta de parcelas de la segunda etapa y, en diciembre de ese año, una ordenanza del Concejo Deliberante lo convirtió en el barrio número 47 de la Ciudad. Integra la Comuna 1 y celebra su aniversario el 8 de marzo.",
  },
  {
    icon: Building2,
    title: "Lofts, oficinas y calles con nombre de mujer",
    text: "Los docks restaurados conservan el ladrillo a la vista y las vigas de hierro fundido, y hoy alojan lofts, oficinas, restaurantes y universidades. Las calles llevan nombres de mujeres: Olga Cossettini corre junto al dique 4, y entre otras están Juana Manso, Macacha Güemes, Azucena Villaflor y Julieta Lanteri.",
  },
];

export default function PuertoMaderoPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            breadcrumbSchema([
              { name: "Inicio", url: site.url },
              {
                name: "Administración de consorcios en Puerto Madero",
                url: `${site.url}/administracion-de-consorcios-puerto-madero`,
              },
            ]),
            barrioServiceSchema(
              "Puerto Madero",
              "/administracion-de-consorcios-puerto-madero",
              metadata.description,
            ),
          ]),
        }}
      />

      {/* HERO */}
      <Section spacing="tight" className="pt-24 sm:pt-28">
        <Container>
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="max-w-[64ch] lg:col-span-7">
              <p className="eyebrow">
                Puerto Madero · Comuna 1 · CABA
              </p>
              <h1 className="mt-3 font-display text-[2.5rem] leading-[1.15] tracking-[-0.035em] text-balance text-navy-900 sm:text-[3.5rem]">
                Administración de consorcios en Puerto Madero
              </h1>
              <p className="mt-6 max-w-[58ch] text-[18px] leading-relaxed text-ink-800">
                En una torre sobre el dique pueden convivir el dueño que vive en su
                unidad, el que la alquila desde otro país, una empresa con oficinas y
                huéspedes que se quedan una semana. Ordenamos los avisos, las asambleas
                y el reglamento para que todos sepan qué les toca. Somos contadores
                públicos inscriptos en el Registro de la Ciudad.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <Button href="/contacto" variant="primary" size="lg">
                  Pedir una propuesta sin cargo
                </Button>
                <Button
                  href={`${site.contact.whatsappHref}?text=${encodeURIComponent("Hola, soy propietario / del consejo de un consorcio de __ unidades en Puerto Madero y quiero una propuesta de administración.")}`}
                  variant="secondary"
                  size="lg"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  Escribir por WhatsApp
                </Button>
              </div>

              <ul className="mt-8 flex flex-wrap items-center gap-2.5">
                {site.registries.map((r) => (
                  <li key={r.label}>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-cream-100 px-3.5 py-1.5 text-[13px] font-medium text-navy-900 ring-1 ring-cream-300">
                      <BadgeCheck aria-hidden="true" strokeWidth={1.75} className="h-3.5 w-3.5 text-terra-700" />
                      {r.short}
                    </span>
                  </li>
                ))}
                <li>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-cream-100 px-3.5 py-1.5 text-[13px] font-medium text-navy-900 ring-1 ring-cream-300">
                    <Calculator aria-hidden="true" strokeWidth={1.75} className="h-3.5 w-3.5 text-terra-700" />
                    Contadores Públicos al frente
                  </span>
                </li>
              </ul>
            </div>

            <figure className="lg:col-span-5">
              <div className="overflow-hidden rounded-[20px] border border-cream-300">
                <Image
                  src="/zonas/torres-dique-2-puerto-madero.jpg"
                  alt="Torres residenciales y un edificio bajo de departamentos sobre la orilla del Dique 2 de Puerto Madero, con el agua en primer plano"
                  width={1600}
                  height={1200}
                  priority
                  className="h-[320px] w-full object-cover sm:h-[400px] lg:h-[520px]"
                  sizes="(min-width: 1024px) 40vw, 100vw"
                />
              </div>
              <figcaption className="mt-2 text-[13px] text-ink-700/80">
                Torres sobre el Dique 2 (recorte). Foto:{" "}
                <a href="https://commons.wikimedia.org/wiki/File:Puerto_Madero_Dique_2.jpg" target="_blank" rel="noopener noreferrer" className={sourceLinkClass}>M M</a>,{" "}
                <a href="https://creativecommons.org/licenses/by-sa/2.0/deed.es" target="_blank" rel="noopener noreferrer" className={`whitespace-nowrap ${sourceLinkClass}`}>CC BY-SA 2.0</a>.
              </figcaption>
            </figure>
          </div>
        </Container>
      </Section>

      {/* QUIÉN OCUPA CADA UNIDAD */}
      <Section tone="muted" spacing="default">
        <Container>
          <Reveal>
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-16">
              <div className="lg:col-span-5">
                <p className="eyebrow">
                  Un edificio, cuatro situaciones
                </p>
                <h2 className="mt-3 font-display text-[2rem] leading-[1.15] tracking-[-0.035em] text-balance text-navy-900 sm:text-[2.5rem]">
                  Quién ocupa cada unidad y qué le pide la ley
                </h2>
              </div>
              <div className="lg:col-span-7 lg:pt-8">
                <p className="text-[16.5px] leading-relaxed text-ink-700">
                  El{" "}
                  <a href={CCYC_URL} target="_blank" rel="noopener noreferrer" className={linkClass}>
                    Código Civil y Comercial
                  </a>{" "}
                  no distingue entre el dueño que vive en la torre y el que la compró
                  como inversión: los dos tienen las mismas obligaciones. Lo que cambia
                  es cómo llegarles, y qué reglas alcanzan a quien efectivamente ocupa la
                  unidad.
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.06}>
            <ul className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {figuras.map((f) => (
                <li
                  key={f.quien}
                  className="flex flex-col card p-6"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-cream-100 ring-1 ring-cream-300">
                    <f.icon aria-hidden="true" strokeWidth={1.75} className="h-5 w-5 text-terra-700" />
                  </span>
                  <h3 className="mt-5 font-display text-[1.2rem] leading-snug text-navy-900">{f.quien}</h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-ink-700">{f.texto}</p>
                  <p className="mt-auto border-t border-cream-300 pt-4 text-[12.5px] font-medium text-terra-700">
                    <span className="sr-only">Norma: </span>
                    {f.norma}
                  </p>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.1}>
            <p className="mt-10 max-w-[72ch] text-[15.5px] leading-relaxed text-ink-700">
              En los edificios que mezclan viviendas y oficinas, el punto de partida es
              el reglamento: el artículo 2056 le exige fijar el destino de cada unidad y
              la proporción en que cada una paga las expensas. Si algunas unidades no
              tienen acceso a ciertos servicios, el reglamento puede eximirlas
              parcialmente de esos gastos (artículo 2049); sin esa cláusula, pagan como
              todas. Cómo se reparte la expensa entre dueño e inquilino lo explicamos en{" "}
              <a href="/blog/quien-paga-las-expensas-propietario-o-inquilino" className={linkClass}>
                quién paga las expensas
              </a>
              .
            </p>
          </Reveal>
        </Container>
      </Section>

      {/* LA ASAMBLEA A DISTANCIA */}
      <Section tone="default" spacing="default">
        <Container>
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
            <Reveal className="lg:col-span-4">
              <div className="lg:sticky lg:top-28">
                <p className="eyebrow">
                  Asambleas con dueños lejos
                </p>
                <h2 className="mt-3 font-display text-[2rem] leading-[1.15] tracking-[-0.035em] text-balance text-navy-900 sm:text-[2.5rem]">
                  Que una ausencia no frene una decisión
                </h2>
                <p className="mt-5 text-[16px] leading-relaxed text-ink-700">
                  Cuando muchos propietarios no están en el edificio, cada paso de la
                  asamblea tiene que estar bien hecho para que lo resuelto valga. Estas
                  son las reglas del Código Civil y Comercial que más pesan. Cómo se
                  cuentan las mayorías está en la nota sobre{" "}
                  <a href="/blog/asamblea-de-consorcio-quorum-y-mayorias" className={linkClass}>
                    quórum y mayorías
                  </a>
                  .
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.08} className="lg:col-span-8">
              <ol className="relative ml-[15px] border-l border-cream-300">
                {pasosAsamblea.map((p, i) => (
                  <li key={p.titulo} className="relative pb-8 pl-8 last:pb-0 sm:pl-10">
                    <span
                      aria-hidden="true"
                      className="absolute -left-[15px] top-0 flex h-[30px] w-[30px] items-center justify-center rounded-full bg-cream-50 text-[12.5px] font-medium tabular-nums text-terra-700 ring-1 ring-cream-300"
                    >
                      {i + 1}
                    </span>
                    <h3 className="font-display text-[1.2rem] leading-snug text-navy-900">{p.titulo}</h3>
                    <p className="mt-2 max-w-[60ch] text-[15.5px] leading-relaxed text-ink-700">{p.texto}</p>
                    <p className="mt-2 text-[12.5px] font-medium text-terra-700">CCyC, {p.norma}</p>
                  </li>
                ))}
              </ol>
            </Reveal>
          </div>
        </Container>
      </Section>

      {/* ALQUILER TEMPORARIO TURÍSTICO */}
      <Section tone="muted" spacing="default">
        <Container>
          <Reveal>
            <div className="max-w-[62ch]">
              <p className="eyebrow">
                Alquiler temporario turístico
              </p>
              <h2 className="mt-3 font-display text-[2rem] leading-[1.15] tracking-[-0.035em] text-balance text-navy-900 sm:text-[2.5rem]">
                Unidades que se alquilan por noche
              </h2>
              <p className="mt-5 text-[16.5px] leading-relaxed text-ink-700">
                La{" "}
                <a href={LEY_6255_URL} target="_blank" rel="noopener noreferrer" className={linkClass}>
                  Ley 6255
                </a>{" "}
                de la Ciudad regula el alojamiento en unidades con destino habitacional
                por un mínimo de una noche y hasta tres meses. Pone las obligaciones en
                cabeza del anfitrión, pero varias pasan por el consorcio.
              </p>
            </div>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 gap-4 lg:grid-cols-2">
            <Reveal delay={0.06}>
              <div className="h-full card p-7 sm:p-8">
                <p className="text-xs font-medium uppercase tracking-[0.18em] text-ink-700/80">
                  Lo que la Ciudad le pide al anfitrión
                </p>
                <ul className="mt-5 space-y-4">
                  {obligacionesAnfitrion.map((o) => (
                    <li key={o} className="grid grid-cols-[auto_1fr] gap-3">
                      <BadgeCheck aria-hidden="true" strokeWidth={1.75} className="mt-0.5 h-4 w-4 text-terra-700" />
                      <span className="text-[15.5px] leading-relaxed text-ink-800">{o}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-6 text-[12.5px] font-medium text-terra-700">Ley 6255 CABA, art. 14</p>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="h-full card p-7 sm:p-8">
                <p className="text-xs font-medium uppercase tracking-[0.18em] text-ink-700/80">
                  Lo que mira el consorcio
                </p>
                <dl className="mt-5 space-y-5">
                  <div>
                    <dt className="text-[15px] font-medium text-navy-900">El destino de las unidades</dt>
                    <dd className="mt-1 text-[15px] leading-relaxed text-ink-700">
                      Lo fija el reglamento (artículo 2056, inciso j), y está prohibido
                      darles un fin distinto del previsto (artículo 2047). Ese texto es el
                      que define si la actividad está permitida en el edificio.
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[15px] font-medium text-navy-900">Si se quiere cambiar la regla</dt>
                    <dd className="mt-1 text-[15px] leading-relaxed text-ink-700">
                      Reformar el reglamento exige dos tercios de la totalidad de los
                      propietarios (artículo 2057). Si la reforma limita derechos de las
                      unidades más allá del funcionamiento cotidiano, también hace falta la
                      conformidad expresa de sus titulares (artículo 2061).
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[15px] font-medium text-navy-900">La convivencia</dt>
                    <dd className="mt-1 text-[15px] leading-relaxed text-ink-700">
                      Las prohibiciones del edificio alcanzan a cualquier ocupante, y el
                      consorcio tiene acción para hacer cesar una infracción (artículos 2047
                      y 2069). Para los ruidos, contamos qué reclamar en{" "}
                      <a href="/blog/ruidos-molestos-en-un-consorcio" className={linkClass}>
                        ruidos molestos en un consorcio
                      </a>
                      .
                    </dd>
                  </div>
                </dl>
                <p className="mt-6 text-[12.5px] font-medium text-terra-700">Código Civil y Comercial</p>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.12}>
            <p className="mt-10 max-w-[72ch] text-[15.5px] leading-relaxed text-ink-700">
              Un límite que la ley marca para los edificios en propiedad horizontal: si
              más del 75% de las unidades con destino habitacional se usan para esta
              actividad y pertenecen a un mismo propietario, están bajo la misma
              administración o se ofrecen con una misma marca, ya no rige la Ley 6255
              sino el régimen de alojamientos turísticos de la Ley 4631 (artículo 4). La
              inscripción de cada unidad se tramita en el{" "}
              <a href={REGISTRO_ATT_URL} target="_blank" rel="noopener noreferrer" className={linkClass}>
                registro del Ente de Turismo
              </a>
              , que entre la documentación pide el reglamento de copropiedad inscripto.
            </p>
          </Reveal>
        </Container>
      </Section>

      {/* EL BARRIO + MAPA */}
      <Section tone="default" spacing="default">
        <Container>
          <Reveal>
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
              <div className="lg:col-span-6">
                <p className="eyebrow">
                  El barrio
                </p>
                <h2 className="mt-3 font-display text-[2rem] leading-[1.15] tracking-[-0.035em] text-balance text-navy-900 sm:text-[2.5rem]">
                  Del puerto de diques al barrio 47
                </h2>
                <div className="mt-8 space-y-7">
                  {barrioFacts.map((fact) => (
                    <div key={fact.title} className="grid grid-cols-[auto_1fr] gap-4">
                      <span className="flex h-10 w-10 items-center justify-center rounded-full bg-cream-100 ring-1 ring-cream-300">
                        <fact.icon aria-hidden="true" strokeWidth={1.75} className="h-4 w-4 text-terra-700" />
                      </span>
                      <div>
                        <h3 className="font-display text-[1.15rem] leading-snug text-navy-900">
                          {fact.title}
                        </h3>
                        <p className="mt-2 text-[15.5px] leading-relaxed text-ink-700">
                          {fact.text}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
                <p className="mt-7 text-[13px] text-ink-700/80">
                  Fuentes:{" "}
                  <a href={FICHA_BARRIO_URL} target="_blank" rel="noopener noreferrer" className={sourceLinkClass}>
                    ficha del barrio
                  </a>{" "}
                  del Gobierno de la Ciudad y{" "}
                  <a href={MUJERES_PM_URL} target="_blank" rel="noopener noreferrer" className={sourceLinkClass}>
                    Las mujeres de Puerto Madero
                  </a>
                  , del Ente de Turismo porteño.
                </p>
              </div>
              <div className="lg:col-span-6 lg:flex lg:flex-col lg:justify-center">
                <div className="relative isolate z-0 h-[320px] w-full overflow-hidden rounded-[20px] border border-cream-300 bg-cream-100 sm:h-[420px]">
                  <iframe
                    title="Puerto Madero en Google Maps"
                    src="https://www.google.com/maps?q=Puerto+Madero,+CABA&z=14&hl=es&output=embed"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="h-full w-full border-0"
                  />
                </div>
                <p className="mt-2 text-[13px] text-ink-700/80">
                  Puerto Madero, en la Comuna 1, sobre los diques del antiguo puerto.
                </p>
              </div>
            </div>
          </Reveal>
        </Container>
      </Section>

      {/* EL SERVICIO + OFICINA */}
      <Section tone="muted" spacing="default">
        <Container>
          <Reveal>
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
              <div className="lg:col-span-7">
                <p className="eyebrow">
                  Cómo trabajamos
                </p>
                <h2 className="mt-3 font-display text-[2rem] leading-[1.15] tracking-[-0.035em] text-balance text-navy-900 sm:text-[2.5rem]">
                  Un padrón al día antes que la primera convocatoria
                </h2>
                <p className="mt-5 max-w-[56ch] text-[16px] leading-relaxed text-ink-700">
                  Cuando tomamos un consorcio revisamos el reglamento de propiedad
                  horizontal: el destino de cada unidad, la forma de notificar, el límite
                  de cartas poder y las mayorías. Con eso armamos el registro de
                  propietarios con el domicilio que cada uno informó, y dejamos asentado
                  qué unidades avisaron que se ofrecen en alquiler temporario.
                </p>
                <p className="mt-4 max-w-[56ch] text-[16px] leading-relaxed text-ink-700">
                  La convocatoria sale con el orden del día completo, y lo que resuelve la
                  asamblea se comunica a los ausentes por medio fehaciente para que corra
                  el plazo de quince días. La liquidación muestra cada pago con su
                  respaldo. Qué puede y qué no puede decidir el reglamento lo contamos en{" "}
                  <a href="/blog/reglamento-de-copropiedad" className={linkClass}>
                    la nota sobre el reglamento de copropiedad
                  </a>
                  , y el detalle de cada plan, en{" "}
                  <a href="/servicios" className={linkClass}>
                    servicios
                  </a>
                  .
                </p>
              </div>
              <div className="lg:col-span-5 lg:flex lg:items-center">
                <div className="w-full card p-7">
                  <div className="flex items-center gap-2.5">
                    <MapPin aria-hidden="true" strokeWidth={1.75} className="h-4 w-4 text-terra-700" />
                    <p className="eyebrow">
                      Dónde estamos
                    </p>
                  </div>
                  <p className="mt-3 font-display text-[1.3rem] leading-snug text-navy-900">
                    {site.address.street}
                  </p>
                  <p className="mt-1 text-[15px] text-ink-700">
                    Villa Devoto · {site.address.city}
                  </p>
                  <p className="mt-4 text-[15px] leading-relaxed text-ink-700">
                    La oficina está en Villa Devoto y administramos en toda la Ciudad. Las
                    asambleas se hacen en su edificio, en Puerto Madero.
                  </p>
                  <p className="mt-4 text-[15px] leading-relaxed text-ink-700">
                    {site.hours.label} · {site.contact.phone}
                  </p>
                  <div className="mt-6">
                    <Button href="/contacto" variant="secondary" size="default">
                      Hablar con el estudio
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </Container>
      </Section>

      <RelatedPosts
        eyebrow="Para el consejo de una torre"
        title="Guías sobre asambleas, reglamento y alquileres"
        tags={["asamblea", "asambleas", "reglamento", "alquileres"]}
        tone="default"
      />

      <FaqSection
        items={puertoMaderoFaq}
        title="Preguntas frecuentes sobre administración en Puerto Madero"
        tone="muted"
      />

      {/* CTA FINAL */}
      <Section tone="muted" spacing="tight">
        <Container>
          <Reveal>
            <div className="card grid grid-cols-1 px-6 py-10 sm:px-12 sm:py-14 lg:px-16 gap-10 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-8">
                <h2 className="font-display text-[2rem] leading-[1.15] tracking-[-0.035em] text-balance text-navy-900 sm:text-[2.5rem]">
                  ¿Les cuesta reunir a los propietarios?
                </h2>
                <p className="mt-4 max-w-[58ch] text-[16.5px] leading-relaxed text-ink-700">
                  Envíennos la dirección del edificio, el reglamento y la última
                  liquidación. Les contamos qué revisaríamos primero y cómo
                  administraríamos el consorcio, sin costo.
                </p>
              </div>
              <div className="lg:col-span-4 lg:flex lg:justify-end">
                <Button href="/contacto" variant="primary" size="lg">
                  Contarnos el caso
                </Button>
              </div>
            </div>
          </Reveal>
        </Container>
      </Section>
    </>
  );
}
