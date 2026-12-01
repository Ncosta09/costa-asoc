import type { ReactNode } from "react";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";
import { Faq } from "@/components/ui/faq";
import { Eyebrow, sectionTitle } from "@/components/ui/eyebrow";
import { faqSchema } from "@/lib/schema";
import type { FaqItem } from "@/content/faq";
import { cn } from "@/lib/utils";

type FaqSectionProps = {
  items: readonly FaqItem[];
  eyebrow?: string;
  title: string;
  tone?: "default" | "muted";
  /** split = título a la izquierda (páginas internas); centered = home del rediseño. */
  layout?: "split" | "centered";
  /** Acción debajo del acordeón (solo en `centered`). */
  action?: ReactNode;
};

export function FaqSection({
  items,
  eyebrow = "Preguntas frecuentes",
  title,
  tone = "muted",
  layout = "split",
  action,
}: FaqSectionProps) {
  const schema = (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema([...items])) }}
    />
  );

  if (layout === "centered") {
    return (
      <Section tone={tone} spacing="default" className="lg:py-[120px]">
        {schema}
        <Container className="flex flex-col items-center xl:max-w-[80rem]">
          <Reveal className="flex flex-col items-center gap-6 text-center">
            <Eyebrow>{eyebrow}</Eyebrow>
            <h2 className={cn(sectionTitle, "max-w-[820px] text-navy-900")}>{title}</h2>
          </Reveal>
          <Reveal delay={0.06} className="mt-10 w-full max-w-[880px] lg:mt-14">
            <Faq items={items} defaultOpenFirst />
          </Reveal>
          {action ? <div className="mt-10 lg:mt-14">{action}</div> : null}
        </Container>
      </Section>
    );
  }

  return (
    <Section tone={tone} spacing="default">
      {schema}
      <Container>
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <Reveal className="flex flex-col items-start gap-5">
              <Eyebrow>{eyebrow}</Eyebrow>
              <h2 className="font-display text-[2rem] leading-[1.1] tracking-[-0.03em] text-balance text-navy-900 sm:text-[2.5rem]">
                {title}
              </h2>
            </Reveal>
          </div>
          <div className="lg:col-span-8">
            <Reveal delay={0.08}>
              <Faq items={items} />
            </Reveal>
          </div>
        </div>
      </Container>
    </Section>
  );
}
