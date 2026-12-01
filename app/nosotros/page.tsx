import type { Metadata } from "next";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { IntroBlock } from "@/components/nosotros/intro-block";
import { PhilosophyList } from "@/components/nosotros/philosophy-list";
import { AccountingEdge } from "@/components/nosotros/accounting-edge";
import { HowWeWork } from "@/components/nosotros/how-we-work";
import { buildMetadata } from "@/lib/seo";
import { breadcrumbSchema, webPageSchema } from "@/lib/schema";
import { site } from "@/content/site";

const DESCRIPTION =
  "Estudio contable con foco en administración de consorcios desde 2009. Matrículas RPA 8192 y CAPHAI 2903. Conozcan nuestra filosofía y cómo trabajamos.";

export const metadata: Metadata = buildMetadata({
  title: "Nosotros",
  description: DESCRIPTION,
  path: "/nosotros",
});

export default function NosotrosPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            webPageSchema({
              type: "AboutPage",
              path: "/nosotros",
              name: `Nosotros | ${site.name}`,
              description: DESCRIPTION,
            }),
            breadcrumbSchema([
              { name: "Inicio", url: site.url },
              { name: "Nosotros", url: `${site.url}/nosotros` },
            ]),
          ]),
        }}
      />
      <IntroBlock />
      <PhilosophyList />
      <AccountingEdge />
      <HowWeWork />

      <Section tone="muted" spacing="tight">
        <Container>
          <Reveal>
            <div className="card grid grid-cols-1 px-6 py-10 sm:px-12 sm:py-14 lg:px-16 gap-10 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-8">
                <h2 className="font-display text-[2rem] leading-[1.15] tracking-[-0.035em] text-balance text-navy-900 sm:text-[2.5rem]">
                  Conozcamos el edificio en una primera reunión
                </h2>
                <p className="mt-5 max-w-[58ch] text-[16.5px] leading-relaxed text-ink-700">
                  Sin compromiso. Llevamos un diagnóstico inicial al consejo y
                  presentamos una propuesta a medida.
                </p>
              </div>
              <div className="lg:col-span-4 lg:flex lg:justify-end">
                <Button href="/contacto" variant="primary" size="lg">
                  Coordinar reunión
                </Button>
              </div>
            </div>
          </Reveal>
        </Container>
      </Section>
    </>
  );
}
