import type { Metadata } from "next";
import Image from "next/image";
import {
  BadgeCheck,
  Briefcase,
  Building2,
  Calculator,
  Car,
  Church,
  KeyRound,
  Landmark,
  Layers,
  MapPin,
  ScrollText,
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
  title: "Administración de Consorcios en el Microcentro (San Nicolás)",
  description:
    "Edificios de oficinas y consorcios mixtos en el Microcentro: contadores con RPA 8192 para reglamentos con varios destinos, cocheras y reconversión a vivienda.",
  path: "/administracion-de-consorcios-microcentro",
});

const linkClass =
  "font-medium text-terra-700 underline decoration-terra-700/30 underline-offset-4 transition-colors hover:decoration-terra-700";

const CCYC_URL =
  "https://servicios.infoleg.gob.ar/infolegInternet/anexos/235000-239999/235975/texact.htm";
const LEY_6508_URL = "https://boletinoficial.buenosaires.gob.ar/normativaba/norma/583309";
const BARRIO_URL = "https://buenosaires.gob.ar/laciudad/barrios/sannicolas";

// FAQ propia de la landing: ángulo edificios de oficinas, consorcios mixtos y reconversión.
// Sin honorarios, cambio de administrador, local en planta baja (Monte Castro) ni amenities (Palermo).
const microcentroFaq: FaqItem[] = [
  {
    question: "¿El Microcentro es un barrio de la Ciudad?",
    answer:
      "No como barrio oficial. Microcentro es el nombre de uso para el centro de oficinas y comercio, y buena parte de esa zona está dentro del barrio de San Nicolás, que integra la Comuna 1. Según la cuadra, un edificio que todos llaman del Microcentro puede pertenecer a San Nicolás o a otro barrio de la misma comuna, como Retiro o Montserrat.",
  },
  {
    question: "Un propietario quiere convertir su oficina en vivienda. ¿Necesita la aprobación del consorcio?",
    answer:
      "Primero hay que leer el reglamento. El artículo 2056 del Código Civil y Comercial obliga a fijar el destino de cada unidad funcional, y el 2047 prohíbe usarla para fines distintos a los previstos. Si el reglamento ya admite vivienda, no hace falta una votación para el cambio de uso. Si no lo admite, hay que modificar el reglamento, y eso requiere dos tercios de la totalidad de los propietarios (artículo 2057).",
  },
  {
    question: "¿Se puede alquilar una cochera del edificio a alguien de afuera?",
    answer:
      "Depende de qué sea la cochera según el reglamento. Si es una unidad complementaria, que según el artículo 2039 del Código Civil y Comercial está destinada a servir a una unidad funcional, el artículo 2056 permite que el reglamento prohíba disponer de ella o alquilarla a terceros no propietarios, y el artículo 2045 impide venderla separada de la unidad a la que sirve. Si es una unidad funcional propia, rige el destino que le asigne el reglamento.",
  },
  {
    question: "En el edificio conviven oficinas y departamentos. ¿Pueden decidir cada uno por su lado?",
    answer:
      "Solo si el reglamento lo prevé. El artículo 2068 permite organizar sectores con independencia funcional o administrativa, con una subasamblea y hasta un subadministrador, en todo lo que no gravita sobre el edificio en general. Si hay conflicto entre sectores, resuelve la asamblea, y frente a terceros responde siempre todo el consorcio.",
  },
  {
    question: "¿Quién fija los horarios de ingreso y el control de acceso al edificio?",
    answer:
      "Lo que diga el reglamento de propiedad horizontal y, si existe, el reglamento interno: el artículo 2046 obliga a cada propietario a cumplir los dos. Lo que no esté previsto lo resuelve la asamblea, que según el artículo 2058 decide las cuestiones no atribuidas al administrador ni al consejo. El administrador ejecuta esas decisiones y no puede inventar reglas por su cuenta.",
  },
];

// Incisos del art. 2056 CCyC que más pesan en un edificio de destinos mezclados.
const incisos = [
  {
    letra: "b",
    texto: "Determinación de las unidades funcionales y complementarias",
    porQue: "Dice qué es oficina, qué es departamento y qué es cochera o baulera, y a qué unidad sirve cada una.",
  },
  {
    letra: "g",
    texto: "Proporción en el pago de las expensas comunes",
    porQue: "El Código la pide aparte de la parte indivisa del inciso f. Es el porcentual que tiene que aparecer en cada liquidación.",
  },
  {
    letra: "j",
    texto: "Destino de las unidades funcionales",
    porQue: "Define si un piso puede ser vivienda, oficina o ambas. Es la primera página que leemos cuando alguien quiere reconvertir.",
  },
  {
    letra: "k",
    texto: "Destino de las partes comunes",
    porQue: "Hall, montacargas, terraza o cocheras comunes: cada propietario las usa conforme a su destino, sin restringir a los demás (art. 2040).",
  },
  {
    letra: "q",
    texto: "Prohibiciones para alquilar o ceder unidades complementarias",
    porQue: "La regla que decide si una cochera puede alquilarse a quien no es propietario en el edificio.",
  },
  {
    letra: "o",
    texto: "Mayorías para modificar el reglamento",
    porQue: "El artículo 2057 fija dos tercios de la totalidad de los propietarios para cualquier modificación, no de los presentes en la asamblea.",
  },
];

// Reconversión de una unidad: el orden en que se revisa, con la norma de cada paso.
const pasos = [
  {
    titulo: "¿El reglamento admite el nuevo destino?",
    texto:
      "Está prohibido destinar una unidad a fines distintos a los previstos en el reglamento. Si el destino vivienda ya está contemplado, el cambio es una decisión del propietario.",
    norma: "CCyC, arts. 2047 inc. a) y 2056 inc. j)",
  },
  {
    titulo: "Si no lo admite, ¿hay mayoría para modificarlo?",
    texto:
      "Modificar el reglamento exige dos tercios de la totalidad de los propietarios, no de los presentes. Y si el cambio suprime o limita derechos de otras unidades más allá del funcionamiento cotidiano, hace falta además la conformidad expresa de sus titulares.",
    norma: "CCyC, arts. 2057 y 2061",
  },
  {
    titulo: "¿La obra toca partes comunes?",
    texto:
      "Cañerías, montantes y cableados son comunes hasta su ingreso en la unidad. Una mejora sobre partes comunes pide mayoría de propietarios e informe técnico previo; si es en interés de un solo propietario, unanimidad, y la paga quien se beneficia.",
    norma: "CCyC, arts. 2041 inc. f), 2051, 2052 y 2053",
  },
  {
    titulo: "¿Quién paga qué después del cambio?",
    texto:
      "Las expensas se siguen pagando según la proporción que fije el reglamento. Cambiar el uso de una unidad no cambia ese porcentual: para eso también hay que modificar el reglamento.",
    norma: "CCyC, arts. 2046 inc. c) y 2056 inc. g)",
  },
];

// Temas de un consorcio mixto, cada uno anclado en un artículo del CCyC.
const mixtos = [
  {
    icon: Layers,
    titulo: "Sectores con su propia asamblea",
    texto:
      "Cuando la estructura del edificio lo justifica, el reglamento puede prever sectores con independencia funcional o administrativa, con subasamblea y subadministrador, para todo lo que no gravita sobre el edificio en general.",
    norma: "Art. 2068",
  },
  {
    icon: Car,
    titulo: "Cocheras que van con la unidad",
    texto:
      "La unidad funcional puede abarcar unidades complementarias destinadas a servirla. No se venden ni se gravan por separado, y el reglamento puede prohibir alquilarlas a terceros no propietarios.",
    norma: "Arts. 2039, 2045 y 2056 inc. q)",
  },
  {
    icon: KeyRound,
    titulo: "Acceso, horarios y personas que entran",
    texto:
      "En un edificio con estudios y empresas circulan clientes y proveedores todo el día. Las reglas de ingreso salen del reglamento de propiedad horizontal, del reglamento interno o de lo que resuelva la asamblea, y cada propietario está obligado a cumplirlas.",
    norma: "Arts. 2046 inc. a) y 2058",
  },
  {
    icon: Building2,
    titulo: "Instalaciones que tienen décadas",
    texto:
      "Ascensores, montacargas, servicios centrales y cañerías son partes necesariamente comunes. El administrador debe atender su conservación y cumplir las verificaciones que imponen las reglamentaciones locales.",
    norma: "Arts. 2041 y 2067 inc. c)",
  },
];

const barrioFacts = [
  {
    icon: MapPin,
    title: "Microcentro está en San Nicolás",
    text: "La Ciudad no reconoce al Microcentro como barrio: buena parte de esa zona pertenece a San Nicolás, uno de los barrios de la Comuna 1. Sus límites oficiales incluyen la Avenida Córdoba, Callao, Rivadavia, Bartolomé Mitre, Rosales y Eduardo Madero, y la ficha del Gobierno de la Ciudad le asigna 2,3 kilómetros cuadrados.",
  },
  {
    icon: Church,
    title: "Una capilla de 1733",
    text: "El nombre viene de la capilla de San Nicolás que fundó en 1733 Domingo de Acasusso, en la esquina de las actuales Carlos Pellegrini y Corrientes. Cuando la ciudad se dividió en seis parroquias, la de San Nicolás quedó como una de ellas.",
  },
  {
    icon: Landmark,
    title: "Del Obelisco a Tribunales",
    text: "La ficha oficial le asigna a San Nicolás 28.667 habitantes según el censo de 2001, con una densidad de 12.463,9 por kilómetro cuadrado, y nombra entre sus sitios al Obelisco, el Teatro Colón y el edificio de Tribunales.",
  },
];

export default function MicrocentroPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            breadcrumbSchema([
              { name: "Inicio", url: site.url },
              {
                name: "Administración de consorcios en el Microcentro",
                url: `${site.url}/administracion-de-consorcios-microcentro`,
              },
            ]),
            barrioServiceSchema("Microcentro", "/administracion-de-consorcios-microcentro", metadata.description, "San Nicolás"),
          ]),
        }}
      />

      {/* HERO */}
      <Section spacing="tight" className="pt-24 sm:pt-28">
        <Container>
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="max-w-[64ch] lg:col-span-7">
              <p className="eyebrow">
                Microcentro · San Nicolás · Comuna 1 · CABA
              </p>
              <h1 className="mt-3 font-display text-[2.5rem] leading-[1.15] tracking-[-0.035em] text-balance text-navy-900 sm:text-[3.5rem]">
                Administración de consorcios en el Microcentro
                <span className="mt-3 block text-[1.25rem] leading-snug tracking-[-0.01em] text-ink-700 sm:text-[1.5rem]">
                  Barrio de San Nicolás, Comuna 1
                </span>
              </h1>
              <p className="mt-6 max-w-[58ch] text-[18px] leading-relaxed text-ink-800">
                Pisos de oficinas, departamentos, cocheras y locales bajo un mismo
                reglamento: en el Microcentro, el destino de cada unidad decide quién
                vota, quién paga y qué obra se puede hacer. Somos contadores públicos
                inscriptos en el Registro de la Ciudad.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <Button href="/contacto" variant="primary" size="lg">
                  Pedir una propuesta sin cargo
                </Button>
                <Button href={`${site.contact.whatsappHref}?text=${encodeURIComponent("Hola, soy propietario / del consejo de un consorcio de __ unidades en el Microcentro y quiero una propuesta de administración.")}`} variant="secondary" size="lg">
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
                  src="/zonas/diagonal-norte-microcentro.jpg"
                  alt="Edificios de oficinas a ambos lados de la Diagonal Norte vistos desde una terraza, con el Obelisco al fondo"
                  width={1600}
                  height={1200}
                  priority
                  className="h-[320px] w-full object-cover sm:h-[400px] lg:h-[520px]"
                  sizes="(min-width: 1024px) 40vw, 100vw"
                />
              </div>
              <figcaption className="mt-2 text-[13px] text-ink-700/80">
                Diagonal Norte desde el Edificio Bencich (recorte). Foto:{" "}
                <a href="https://commons.wikimedia.org/wiki/File:Diagonal_Norte,_Buenos_Aires,_vista_desde_Edificio_Bencich_02.jpg" target="_blank" rel="noopener noreferrer" className="underline decoration-ink-700/30 underline-offset-2 hover:decoration-ink-700">Roberto Fiadone</a>,{" "}
                <a href="https://creativecommons.org/licenses/by-sa/4.0/deed.es" target="_blank" rel="noopener noreferrer" className="whitespace-nowrap underline decoration-ink-700/30 underline-offset-2 hover:decoration-ink-700">CC BY-SA 4.0</a>.
              </figcaption>
            </figure>
          </div>
        </Container>
      </Section>

      {/* EL REGLAMENTO, INCISO POR INCISO */}
      <Section tone="muted" spacing="default">
        <Container>
          <Reveal>
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-16">
              <div className="lg:col-span-5">
                <p className="eyebrow">
                  Un edificio, varios destinos
                </p>
                <h2 className="mt-3 font-display text-[2rem] leading-[1.15] tracking-[-0.035em] text-balance text-navy-900 sm:text-[2.5rem]">
                  Seis incisos del reglamento que conviene tener a mano
                </h2>
              </div>
              <div className="lg:col-span-7 lg:pt-8">
                <p className="text-[16.5px] leading-relaxed text-ink-700">
                  El artículo 2056 del{" "}
                  <a href={CCYC_URL} target="_blank" rel="noopener noreferrer" className={linkClass}>
                    Código Civil y Comercial
                  </a>{" "}
                  enumera lo que todo reglamento de propiedad horizontal debe contener.
                  En un edificio de viviendas, varios de esos incisos se leen una vez y
                  se olvidan. En un edificio del Microcentro, donde la misma planta
                  puede tener un estudio, una vivienda y una cochera asignada, son los
                  que se consultan en cada asamblea.
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.06}>
            <ul className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
              {incisos.map((inc) => (
                <li
                  key={inc.letra}
                  className="flex flex-col card p-6 sm:p-7"
                >
                  <div className="flex items-start gap-4">
                    <span
                      aria-hidden="true"
                      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-navy-900 font-display text-[1.25rem] leading-none text-cream-50"
                    >
                      {inc.letra}
                    </span>
                    <h3 className="font-display text-[1.15rem] leading-snug text-navy-900">
                      <span className="sr-only">Inciso {inc.letra}: </span>
                      {inc.texto}
                    </h3>
                  </div>
                  <p className="mt-4 text-[15px] leading-relaxed text-ink-700">{inc.porQue}</p>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.1}>
            <p className="mt-10 max-w-[72ch] text-[15.5px] leading-relaxed text-ink-700">
              Además del reglamento de propiedad horizontal puede existir un
              reglamento interno con las reglas de uso cotidiano, y el artículo 2046
              obliga a cumplir los dos. Qué contiene el reglamento y cómo se cambia
              está en la nota sobre el{" "}
              <a href="/blog/reglamento-de-copropiedad" className={linkClass}>
                reglamento de copropiedad
              </a>
              .
            </p>
          </Reveal>
        </Container>
      </Section>

      {/* DE OFICINA A VIVIENDA */}
      <Section tone="default" spacing="default">
        <Container>
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
            <Reveal className="lg:col-span-7">
              <p className="eyebrow">
                De oficina a vivienda
              </p>
              <h2 className="mt-3 font-display text-[2rem] leading-[1.15] tracking-[-0.035em] text-balance text-navy-900 sm:text-[2.5rem]">
                Cuatro preguntas, en este orden, antes de reconvertir una unidad
              </h2>
              <p className="mt-5 max-w-[60ch] text-[16.5px] leading-relaxed text-ink-700">
                Cuando un propietario quiere pasar su oficina a vivienda, el consorcio
                no decide sobre el negocio de nadie, pero sí sobre el reglamento y las
                partes comunes. Este es el recorrido que hacemos con el consejo.
              </p>

              <ol className="mt-10 space-y-8">
                {pasos.map((p, i) => (
                  <li key={p.titulo} className="grid grid-cols-[auto_1fr] gap-5">
                    <span
                      aria-hidden="true"
                      className="pt-1 font-sans text-[13px] font-medium tabular-nums text-terra-700"
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <div className="border-l border-cream-300 pl-5">
                      <h3 className="font-display text-[1.25rem] leading-snug text-navy-900">
                        {p.titulo}
                      </h3>
                      <p className="mt-2 text-[15.5px] leading-relaxed text-ink-800">{p.texto}</p>
                      <p className="mt-3 text-[12.5px] font-medium text-terra-700">{p.norma}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </Reveal>

            <Reveal delay={0.08} className="lg:col-span-5 lg:pt-10">
              <aside className="rounded-[20px] bg-cream-100 p-7 ring-1 ring-cream-300 sm:p-8">
                <div className="flex items-center gap-3">
                  <ScrollText aria-hidden="true" strokeWidth={1.75} className="h-5 w-5 shrink-0 text-terra-700" />
                  <h3 className="font-display text-[1.3rem] leading-snug text-navy-900">
                    El régimen del Área Céntrica
                  </h3>
                </div>
                <p className="mt-4 text-[15px] leading-relaxed text-ink-700">
                  La{" "}
                  <a href={LEY_6508_URL} target="_blank" rel="noopener noreferrer" className={linkClass}>
                    Ley 6508
                  </a>{" "}
                  de la Ciudad, sancionada en diciembre de 2021, busca transformar el
                  Área Céntrica en un área urbana residencial, inteligente y sostenible,
                  con beneficios impositivos para quienes reformen o rehabiliten
                  inmuebles dentro del polígono.
                </p>
                <dl className="mt-6 space-y-5">
                  <div>
                    <dt className="text-[15px] font-medium text-navy-900">El polígono</dt>
                    <dd className="mt-1 text-[15px] leading-relaxed text-ink-700">
                      Santa Fe, Crucero General Belgrano, del Libertador, Leandro N. Alem,
                      Paseo Colón y Belgrano, y las calles Bernardo de Irigoyen y Carlos
                      Pellegrini, en ambas aceras (art. 2).
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[15px] font-medium text-navy-900">Usos mezclados</dt>
                    <dd className="mt-1 text-[15px] leading-relaxed text-ink-700">
                      En un proyecto con mixtura de usos, el beneficio se calcula solo
                      sobre lo invertido en la superficie destinada a viviendas o a las
                      actividades que la ley promueve (art. 13).
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[15px] font-medium text-navy-900">El plazo</dt>
                    <dd className="mt-1 text-[15px] leading-relaxed text-ink-700">
                      Los proyectos de reconversión podían presentarse hasta el 31 de
                      enero de 2024 (art. 23).
                    </dd>
                  </div>
                </dl>
                <p className="mt-6 text-[13px] leading-relaxed text-ink-700/80">
                  Un beneficio fiscal no reemplaza al reglamento: aunque la Ciudad
                  promueva la vivienda, el destino de cada unidad lo sigue fijando el
                  reglamento del edificio.
                </p>
              </aside>
            </Reveal>
          </div>
        </Container>
      </Section>

      {/* EL CONSORCIO MIXTO */}
      <Section tone="muted" spacing="default">
        <Container>
          <Reveal>
            <div className="max-w-[62ch]">
              <p className="eyebrow">
                Oficinas y viviendas
              </p>
              <h2 className="mt-3 font-display text-[2rem] leading-[1.15] tracking-[-0.035em] text-balance text-navy-900 sm:text-[2.5rem]">
                Lo que cambia cuando el edificio no es solo de departamentos
              </h2>
              <p className="mt-5 text-[16.5px] leading-relaxed text-ink-700">
                Un estudio que recibe clientes y una familia que vive en el piso de
                arriba usan el mismo hall, el mismo ascensor y la misma caja de
                expensas. Estos son los temas que en el Microcentro aparecen más
                seguido, con el artículo del Código que los ordena.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <ul className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-2">
              {mixtos.map((m) => (
                <li key={m.titulo} className="flex flex-col card p-6 sm:p-7">
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-cream-100 ring-1 ring-cream-300">
                      <m.icon aria-hidden="true" strokeWidth={1.75} className="h-5 w-5 text-terra-700" />
                    </span>
                    <h3 className="font-display text-[1.25rem] leading-snug text-navy-900">{m.titulo}</h3>
                  </div>
                  <p className="mt-4 text-[15.5px] leading-relaxed text-ink-800">{m.texto}</p>
                  <p className="mt-auto pt-4 text-[12.5px] font-medium text-terra-700">
                    Código Civil y Comercial, {m.norma.toLowerCase()}
                  </p>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.12}>
            <p className="mt-10 max-w-[72ch] text-[15.5px] leading-relaxed text-ink-700">
              Muchas oficinas están alquiladas, y quien ocupa la unidad no siempre es
              quien vota. Cómo se reparten las expensas entre dueño e inquilino está en
              la nota sobre{" "}
              <a href="/blog/quien-paga-las-expensas-propietario-o-inquilino" className={linkClass}>
                quién paga las expensas
              </a>
              , y los controles de un edificio con años, en las guías de{" "}
              <a href="/blog/mantenimiento-obligatorio-de-ascensores-en-caba" className={linkClass}>
                mantenimiento de ascensores
              </a>{" "}
              y{" "}
              <a href="/blog/certificaciones-obligatorias-de-un-edificio-en-caba" className={linkClass}>
                certificaciones obligatorias
              </a>
              .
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
                  El Microcentro en el mapa oficial: San Nicolás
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
                  Fuente:{" "}
                  <a href={BARRIO_URL} target="_blank" rel="noopener noreferrer" className="underline decoration-ink-700/30 underline-offset-2 hover:decoration-ink-700">
                    ficha del barrio de San Nicolás
                  </a>{" "}
                  del Gobierno de la Ciudad.
                </p>
              </div>
              <div className="lg:col-span-6 lg:flex lg:flex-col lg:justify-center">
                <div className="relative isolate z-0 h-[320px] w-full overflow-hidden rounded-[20px] border border-cream-300 bg-cream-100 sm:h-[420px]">
                  <iframe
                    title="Microcentro, barrio de San Nicolás, en Google Maps"
                    src="https://www.google.com/maps?q=San+Nicol%C3%A1s,+Ciudad+Aut%C3%B3noma+de+Buenos+Aires&z=15&hl=es&output=embed"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="h-full w-full border-0"
                  />
                </div>
                <p className="mt-2 text-[13px] text-ink-700/80">
                  San Nicolás, en la Comuna 1, entre la Avenida Córdoba, Callao y Rivadavia.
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
                  Primero el mapa de unidades, después la liquidación
                </h2>
                <p className="mt-5 max-w-[56ch] text-[16px] leading-relaxed text-ink-700">
                  Cuando tomamos un consorcio del centro armamos un cuadro con cada
                  unidad funcional y complementaria: su destino según el reglamento, su
                  porcentual de expensas y a qué unidad sirve cada cochera o baulera. Con
                  eso controlamos que la liquidación aplique el porcentual correcto y
                  respondemos rápido cuando alguien pregunta si puede cambiar el uso de
                  su piso.
                </p>
                <p className="mt-4 max-w-[56ch] text-[16px] leading-relaxed text-ink-700">
                  Cada decisión que toca el reglamento llega a la asamblea con la mayoría
                  que exige y el artículo que la respalda. Cómo se cuentan esas mayorías
                  está en la nota sobre{" "}
                  <a href="/blog/asamblea-de-consorcio-quorum-y-mayorias" className={linkClass}>
                    quórum y mayorías
                  </a>
                  , el rol del consejo en{" "}
                  <a href="/blog/funciones-del-consejo-de-propietarios" className={linkClass}>
                    funciones del consejo de propietarios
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
                    <Briefcase aria-hidden="true" strokeWidth={1.75} className="h-4 w-4 text-terra-700" />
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
                    asambleas se hacen en su edificio, en el Microcentro.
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
        eyebrow="Para el consejo de un edificio mixto"
        title="Guías sobre reglamento, expensas y asambleas"
        tags={["reglamento", "expensas", "asamblea"]}
        tone="default"
      />

      <FaqSection
        items={microcentroFaq}
        title="Preguntas frecuentes sobre administración en el Microcentro"
        tone="muted"
      />

      {/* CTA FINAL */}
      <Section tone="muted" spacing="tight">
        <Container>
          <Reveal>
            <div className="card grid grid-cols-1 px-6 py-10 sm:px-12 sm:py-14 lg:px-16 gap-10 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-8">
                <h2 className="font-display text-[2rem] leading-[1.15] tracking-[-0.035em] text-balance text-navy-900 sm:text-[2.5rem]">
                  ¿Su edificio mezcla oficinas, viviendas y cocheras?
                </h2>
                <p className="mt-4 max-w-[58ch] text-[16.5px] leading-relaxed text-ink-700">
                  Envíennos la dirección, el reglamento y la última liquidación. Les
                  contamos qué revisaríamos primero y cómo administraríamos el
                  consorcio, sin costo.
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
