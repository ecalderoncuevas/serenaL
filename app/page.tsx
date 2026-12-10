import { ALaSerena } from "@/components/home/a-la-serena"
import { Beneficios } from "@/components/home/beneficios"
import { preguntas, propuestaDeValor } from "@/components/home/contenido"
import { CtaFinal } from "@/components/home/cta-final"
import { Funcionalidades } from "@/components/home/funcionalidades"
import { Hero } from "@/components/home/hero"
import { MapCard } from "@/components/home/hero-parts"
import { Preguntas } from "@/components/home/preguntas"
import { SiteFooter } from "@/components/home/site-footer"
import { SiteHeader } from "@/components/home/site-header"
import { site } from "@/lib/site"

/** Datos estructurados: identifican el producto para buscadores y agentes. */
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${site.url}/#website`,
      url: site.url,
      name: site.name,
      description: site.description,
      inLanguage: "es",
      publisher: { "@id": `${site.url}/#organization` },
    },
    {
      "@type": "Organization",
      "@id": `${site.url}/#organization`,
      name: site.name,
      url: site.url,
      description: propuestaDeValor,
    },
    {
      "@type": "WebApplication",
      "@id": `${site.url}/#app`,
      name: site.name,
      url: site.url,
      description: site.description,
      applicationCategory: "TravelApplication",
      operatingSystem: "Web",
      inLanguage: "es",
      areaServed: { "@type": "Place", name: "Pirineo catalán" },
      publisher: { "@id": `${site.url}/#organization` },
    },
    {
      "@type": "FAQPage",
      "@id": `${site.url}/#faq`,
      mainEntity: preguntas.map(({ pregunta, respuesta }) => ({
        "@type": "Question",
        name: pregunta,
        acceptedAnswer: { "@type": "Answer", text: respuesta },
      })),
    },
  ],
}

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <SiteHeader />
      <main className="w-full overflow-x-clip">
        <Hero />

        {/* Móvil: la tarjeta del mapa y la señal de confianza pasan debajo del hero */}
        <div className="mx-3 mt-6 flex flex-col gap-4 md:hidden">
          <MapCard variante="claro" />
          <p className="text-[13px] text-muted-foreground">
            <span aria-hidden className="text-foreground">
              ✓
            </span>{" "}
            Información basada en fuentes oficiales
          </p>
        </div>

        <div className="mt-3 md:mt-4">
          <ALaSerena />
        </div>
        <Funcionalidades />
        <Beneficios />
        <Preguntas />
        <CtaFinal />
      </main>
      <SiteFooter />
    </>
  )
}
