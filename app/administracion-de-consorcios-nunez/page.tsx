import type { Metadata } from "next";
import Image from "next/image";
import {
  BadgeCheck,
  Building2,
  Calculator,
  CloudRain,
  Droplets,
  KeyRound,
  MapPin,
  PiggyBank,
  ShieldCheck,
  TrainFront,
  Wrench,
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
import { cn } from "@/lib/utils";
import { site } from "@/content/site";
import type { FaqItem } from "@/content/faq";
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon";

export const metadata: Metadata = buildMetadata({
  title: "Administración de Consorcios en Núñez",
  description:
    "Consorcios en Núñez, en la cuenca del arroyo Medrano: contadores con RPA 8192 que cuidan azoteas, desagües, bombas y seguro, y reparten bien cada reparación.",
  path: "/administracion-de-consorcios-nunez",
});

const linkClass =
  "font-medium text-terra-700 underline decoration-terra-700/30 underline-offset-4 transition-colors hover:decoration-terra-700";

const CCYC_URL =
  "https://servicios.infoleg.gob.ar/infolegInternet/anexos/235000-239999/235975/texact.htm";
const BARRIO_URL = "https://buenosaires.gob.ar/laciudad/barrios/nunez";
const COMUNA_13_URL =
  "https://buenosaires.gob.ar/gcaba_historico/gobierno/gestion-comunal/comunas/comuna-13/sede-comunal-13";
const CUENCA_MEDRANO_URL =
  "https://buenosaires.gob.ar/gcaba_historico/desarrollourbano/desarrollo/proyectos-y-obras/cuenca-medrano";
const ALIVIADORES_URL =
  "https://buenosaires.gob.ar/gcaba_historico/noticias/avanzan-las-obras-de-los-aliviadores-en-el-arroyo-medrano-que-beneficiaran";

// FAQ propia de la landing: ángulo agua, partes comunes y quién paga cada reparación.
// Sin preguntas de honorarios, cambio de administrador, amenities ni auditoría (ya están en las otras landings).
const nunezFaq: FaqItem[] = [
  {
    question: "Se filtra agua desde la terraza a un departamento del último piso. ¿Quién paga el arreglo?",
    answer:
      "Los techos, azoteas y terrazas son partes necesariamente comunes según el artículo 2041 del Código Civil y Comercial, y su reparación es expensa común ordinaria (artículo 2048). Lo que está dentro del departamento, como revestimientos y artefactos, es parte propia (artículo 2043) y su conservación corre por cuenta del dueño. Si el reglamento le asigna a una unidad el uso exclusivo de la terraza, hay que leer qué dice sobre su mantenimiento antes de repartir el gasto.",
  },
  {
    question: "Para reparar una cañería común hay que entrar a un departamento. ¿El propietario puede negarse?",
    answer:
      "No. El inciso e) del artículo 2046 obliga a cada propietario a permitir el acceso a su unidad para reparar cosas y partes comunes y bienes del consorcio. Lo razonable es coordinar día y horario con anticipación y dejar constancia del trabajo hecho y de cómo quedó la unidad.",
  },
  {
    question: "Una tormenta dejó fuera de servicio la bomba del edificio. ¿Podemos usar el fondo de reserva?",
    answer:
      "Sí, si es un gasto imprevisto y mayor que los ordinarios, con un requisito: el administrador necesita la autorización previa del consejo de propietarios para disponer total o parcialmente del fondo (artículos 2064 inciso c y 2067 inciso d). Si el edificio no tiene consejo, la decisión vuelve a la asamblea.",
  },
  {
    question: "¿El seguro del consorcio cubre los daños por agua?",
    answer:
      "Depende de la póliza. El artículo 2067 inciso h) obliga a mantener un seguro integral de consorcio que incluya incendio, responsabilidad civil y demás riesgos de práctica, y permite asegurar otros riesgos que la asamblea resuelva cubrir. Qué daños por agua entran, con qué franquicia y con qué sumas, está en las condiciones de cada póliza: por eso la revisamos con el consejo antes de cada renovación.",
  },
  {
    question: "Con las obras del arroyo Medrano, ¿el edificio ya no tiene que preocuparse por el agua?",
    answer:
      "Las obras de la Ciudad mejoran el desagüe de la cuenca, pero no reemplazan el mantenimiento del edificio. Las azoteas, los embudos, las cañerías de desagüe y las bombas propias del consorcio siguen siendo partes comunes, y su conservación es una obligación del administrador según el inciso c) del artículo 2067.",
  },
];

// Recorrido del agua de arriba hacia abajo: qué parte del edificio es común y qué se revisa.
const recorrido = [
  {
    nivel: "Azotea y terrazas",
    norma: "Art. 2041, inc. c)",
    comun: "Techos, azoteas, terrazas y patios solares son partes necesariamente comunes.",
    revisamos:
      "Membrana, embudos y canaletas antes de la temporada de lluvias, con el estado documentado para el consejo.",
  },
  {
    nivel: "Cañerías y desagües",
    norma: "Art. 2041, inc. f)",
    comun:
      "Las cañerías que conducen fluidos son comunes en toda su extensión; los cableados, hasta su ingreso a la unidad.",
    revisamos:
      "Columnas de desagüe pluvial y cloacal, con un plomero identificado en la liquidación por cada intervención.",
  },
  {
    nivel: "Muros exteriores",
    norma: "Art. 2041, inc. i)",
    comun: "Los muros exteriores y los divisorios con partes comunes son del consorcio.",
    revisamos:
      "Humedades en medianeras y frentes, que suelen ser el primer aviso de una filtración que viene de arriba.",
  },
  {
    nivel: "Bombas y servicios centrales",
    norma: "Art. 2041, incs. e) y k)",
    comun:
      "Los locales e instalaciones de los servicios centrales y los artefactos de beneficio común son comunes.",
    revisamos:
      "Bombas de agua y de desagote con su contrato de mantenimiento, y el tanque, que tiene su propia limpieza obligatoria.",
  },
];

// Casos con veredicto: quién paga cuando entra agua.
const casos = [
  {
    situacion: "Filtración desde la azotea común hacia un departamento",
    veredicto: "Reparar la azotea es expensa común ordinaria, en proporción a la parte indivisa de cada unidad.",
    norma: "Arts. 2041 y 2048",
  },
  {
    situacion: "Pérdida en una canilla o un artefacto dentro de la unidad",
    veredicto: "Es parte propia: la conservación y la reparación están a cargo del dueño de esa unidad.",
    norma: "Arts. 2043 y 2048",
  },
  {
    situacion: "La reparación de una cañería común exige entrar a un departamento",
    veredicto: "El propietario está obligado a permitir el acceso para reparar partes comunes.",
    norma: "Art. 2046, inc. e)",
  },
  {
    situacion: "Hay que reemplazar una bomba de golpe y la expensa del mes no alcanza",
    veredicto: "Se puede usar el fondo de reserva con autorización previa del consejo de propietarios.",
    norma: "Arts. 2064 y 2067, inc. d)",
  },
  {
    situacion: "La asamblea quiere sumar una cobertura que la póliza actual no tiene",
    veredicto: "Puede resolverlo: el seguro integral es el piso, y se aseguran además los riesgos que decida la asamblea.",
    norma: "Art. 2067, inc. h)",
  },
];

// Lo que hace la administración, ordenado por momento.
const momentos = [
  {
    icon: Wrench,
    cuando: "Antes de la temporada de lluvias",
    texto:
      "Revisión de azotea, embudos, rejillas y bombas, con presupuesto comparado si algo hay que arreglar. El gasto entra en el presupuesto anual en lugar de llegar como sorpresa.",
  },
  {
    icon: CloudRain,
    cuando: "Durante una tormenta",
    texto:
      "El encargado o el consejo tienen a mano los teléfonos del plomero y del service de bombas, y saben a quién avisar en la administración.",
  },
  {
    icon: ShieldCheck,
    cuando: "Después del daño",
    texto:
      "Fotos, denuncia a la aseguradora dentro de los plazos de la póliza, presupuestos y una liquidación que separa lo que paga el consorcio de lo que es de cada unidad.",
  },
];

const barrioFacts = [
  {
    icon: MapPin,
    title: "Un límite que es la boca de un arroyo",
    text: "Entre los límites oficiales de Núñez están la Avenida Cabildo, Crisólogo Larralde, Zapiola, Congreso, la Avenida del Libertador, Udaondo, Lugones, el eje de desembocadura del arroyo Medrano, el Río de la Plata y la Avenida General Paz. Según el Gobierno de la Ciudad ocupa 4,5 kilómetros cuadrados.",
    href: BARRIO_URL,
    linkLabel: "Ficha oficial del barrio",
  },
  {
    icon: Droplets,
    title: "La cuenca del Medrano",
    text: "El arroyo nace en el partido de San Martín y desemboca en el Río de la Plata; su último tramo corre a cielo abierto desde la Avenida Cantilo. La Ciudad construye dos túneles aliviadores bajo Crisólogo Larralde y Ciudad de la Paz, que en junio de 2026 informaba con un 90% de avance y que beneficiarán a vecinos de Saavedra, Núñez y Belgrano.",
    href: ALIVIADORES_URL,
    linkLabel: "Las obras, según la Ciudad",
  },
  {
    icon: TrainFront,
    title: "Un pueblo que llegó en tren",
    text: "Florencio Emeterio Núñez impulsó la fundación del pueblo. El 27 de abril de 1873 llegó un tren con unas dos mil personas y ese mismo día se inauguró la estación del Ferrocarril del Norte que lleva su nombre. El barrio celebra su aniversario cada 27 de abril.",
  },
];

export default function NunezPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            [
              breadcrumbSchema([
                { name: "Inicio", url: site.url },
                {
                  name: "Administración de consorcios en Núñez",
                  url: `${site.url}/administracion-de-consorcios-nunez`,
                },
              ]),
              barrioServiceSchema("Núñez", "/administracion-de-consorcios-nunez", metadata.description),
            ],
          ),
        }}
      />

      {/* HERO */}
      <Section spacing="tight" className="pt-24 sm:pt-28">
        <Container>
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="max-w-[64ch] lg:col-span-7">
              <Eyebrow>Núñez · Comuna 13 · CABA</Eyebrow>
              <h1 className="mt-3 font-display text-[2.5rem] leading-[1.15] tracking-[-0.035em] text-balance text-navy-900 sm:text-[3.5rem]">
                Administración de consorcios en Núñez
              </h1>
              <p className="mt-6 max-w-[60ch] text-[18px] leading-relaxed text-ink-800">
                Núñez está en una zona de barrancas que bajan hacia el río, y uno de
                sus límites oficiales es la desembocadura del arroyo Medrano. Para un
                consorcio, eso se traduce en azoteas, desagües, bombas y un seguro que
                tienen que estar al día. Somos un estudio de contadores públicos
                inscripto en el Registro de la Ciudad, y cuando entra agua les decimos
                qué paga el consorcio y qué paga cada unidad, con la norma a la vista.
              </p>

              <ul className="mt-9 flex flex-wrap items-center gap-2.5">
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

              <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
                <Button href="/contacto" variant="primary" size="lg">
                  Pedir una propuesta sin cargo
                </Button>
                <Button href={`${site.contact.whatsappHref}?text=${encodeURIComponent("Hola, soy propietario / del consejo de un consorcio de __ unidades en Núñez y quiero una propuesta de administración.")}`} variant="secondary" size="lg">
                  <WhatsAppIcon className="h-4 w-4" />
                  Escribir por WhatsApp
                </Button>
              </div>
            </div>

            <figure className="lg:col-span-5">
              <div className="overflow-hidden rounded-[20px] border border-cream-300">
                <Image
                  src="/zonas/escaleras-barranca-arias-nunez.jpg"
                  alt="Escalinata entre árboles que sube una barranca en Núñez, junto a un edificio de departamentos con balcones"
                  width={1280}
                  height={960}
                  priority
                  className="h-[320px] w-full object-cover sm:h-[400px] lg:h-[520px]"
                  sizes="(min-width: 1024px) 40vw, 100vw"
                />
              </div>
              <figcaption className="mt-2 text-[13px] text-ink-700/80">
                Escaleras en Arias al 1900, Núñez. Foto:{" "}
                <a href="https://commons.wikimedia.org/wiki/File:Escaleras_N%C3%BA%C3%B1ez_Buenos_Aires_02.jpg" target="_blank" rel="noopener noreferrer" className="underline decoration-ink-700/30 underline-offset-2 hover:decoration-ink-700">Roberto Fiadone</a>,{" "}
                <a href="https://creativecommons.org/licenses/by-sa/4.0/deed.es" target="_blank" rel="noopener noreferrer" className="underline decoration-ink-700/30 underline-offset-2 hover:decoration-ink-700">CC BY-SA 4.0</a>.
              </figcaption>
            </figure>
          </div>
        </Container>
      </Section>

      {/* EL BARRIO Y EL AGUA + MAPA */}
      <Section tone="muted" spacing="default">
        <Container>
          <Reveal>
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
              <div className="lg:col-span-6 lg:flex lg:flex-col lg:justify-center">
                <div className="relative isolate z-0 h-[320px] w-full overflow-hidden rounded-[20px] border border-cream-300 bg-cream-100 sm:h-[420px]">
                  <iframe
                    title="Núñez en Google Maps"
                    src="https://www.google.com/maps?q=N%C3%BA%C3%B1ez,+CABA&z=14&hl=es&output=embed"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="h-full w-full border-0"
                  />
                </div>
                <p className="mt-2 text-[13px] text-ink-700/80">
                  Núñez, en la Comuna 13, entre la Avenida Cabildo y el Río de la Plata.
                </p>
              </div>
              <div className="lg:col-span-6">
                <Eyebrow>El barrio y el agua</Eyebrow>
                <h2 className={cn(sectionTitle, "mt-3 text-navy-900")}>
                  Donde el Medrano llega al río
                </h2>
                <p className="mt-5 text-[16.5px] leading-relaxed text-ink-700">
                  La Comuna 13, que Núñez comparte con Belgrano y Colegiales, está{" "}
                  <a href={COMUNA_13_URL} target="_blank" rel="noopener noreferrer" className={linkClass}>
                    según la Ciudad
                  </a>{" "}
                  en una de las zonas más altas de Buenos Aires, «caracterizada por
                  barrancas y lomadas que bajan en dirección al río». Núñez es el tramo
                  donde esa bajada termina.
                </p>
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
                          {fact.href ? (
                            <>
                              {" "}
                              <a href={fact.href} target="_blank" rel="noopener noreferrer" className={linkClass}>
                                {fact.linkLabel}
                              </a>
                              .
                            </>
                          ) : null}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
                <p className="mt-8 text-[14.5px] leading-relaxed text-ink-700">
                  El tramo a cielo abierto y el resto de las obras previstas en la cuenca
                  figuran en la página del{" "}
                  <a href={CUENCA_MEDRANO_URL} target="_blank" rel="noopener noreferrer" className={linkClass}>
                    proyecto Cuenca Medrano
                  </a>{" "}
                  del Gobierno de la Ciudad.
                </p>
              </div>
            </div>
          </Reveal>
        </Container>
      </Section>

      {/* EL RECORRIDO DEL AGUA EN EL EDIFICIO */}
      <Section tone="default" spacing="default">
        <Container>
          <Reveal>
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-16">
              <div className="lg:col-span-5">
                <Eyebrow>De la azotea a la sala de bombas</Eyebrow>
                <h2 className={cn(sectionTitle, "mt-3 text-navy-900")}>
                  Por dónde pasa el agua, y de quién es cada tramo
                </h2>
              </div>
              <div className="lg:col-span-7 lg:pt-8">
                <p className="text-[16.5px] leading-relaxed text-ink-700">
                  Casi todo lo que el agua recorre en un edificio, desde que cae en la
                  azotea hasta que sale por el desagüe, es parte común. Lo dice el
                  artículo 2041 del{" "}
                  <a href={CCYC_URL} target="_blank" rel="noopener noreferrer" className={linkClass}>
                    Código Civil y Comercial
                  </a>
                  , y el 2067 le encarga al administrador «atender a la conservación de
                  las cosas y partes comunes». Así lo seguimos, piso por piso.
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <ol className="relative mt-12 space-y-0 border-l-2 border-cream-300 pl-8 sm:pl-10">
              {recorrido.map((r, i) => (
                <li key={r.nivel} className="relative pb-10 last:pb-0">
                  <span
                    aria-hidden="true"
                    className="absolute -left-[calc(2rem+1px)] top-0 flex h-8 w-8 -translate-x-1/2 items-center justify-center rounded-full bg-navy-900 text-[13px] font-semibold text-sky-100 sm:-left-[calc(2.5rem+1px)]"
                  >
                    {i + 1}
                  </span>
                  <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:gap-10">
                    <div className="lg:col-span-4">
                      <h3 className="font-display text-[1.3rem] leading-snug text-navy-900">{r.nivel}</h3>
                      <p className="mt-1 text-[12.5px] font-medium text-terra-700">{r.norma}</p>
                    </div>
                    <p className="text-[15.5px] leading-relaxed text-ink-700 lg:col-span-4">{r.comun}</p>
                    <div className="lg:col-span-4">
                      <p className="text-xs font-medium uppercase tracking-[0.18em] text-ink-700/80">
                        Qué revisamos
                      </p>
                      <p className="mt-2 text-[15px] leading-relaxed text-ink-800">{r.revisamos}</p>
                    </div>
                  </div>
                </li>
              ))}
            </ol>
          </Reveal>

          <Reveal delay={0.12}>
            <p className="mt-12 max-w-[70ch] text-[15.5px] leading-relaxed text-ink-700">
              La limpieza del tanque tiene plazos propios en la Ciudad, explicados en la
              nota sobre{" "}
              <a href="/blog/tanques-de-agua-limpieza-obligatoria-caba" className={linkClass}>
                limpieza de tanques de agua
              </a>
              , y el resto de los controles del edificio están reunidos en{" "}
              <a href="/blog/certificaciones-obligatorias-de-un-edificio-en-caba" className={linkClass}>
                las certificaciones obligatorias en CABA
              </a>
              .
            </p>
          </Reveal>
        </Container>
      </Section>

      {/* QUIÉN PAGA CUANDO ENTRA AGUA */}
      <Section tone="muted" spacing="default">
        <Container>
          <Reveal>
            <div className="max-w-[62ch]">
              <Eyebrow>Cuando entra agua</Eyebrow>
              <h2 className={cn(sectionTitle, "mt-3 text-navy-900")}>
                Qué paga el consorcio y qué paga cada unidad
              </h2>
              <p className="mt-5 text-[16.5px] leading-relaxed text-ink-700">
                La pregunta llega siempre después de una tormenta, con el techo de un
                departamento manchado. El Código separa las partes propias de las
                comunes, y de esa línea sale quién paga. El reglamento de cada
                edificio puede precisar casos, así que es lo primero que leemos.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="mt-12">
              <p className="text-[13px] text-ink-700/80 sm:hidden">Deslicen la tabla para ver la norma de cada caso.</p>
              <div className="mt-3 overflow-x-auto rounded-[20px] ring-1 ring-cream-300 sm:mt-0">
                <table className="w-full min-w-[640px] border-collapse bg-cream-50 text-left">
                  <caption className="sr-only">Quién paga cada reparación por agua según el Código Civil y Comercial</caption>
                  <thead>
                    <tr className="bg-cream-100 text-xs font-medium uppercase tracking-[0.14em] text-ink-700/80">
                      <th scope="col" className="px-5 py-4">Situación</th>
                      <th scope="col" className="px-5 py-4">Qué dice el Código</th>
                      <th scope="col" className="px-5 py-4">Norma</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-cream-300">
                    {casos.map((c) => (
                      <tr key={c.situacion} className="align-top">
                        <th scope="row" className="px-5 py-4 text-[15px] font-medium leading-snug text-navy-900">
                          {c.situacion}
                        </th>
                        <td className="px-5 py-4 text-[15px] leading-relaxed text-ink-700">{c.veredicto}</td>
                        <td className="whitespace-nowrap px-5 py-4 text-[13.5px] font-medium text-terra-700">{c.norma}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.12}>
            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
              <div className="flex gap-4 card p-6">
                <PiggyBank aria-hidden="true" strokeWidth={1.75} className="mt-0.5 h-5 w-5 shrink-0 text-terra-700" />
                <p className="text-[15px] leading-relaxed text-ink-700">
                  Un fondo de reserva integrado es lo que permite reemplazar una bomba
                  sin salir a pedir una extraordinaria de urgencia. Cómo se arma y cuándo
                  se usa, en la nota sobre{" "}
                  <a href="/blog/fondo-de-reserva-del-consorcio" className={linkClass}>
                    el fondo de reserva del consorcio
                  </a>
                  .
                </p>
              </div>
              <div className="flex gap-4 card p-6">
                <KeyRound aria-hidden="true" strokeWidth={1.75} className="mt-0.5 h-5 w-5 shrink-0 text-terra-700" />
                <p className="text-[15px] leading-relaxed text-ink-700">
                  El seguro integral es obligatorio, pero qué daños por agua cubre
                  depende de cada póliza. Qué pide la ley y qué conviene revisar está en{" "}
                  <a href="/blog/seguros-obligatorios-de-un-consorcio" className={linkClass}>
                    los seguros obligatorios de un consorcio
                  </a>
                  .
                </p>
              </div>
            </div>
          </Reveal>
        </Container>
      </Section>

      {/* CÓMO TRABAJAMOS: ANTES, DURANTE Y DESPUÉS + OFICINA */}
      <Section tone="default" spacing="default">
        <Container>
          <Reveal>
            <div className="max-w-[62ch]">
              <Eyebrow>Cómo trabajamos</Eyebrow>
              <h2 className={cn(sectionTitle, "mt-3 text-navy-900")}>
                Antes, durante y después de una tormenta
              </h2>
            </div>
          </Reveal>

          <Reveal delay={0.06}>
            <ol className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
              {momentos.map((m) => (
                <li key={m.cuando} className="flex flex-col rounded-[20px] bg-cream-100 p-7 ring-1 ring-cream-300">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-cream-50 ring-1 ring-cream-300">
                    <m.icon aria-hidden="true" strokeWidth={1.75} className="h-5 w-5 text-terra-700" />
                  </span>
                  <h3 className="mt-5 font-display text-[1.25rem] leading-snug text-navy-900">{m.cuando}</h3>
                  <p className="mt-3 text-[15.5px] leading-relaxed text-ink-700">{m.texto}</p>
                </li>
              ))}
            </ol>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
              <div className="lg:col-span-7">
                <p className="max-w-[56ch] text-[16px] leading-relaxed text-ink-700">
                  Todos los meses emitimos la liquidación con cada contratista
                  identificado y su comprobante, y cuando hay una reparación por agua
                  mostramos en renglones separados lo que paga el consorcio y lo que
                  corresponde a una unidad. Convocamos las asambleas en el edificio, y
                  el consejo tiene a disposición presupuestos, pólizas y facturas cuando
                  los pida.
                </p>
                <p className="mt-4 max-w-[56ch] text-[16px] leading-relaxed text-ink-700">
                  Las funciones del consejo en ese control están en la nota sobre{" "}
                  <a href="/blog/funciones-del-consejo-de-propietarios" className={linkClass}>
                    el consejo de propietarios
                  </a>
                  . Si el edificio hoy tiene otra administración, explicamos{" "}
                  <a href="/blog/como-cambiar-de-administrador-de-consorcio" className={linkClass}>
                    cómo es el traspaso
                  </a>
                  . El detalle de cada plan está en{" "}
                  <a href="/servicios" className={linkClass}>
                    servicios
                  </a>
                  , y si quieren contarnos cómo es su edificio, pueden{" "}
                  <a href="/contacto" className={linkClass}>
                    escribirnos
                  </a>
                  .
                </p>
              </div>
              <div className="lg:col-span-5 lg:flex lg:items-center">
                <div className="w-full rounded-[20px] bg-cream-100 p-7 ring-1 ring-cream-300">
                  <p className="flex items-center gap-2 eyebrow">
                    <Building2 aria-hidden="true" strokeWidth={1.75} className="h-4 w-4" />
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
                    Las asambleas se hacen en su edificio, y la documentación del
                    consorcio está siempre disponible para el consejo.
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

      <FaqSection
        items={nunezFaq}
        title="Preguntas frecuentes sobre administración en Núñez"
        tone="muted"
      />

      <RelatedPosts
        eyebrow="Para el consejo del edificio"
        title="Guías sobre mantenimiento, seguros y fondo de reserva"
        tags={["mantenimiento", "seguros", "fondo de reserva", "obligaciones CABA"]}
        tone="default"
      />

      {/* CTA FINAL */}
      <Section tone="muted" spacing="tight">
        <Container>
          <Reveal>
            <div className="card grid grid-cols-1 px-6 py-10 sm:px-12 sm:py-14 lg:px-16 gap-10 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-8">
                <h2 className="font-display text-[2rem] leading-[1.15] tracking-[-0.035em] text-balance text-navy-900 sm:text-[2.5rem]">
                  ¿Saben qué cubre hoy la póliza de su edificio?
                </h2>
                <p className="mt-4 max-w-[58ch] text-[16.5px] leading-relaxed text-ink-700">
                  Envíennos una liquidación reciente y, si la tienen a mano, la póliza
                  del consorcio. Les decimos qué revisaríamos antes de la próxima
                  temporada de lluvias y cómo administraríamos su edificio, sin costo.
                </p>
              </div>
              <div className="lg:col-span-4 lg:flex lg:justify-end">
                <Button href="/contacto" variant="primary" size="lg">
                  Pedir la revisión
                </Button>
              </div>
            </div>
          </Reveal>
        </Container>
      </Section>
    </>
  );
}
