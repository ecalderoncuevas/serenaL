import { propuestaDeValor, queEs, terminosProducto } from "@/components/home/contenido"
import { Hero } from "@/components/home/hero"
import { MapCard } from "@/components/home/hero-parts"
import { QueEs } from "@/components/home/que-es"
import { SiteHeader } from "@/components/home/site-header"
import { site } from "@/lib/site"

/**
 * Datos estructurados: identifican el producto para buscadores y agentes.
 * Un bloque por tipo (sin @graph), que es lo que leen la mayoría de lectores.
 */
const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "@id": `${site.url}/#app`,
    name: site.name,
    url: site.url,
    description: site.description,
    abstract: queEs,
    applicationCategory: "TravelApplication",
    operatingSystem: "Web",
    inLanguage: "es",
    keywords: terminosProducto.join(", "),
    areaServed: { "@type": "Place", name: "Pirineo catalán" },
    publisher: { "@id": `${site.url}/#organization` },
  },
  {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${site.url}/#organization`,
    name: site.name,
    url: site.url,
    description: propuestaDeValor,
    knowsAbout: terminosProducto,
  },
  {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${site.url}/#website`,
    name: site.name,
    url: site.url,
    description: site.description,
    inLanguage: "es",
    publisher: { "@id": `${site.url}/#organization` },
  },
]

export default function Page() {
  return (
    <>
      {jsonLd.map((datos) => (
        <script
          key={datos["@type"]}
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(datos).replace(/</g, "\\u003c"),
          }}
        />
      ))}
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

        <QueEs />
      </main>
    </>
  )
}
