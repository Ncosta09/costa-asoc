import type { Metadata } from "next";
import Image from "next/image";
import {
  BadgeCheck,
  Calculator,
  Camera,
  ClipboardList,
  Hammer,
  Layers,
  Mail,
  MapPin,
  Ruler,
  ShieldAlert,
  Store,
  Users,
} from "lucide-react";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { Eyebrow, sectionTitle } from "@/components/ui/eyebrow";
import { RelatedPosts } from "@/components/blog/related-posts";
import { FaqSection } from "@/components/ui/faq-section";
import { buildMetadata } from "@/lib/seo";
import { barrioServiceSchema, breadcrumbSchema } from "@/lib/schema";
import { site } from "@/content/site";
import type { FaqItem } from "@/content/faq";
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon";
import { cn } from "@/lib/utils";

export const metadata: Metadata = buildMetadata({
  title: "Administración de Consorcios en Colegiales",
  description:
    "Obras linderas y medianeras en Colegiales: contadores con RPA 8192 que documentan el estado del edificio, siguen la obra de al lado y ordenan cada reclamo.",
  path: "/administracion-de-consorcios-colegiales",
});

const linkClass =
  "font-medium text-terra-700 underline decoration-terra-700/30 underline-offset-4 transition-colors hover:decoration-terra-700";
const sourceLinkClass =
  "underline decoration-ink-700/30 underline-offset-2 hover:decoration-ink-700";

const CCYC_URL =
  "https://servicios.infoleg.gob.ar/infolegInternet/anexos/235000-239999/235975/texact.htm";
// Código de la Edificación (Ley 6100) en CEDOM: Título 2 (trámites) y Título 4 (ejecución de obras).
const CE_TITULO_2_URL = "https://www.cedom.gob.ar/legislacion/normas/codigos/edifica/index3.html";
const CE_TITULO_4_URL = "https://www.cedom.gob.ar/legislacion/normas/codigos/edifica/index5.html";
const FICHA_BARRIO_URL = "https://buenosaires.gob.ar/laciudad/barrios/colegiales";
const MERCADO_PULGAS_URL = "https://buenosaires.gob.ar/gcaba_historico/mercados/mercado-de-pulgas";

// FAQ propia: la obra lindera y la medianera. Sin honorarios, cambio de administrador,
// amenities, fachadas, nómina, auditoría ni garantía de obra nueva (ya están en las otras landings).
const colegialesFaq: FaqItem[] = [
  {
    question: "Van a demoler la casa de al lado. ¿Qué tiene que cuidar esa obra?",
    answer:
      "El Código de la Edificación de la Ciudad le exige a quien demuele apuntalar lo necesario para evitar el derrumbe de los muros linderos y no dejar sectores de muro divisorio o medianero de más de 3 metros de altura sin arriostrar contra la construcción vecina (artículo 4.10.1). Entre predios edificados, tiene que usar los métodos que produzcan menos molestia y ruido y demoler planta por planta (artículo 4.10.6). Y durante los trabajos y al terminarlos, debe retirar de la finca lindera los materiales que hayan caído y hacer la limpieza y las reparaciones que correspondan (artículo 4.10.4).",
  },
  {
    question: "¿Cuánto tiempo puede estar abierta una excavación pegada al edificio?",
    answer:
      "Según el artículo 4.7.4 del Código de la Edificación, toda excavación que afecte a linderos o a la vía pública tiene que terminarse dentro de los 180 días corridos desde que empezó, aunque la Autoridad de Aplicación puede dar plazos mayores para obras de magnitud. Mientras tanto, el responsable debe apuntalar para que la tierra del predio lindero no caiga en la excavación (artículo 4.7.2) y proteger de daños a toda estructura lindera cuya seguridad pueda verse afectada (artículo 4.7.3).",
  },
  {
    question: "El edificio nuevo se apoya en nuestra pared. ¿Nos tienen que pagar algo?",
    answer:
      "Puede ser. Entre dos edificios, el muro lindero se presume medianero hasta la altura del más bajo y privativo del más alto por encima, salvo prueba en contrario (artículo 2010 del Código Civil y Comercial). Si la parte que usa el vecino es privativa del consorcio, el artículo 2017 le da a quien construyó ese muro de elevación el derecho a reclamar la mitad de su valor desde que el vecino lo usa efectivamente, y solo en la parte que usa (artículo 2018). Antes de reclamar hay que revisar planos y títulos con un profesional, porque cada pared tiene su historia.",
  },
  {
    question: "Aparecieron grietas desde que empezó la obra. ¿Quién reclama: el consorcio o cada propietario?",
    answer:
      "Depende de dónde estén. Los muros exteriores, los cimientos, la estructura y las terrazas son partes necesariamente comunes (artículo 2041 del Código Civil y Comercial), así que ese reclamo es del consorcio y lo lleva el administrador como su representante legal (artículo 2065), con un abogado. Un daño dentro de una unidad lo reclama su propietario. En los dos casos sirve lo mismo: un registro del estado anterior a la obra y constancias fechadas de cuándo apareció el daño.",
  },
  {
    question: "¿El consorcio puede hacer frenar la obra lindera?",
    answer:
      "Por su cuenta, no. Lo que sí existe es la vía administrativa: el Organismo Competente de la Ciudad fiscaliza la seguridad de las obras y puede exigir cualquier previsión para resguardar los predios linderos (artículo 4.1.1 del Código de la Edificación). Y la vía judicial: el Código Civil y Comercial prevé la acción preventiva cuando es previsible un daño (artículo 1711), y el artículo 1973 permite a un juez ordenar el cese de ruidos, vibraciones u otras molestias que excedan la normal tolerancia, aunque la obra tenga autorización. Esa decisión la toma la asamblea con el consejo de un abogado.",
  },
];

// La obra de al lado, etapa por etapa: qué le exige la norma y qué hacemos del lado del consorcio.
const etapas = [
  {
    icon: Hammer,
    etapa: "Demolición",
    exige:
      "Apuntalar para evitar el derrumbe de los muros linderos, no dejar sectores de muro medianero de más de 3 metros sin arriostrar, demoler planta por planta y retirar de la finca lindera lo que caiga.",
    norma: "Código de la Edificación, arts. 4.10.1, 4.10.4 y 4.10.6",
    hacemos:
      "Antes de que empiece, un registro fechado del estado de la medianera, los patios y las unidades que dan a ese lado, con fotos y, si hace falta, un informe de un profesional matriculado.",
  },
  {
    icon: Layers,
    etapa: "Excavación",
    exige:
      "Apuntalar para que la tierra del predio lindero no caiga, proteger toda estructura lindera que pueda verse afectada y terminar en 180 días corridos, salvo plazo mayor autorizado.",
    norma: "Código de la Edificación, arts. 4.7.2 a 4.7.4",
    hacemos:
      "Seguimiento de la fecha de inicio y de los avances, y control de lo que aparece en el edificio: fisuras nuevas, puertas que dejan de cerrar, humedad en cocheras o sótanos.",
  },
  {
    icon: Ruler,
    etapa: "Estructura y muros",
    exige:
      "La estructura se hace dentro del propio predio, las vigas no pueden apoyarse más allá del límite en un muro divisorio y, si se construye contra un muro privativo vecino, hay que asegurar la estanqueidad de la junta y evitar la humedad.",
    norma: "Código de la Edificación, arts. 4.12.1, 4.12.2 y 4.13.1.4",
    hacemos:
      "Revisión de si la obra usa la pared del consorcio y en qué parte, porque de eso depende un eventual cobro de medianería.",
  },
  {
    icon: ShieldAlert,
    etapa: "Toda la obra",
    exige:
      "Protecciones para resguardar a las fincas linderas de la caída de materiales, y un letrero al frente con los datos de los profesionales, las empresas y el permiso o aviso de obra.",
    norma: "Código de la Edificación, arts. 4.3.2 y 4.5.5",
    hacemos:
      "Anotamos en el archivo del consorcio los datos del letrero: a quién se le escribe y contra quién se reclama si algo pasa.",
  },
];

// Glosario corto de la medianera, con los artículos del Código Civil y Comercial.
const medianera = [
  {
    termino: "Muro lindero",
    texto: "El que separa un inmueble del colindante. Puede ser medianero (en condominio de los dos vecinos) o privativo (de uno solo).",
    norma: "Art. 2006",
  },
  {
    termino: "La presunción entre edificios",
    texto: "Salvo prueba en contrario, entre dos edificios de más de 3 metros el muro es medianero hasta la altura común y privativo del más alto por encima.",
    norma: "Art. 2010",
  },
  {
    termino: "El vecino puede adosar y prolongar",
    texto: "El condómino puede adosar construcciones, anclarlas y empotrar tirantes, si no pone en peligro la solidez del muro, y prolongarlo a su costa.",
    norma: "Arts. 2021 y 2022",
  },
  {
    termino: "Si eso perjudica al edificio",
    texto: "El condómino perjudicado puede pedir que el muro se restituya a su estado anterior, total o parcialmente.",
    norma: "Art. 2023",
  },
  {
    termino: "Cobrar el muro de elevación",
    texto: "Quien construyó la parte alta del muro puede reclamar la mitad de su valor desde que el vecino la usa efectivamente, y solo por la parte que usa.",
    norma: "Arts. 2017 y 2018",
  },
  {
    termino: "Desde cuándo corre el plazo",
    texto: "La prescripción del cobro del muro de elevación empieza a correr desde que el vecino lo utiliza efectivamente.",
    norma: "Art. 2020",
  },
];

const barrioFacts = [
  {
    icon: MapPin,
    title: "2,3 kilómetros cuadrados en la Comuna 13",
    text: "Colegiales comparte la Comuna 13 con Belgrano y Núñez. Sus límites oficiales incluyen las avenidas Álvarez Thomas, Forest, De los Incas, Cabildo y Dorrego. El censo de 2001 le contó 52.391 habitantes, una densidad de 22.778,7 por kilómetro cuadrado según la ficha del Gobierno de la Ciudad.",
  },
  {
    icon: Users,
    title: "La Chacarita de los Colegiales",
    text: "Su historia está ligada a la de Chacarita: las dos formaron parte de la antigua Chacarita de los Colegiales, adonde iban los alumnos de colegio a pasar sus vacaciones. El crecimiento de la Ciudad partió esas tierras en dos barrios que conservaron el nombre. El aniversario es el 21 de septiembre.",
  },
  {
    icon: Store,
    title: "El Mercado de Pulgas, frente a Plaza Clemente",
    text: "Ocupa la manzana de Dorrego, Álvarez Thomas, Concepción Arenal y Enrique Martínez, en el límite con Chacarita, y fue declarado Sitio de Interés Cultural por la Legislatura porteña.",
  },
];

export default function ColegialesPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            breadcrumbSchema([
              { name: "Inicio", url: site.url },
              {
                name: "Administración de consorcios en Colegiales",
                url: `${site.url}/administracion-de-consorcios-colegiales`,
              },
            ]),
            barrioServiceSchema("Colegiales", "/administracion-de-consorcios-colegiales", metadata.description),
          ]),
        }}
      />

      {/* HERO */}
      <Section spacing="tight" className="pt-24 sm:pt-28">
        <Container>
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <figure className="order-last lg:order-first lg:col-span-5">
              <div className="overflow-hidden rounded-[20px] border border-cream-300">
                <Image
                  src="/zonas/casa-calle-palpa-colegiales.jpg"
                  alt="Casa de principios del siglo XX en la calle Palpa, entre medianeras, con un edificio de departamentos de ladrillo a un lado y otra casa al otro"
                  width={1600}
                  height={1200}
                  priority
                  className="h-[320px] w-full object-cover sm:h-[400px] lg:h-[520px]"
                  sizes="(min-width: 1024px) 40vw, 100vw"
                />
              </div>
              <figcaption className="mt-2 text-[13px] text-ink-700/80">
                Palpa 2584, Colegiales (recorte). Foto:{" "}
                <a href="https://commons.wikimedia.org/wiki/File:Palpa_2584,_Colegiales.jpg" target="_blank" rel="noopener noreferrer" className={sourceLinkClass}>Roberto Fiadone</a>,{" "}
                <a href="https://creativecommons.org/licenses/by-sa/4.0/deed.es" target="_blank" rel="noopener noreferrer" className={cn("whitespace-nowrap", sourceLinkClass)}>CC BY-SA 4.0</a>.
              </figcaption>
            </figure>

            <div className="max-w-[64ch] lg:col-span-7">
              <p className="eyebrow">
                Colegiales · Comuna 13 · CABA
              </p>
              <h1 className="mt-3 font-display text-[2.5rem] leading-[1.15] tracking-[-0.035em] text-balance text-navy-900 sm:text-[3.5rem]">
                Administración de consorcios en Colegiales
              </h1>
              <p className="mt-6 max-w-[58ch] text-[18px] leading-relaxed text-ink-800">
                En Colegiales, casas y edificios comparten medianera en la misma
                cuadra, y tarde o temprano la obra es la de al lado. Somos contadores públicos
                inscriptos en el Registro de la Ciudad, y cuando se demuele o se
                excava junto al edificio, dejamos constancia de todo antes de que haga
                falta.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <Button href="/contacto" variant="primary" size="lg">
                  Pedir una propuesta sin cargo
                </Button>
                <Button href={`${site.contact.whatsappHref}?text=${encodeURIComponent("Hola, soy propietario / del consejo de un consorcio de __ unidades en Colegiales y quiero una propuesta de administración.")}`} variant="secondary" size="lg">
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
          </div>
        </Container>
      </Section>

      {/* EL BARRIO + MAPA (acá va primero: el ángulo nace de la escala del barrio) */}
      <Section tone="muted" spacing="default">
        <Container>
          <Reveal>
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
              <div className="lg:col-span-5 lg:flex lg:flex-col lg:justify-center">
                <div className="relative isolate z-0 h-[320px] w-full overflow-hidden rounded-[20px] border border-cream-300 bg-cream-100 sm:h-[420px]">
                  <iframe
                    title="Colegiales en Google Maps"
                    src="https://www.google.com/maps?q=Colegiales,+CABA&z=14&hl=es&output=embed"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="h-full w-full border-0"
                  />
                </div>
                <p className="mt-2 text-[13px] text-ink-700/80">
                  Colegiales, en la Comuna 13, entre Álvarez Thomas, Dorrego y Cabildo.
                </p>
              </div>
              <div className="lg:col-span-7">
                <Eyebrow>El barrio</Eyebrow>
                <h2 className={cn(sectionTitle, "mt-4 text-navy-900")}>
                  Un barrio chico, de pared con pared
                </h2>
                <div className="mt-8 space-y-7">
                  {barrioFacts.map((fact) => (
                    <div key={fact.title} className="grid grid-cols-[auto_1fr] gap-4">
                      <span className="flex h-10 w-10 items-center justify-center rounded-full bg-cream-50 ring-1 ring-cream-300">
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
                  y{" "}
                  <a href={MERCADO_PULGAS_URL} target="_blank" rel="noopener noreferrer" className={sourceLinkClass}>
                    página del Mercado de Pulgas
                  </a>{" "}
                  del Gobierno de la Ciudad.
                </p>
              </div>
            </div>
          </Reveal>
        </Container>
      </Section>

      {/* LA OBRA DE AL LADO, ETAPA POR ETAPA */}
      <Section tone="default" spacing="default">
        <Container>
          <Reveal>
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-16">
              <div className="lg:col-span-5">
                <Eyebrow>La obra lindera</Eyebrow>
                <h2 className={cn(sectionTitle, "mt-4 text-navy-900")}>
                  Lo que la obra de al lado le debe a su edificio
                </h2>
              </div>
              <div className="lg:col-span-7 lg:pt-10">
                <p className="text-[16.5px] leading-relaxed text-ink-700">
                  El{" "}
                  <a href={CE_TITULO_4_URL} target="_blank" rel="noopener noreferrer" className={linkClass}>
                    Código de la Edificación de la Ciudad
                  </a>{" "}
                  tiene reglas precisas para proteger a los predios linderos durante una
                  demolición, una excavación o la construcción de la estructura. Las
                  cumple quien hace la obra, pero quien tiene que notar si no se cumplen
                  es el edificio de al lado.
                </p>
                <p className="mt-4 text-[16.5px] leading-relaxed text-ink-700">
                  Del lado del consorcio, la ley le encarga al administrador atender la
                  conservación de las partes comunes y la seguridad de la estructura
                  (artículo 2067, inciso c, del{" "}
                  <a href={CCYC_URL} target="_blank" rel="noopener noreferrer" className={linkClass}>
                    Código Civil y Comercial
                  </a>
                  ). Con una obra pegada, eso empieza por mirar.
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.06}>
            <ol className="mt-12 divide-y divide-cream-300 border-y border-cream-300">
              {etapas.map((e, i) => (
                <li key={e.etapa} className="grid grid-cols-1 gap-5 py-8 lg:grid-cols-12 lg:gap-10">
                  <div className="flex items-center gap-3 lg:col-span-3 lg:items-start">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-cream-100 ring-1 ring-cream-300">
                      <e.icon aria-hidden="true" strokeWidth={1.75} className="h-5 w-5 text-terra-700" />
                    </span>
                    <div className="lg:mt-1">
                      <p className="text-[12.5px] font-medium tabular-nums text-ink-700/80">Etapa {i + 1}</p>
                      <h3 className="font-display text-[1.3rem] leading-snug text-navy-900">{e.etapa}</h3>
                    </div>
                  </div>
                  <div className="lg:col-span-5">
                    <p className="text-xs font-medium uppercase tracking-[0.14em] text-ink-700/80">
                      Lo que exige la norma
                    </p>
                    <p className="mt-2 text-[15.5px] leading-relaxed text-ink-700">{e.exige}</p>
                    <p className="mt-2 text-[12.5px] font-medium text-terra-700">{e.norma}</p>
                  </div>
                  <div className="rounded-xl bg-cream-100 p-5 ring-1 ring-cream-300 lg:col-span-4">
                    <p className="text-xs font-medium uppercase tracking-[0.14em] text-ink-700/80">
                      Lo que hacemos
                    </p>
                    <p className="mt-2 text-[15px] leading-relaxed text-ink-800">{e.hacemos}</p>
                  </div>
                </li>
              ))}
            </ol>
          </Reveal>

          <Reveal delay={0.1}>
            <p className="mt-10 max-w-[72ch] text-[15.5px] leading-relaxed text-ink-700">
              Si una obra se interrumpe y lo que queda a medio hacer pone en riesgo a los
              linderos, el{" "}
              <a href={CE_TITULO_2_URL} target="_blank" rel="noopener noreferrer" className={linkClass}>
                artículo 2.1.21 del Código de la Edificación
              </a>{" "}
              obliga a la Ciudad a intimar al propietario para que garantice la
              seguridad de los predios vecinos. Una obra paralizada al lado también es
              un tema del consorcio.
            </p>
          </Reveal>
        </Container>
      </Section>

      {/* LA MEDIANERA */}
      <Section tone="muted" spacing="default">
        <Container>
          <Reveal>
            <div className="max-w-[64ch]">
              <Eyebrow>La medianera</Eyebrow>
              <h2 className={cn(sectionTitle, "mt-4 text-navy-900")}>
                Una pared, dos vecinos y sus reglas
              </h2>
              <p className="mt-5 text-[16.5px] leading-relaxed text-ink-700">
                Los muros exteriores del edificio son partes necesariamente comunes
                (artículo 2041 del Código Civil y Comercial). Cuando un edificio nuevo
                se levanta contra uno de ellos, quién es dueño de qué parte de la
                pared, qué puede hacer el vecino con ella y si le corresponde pagarla
                lo resuelve el régimen de muros linderos del mismo Código.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.06}>
            <dl className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
              {medianera.map((m) => (
                <div key={m.termino} className="flex flex-col card p-6">
                  <dt className="font-display text-[1.15rem] leading-snug text-navy-900">{m.termino}</dt>
                  <dd className="mt-2 text-[15px] leading-relaxed text-ink-700">{m.texto}</dd>
                  <dd className="mt-auto pt-4 text-[12.5px] font-medium text-terra-700">CCyC, {m.norma.toLowerCase()}</dd>
                </div>
              ))}
            </dl>
          </Reveal>

          <Reveal delay={0.1}>
            <p className="mt-10 max-w-[72ch] text-[15.5px] leading-relaxed text-ink-700">
              Un posible cobro de medianería es un crédito del consorcio, y para
              decidir si se reclama hace falta saber qué parte del muro es de quién.
              Eso surge de los planos y los títulos, y lo determinan un agrimensor o
              un arquitecto y un abogado. Nuestra parte es juntar la documentación del
              edificio y llevar el tema a la{" "}
              <a href="/blog/asamblea-de-consorcio-quorum-y-mayorias" className={linkClass}>
                asamblea
              </a>{" "}
              con los números a la vista.
            </p>
          </Reveal>
        </Container>
      </Section>

      {/* CUANDO APARECE UN DAÑO */}
      <Section tone="default" spacing="default">
        <Container>
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
            <Reveal className="lg:col-span-5">
              <Eyebrow>Si la obra daña el edificio</Eyebrow>
              <h2 className={cn(sectionTitle, "mt-4 text-navy-900")}>
                Sin un antes, es difícil probar el después
              </h2>
              <p className="mt-5 text-[16.5px] leading-relaxed text-ink-700">
                Una fisura en la medianera, una filtración en el patio, escombros en
                la terraza. El consorcio es una persona jurídica (artículo 2044) y el
                administrador es su representante legal (artículo 2065), así que el
                daño en una parte común lo reclama el consorcio.
              </p>
              <p className="mt-4 text-[16.5px] leading-relaxed text-ink-700">
                No somos abogados ni ingenieros: el reclamo formal lo lleva un
                profesional del derecho y la evaluación técnica, uno matriculado.
                Nuestra parte es que lleguen con pruebas y a tiempo.
              </p>
            </Reveal>

            <Reveal delay={0.08} className="lg:col-span-7">
              <ol className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {[
                  {
                    icon: Camera,
                    t: "Constatar",
                    d: "Fotos fechadas comparadas con el registro previo a la obra y, si el daño lo justifica, un informe técnico.",
                  },
                  {
                    icon: Mail,
                    t: "Avisar a la obra",
                    d: "Por un medio que deje constancia, a los responsables que figuran en el letrero de obra, con copia al archivo del consorcio.",
                  },
                  {
                    icon: ClipboardList,
                    t: "Pedir la fiscalización",
                    d: "La Ciudad controla las medidas de seguridad de las obras y puede exigir previsiones para resguardar a los linderos (art. 4.1.1).",
                  },
                  {
                    icon: Users,
                    t: "Informar y llevar a la asamblea",
                    d: "Qué pasó, qué se reclamó y qué opinan el abogado y el técnico, para que los propietarios decidan cómo seguir.",
                  },
                ].map((step, i) => (
                  <li key={step.t} className="flex flex-col rounded-[20px] bg-cream-100 p-6 ring-1 ring-cream-300">
                    <div className="flex items-center justify-between">
                      <step.icon aria-hidden="true" strokeWidth={1.75} className="h-5 w-5 text-terra-700" />
                      <span aria-hidden="true" className="text-[13px] font-medium tabular-nums text-ink-700/70">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                    </div>
                    <h3 className="mt-4 font-display text-[1.15rem] leading-snug text-navy-900">{step.t}</h3>
                    <p className="mt-2 text-[15px] leading-relaxed text-ink-700">{step.d}</p>
                  </li>
                ))}
              </ol>
            </Reveal>
          </div>

          <Reveal delay={0.12}>
            <p className="mt-12 max-w-[72ch] text-[15.5px] leading-relaxed text-ink-700">
              El ruido, el polvo y las vibraciones tienen su propia regla: el artículo
              1973 del Código Civil y Comercial dice que las molestias de una actividad
              en un inmueble vecino no deben exceder la normal tolerancia, aunque haya
              autorización administrativa. Cómo se ordena un reclamo por ruidos lo
              contamos en la nota sobre{" "}
              <a href="/blog/ruidos-molestos-en-un-consorcio" className={linkClass}>
                ruidos molestos
              </a>
              , y qué cubre la póliza del edificio, en la de{" "}
              <a href="/blog/seguros-obligatorios-de-un-consorcio" className={linkClass}>
                seguros del consorcio
              </a>
              .
            </p>
          </Reveal>
        </Container>
      </Section>

      <FaqSection
        items={colegialesFaq}
        title="Preguntas frecuentes sobre obras linderas en Colegiales"
        tone="muted"
      />

      {/* EL SERVICIO + OFICINA */}
      <Section tone="default" spacing="default">
        <Container>
          <Reveal>
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
              <div className="lg:col-span-7">
                <Eyebrow>Cómo trabajamos</Eyebrow>
                <h2 className={cn(sectionTitle, "mt-4 text-navy-900")}>
                  El archivo del edificio, también hacia los costados
                </h2>
                <p className="mt-5 max-w-[56ch] text-[16px] leading-relaxed text-ink-700">
                  Cuando tomamos un consorcio, además de los libros, las pólizas y los
                  vencimientos, registramos el estado de sus medianeras y qué hay del
                  otro lado de cada una. Si aparece un cartel de obra en la cuadra, el
                  consejo se entera por nosotros, con el registro previo ya hecho.
                </p>
                <p className="mt-4 max-w-[56ch] text-[16px] leading-relaxed text-ink-700">
                  Todos los meses emitimos la liquidación con cada gasto respaldado, y
                  si la obra lindera obliga a reparar algo antes de que se resuelva el
                  reclamo, mostramos de dónde sale el dinero: el{" "}
                  <a href="/blog/fondo-de-reserva-del-consorcio" className={linkClass}>
                    fondo de reserva
                  </a>{" "}
                  o una{" "}
                  <a href="/blog/expensas-ordinarias-y-extraordinarias-diferencias" className={linkClass}>
                    expensa extraordinaria
                  </a>
                  . El alcance de cada plan está en{" "}
                  <a href="/servicios" className={linkClass}>
                    servicios
                  </a>
                  .
                </p>
              </div>
              <div className="lg:col-span-5 lg:flex lg:items-center">
                <div className="w-full rounded-[20px] bg-cream-100 p-7 ring-1 ring-cream-300">
                  <p className="eyebrow">
                    Dónde estamos
                  </p>
                  <p className="mt-3 font-display text-[1.3rem] leading-snug text-navy-900">
                    {site.address.street}
                  </p>
                  <p className="mt-1 text-[15px] text-ink-700">
                    Villa Devoto · {site.address.city}
                  </p>
                  <p className="mt-4 text-[15px] leading-relaxed text-ink-700">
                    La oficina está en Villa Devoto y administramos en toda la Ciudad.
                    Las asambleas de cada consorcio de Colegiales se hacen en su
                    edificio, y la documentación queda a disposición del consejo.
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
        eyebrow="Para el consejo de un edificio con obra al lado"
        title="Guías sobre partes comunes, mantenimiento y convivencia"
        tags={["mantenimiento", "convivencia", "seguros"]}
        tone="muted"
      />

      {/* CTA FINAL */}
      <Section tone="muted" spacing="tight">
        <Container>
          <Reveal>
            <div className="card grid grid-cols-1 px-6 py-10 sm:px-12 sm:py-14 lg:px-16 gap-10 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-8">
                <h2 className="font-display text-[2rem] leading-[1.15] tracking-[-0.035em] text-balance text-navy-900 sm:text-[2.5rem]">
                  ¿Hay un cartel de obra junto a su edificio?
                </h2>
                <p className="mt-4 max-w-[58ch] text-[16.5px] leading-relaxed text-ink-700">
                  Cuéntennos la dirección y en qué etapa está la obra. Les decimos qué
                  conviene documentar ahora y cómo administraríamos el consorcio, sin
                  costo.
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
