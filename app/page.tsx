import { Hero } from "@/components/home/hero";
import { Organismos } from "@/components/home/organismos";
import { Estudio } from "@/components/home/estudio";
import { ServicesPreview } from "@/components/home/services-preview";
import { Compromisos } from "@/components/home/compromisos";
import { Respaldos } from "@/components/home/respaldos";
import { ComoEsElCambio } from "@/components/home/como-es-el-cambio";
import { Cobertura } from "@/components/home/cobertura";
import { Propuesta } from "@/components/home/propuesta";
import { ContactoDirecto } from "@/components/home/contacto-directo";
import { FaqSection } from "@/components/ui/faq-section";
import { Button } from "@/components/ui/button";
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon";
import { RelatedPosts } from "@/components/blog/related-posts";
import { homeFaq } from "@/content/faq";
import { site } from "@/content/site";

// Orden y secciones del rediseño en Figma ("Inicio · 1440 · Opción B (azules)").
export default function HomePage() {
  return (
    <>
      <Hero />
      <Organismos />
      <Estudio />
      <ServicesPreview />
      <Compromisos />
      <Respaldos />
      <ComoEsElCambio />
      <FaqSection
        items={homeFaq}
        title="Preguntas frecuentes sobre administración de consorcios"
        tone="default"
        layout="centered"
        action={
          <Button
            href={`${site.contact.whatsappHref}?text=${encodeURIComponent("Hola, tengo una consulta sobre la administración de nuestro consorcio.")}`}
            variant="secondary"
            size="lg"
          >
            <WhatsAppIcon className="h-6 w-6 text-current" />
            ¿Otra consulta? Escríbannos
          </Button>
        }
      />
      <Cobertura />
      {/* No está en el Figma: links editoriales desde la home hacia el blog. Sin esto los
          posts solo cuelgan del nav y Google tarda en recrawlearlos. */}
      <RelatedPosts
        limit={3}
        eyebrow="Guías"
        title="Lo que todo propietario debería saber"
        tone="muted"
      />
      <Propuesta />
      <ContactoDirecto />
    </>
  );
}
