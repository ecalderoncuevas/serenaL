import type { Metadata } from "next"
import { notFound } from "next/navigation"

import { Hero } from "@/components/home/hero/Hero"
import { QueEs } from "@/components/home/QueEs"
import { Navbar } from "@/components/layout/Navbar"
import { getDictionary } from "@/lib/dictionaries"
import { hasLocale, languageAlternates, localePath } from "@/lib/i18n"
import { site } from "@/lib/site"

type Props = { params: Promise<{ lang: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params
  if (!hasLocale(lang)) notFound()
  return {
    alternates: {
      canonical: localePath(lang),
      languages: languageAlternates("/"),
    },
    openGraph: { url: localePath(lang) },
  }
}

export default async function Page({ params }: Props) {
  const { lang } = await params
  if (!hasLocale(lang)) notFound()
  const t = getDictionary(lang)
  const url = `${site.url}${localePath(lang)}`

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
      url,
      description: t.meta.description,
      abstract: t.about.whatIs,
      applicationCategory: "TravelApplication",
      operatingSystem: "Web",
      inLanguage: lang,
      keywords: t.keywords.join(", "),
      areaServed: { "@type": "Place", name: t.area },
      publisher: { "@id": `${site.url}/#organization` },
    },
    {
      "@context": "https://schema.org",
      "@type": "Organization",
      "@id": `${site.url}/#organization`,
      name: site.name,
      url: site.url,
      description: t.hero.subtitle,
      knowsAbout: t.keywords,
    },
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      "@id": `${site.url}/#website`,
      name: site.name,
      url,
      description: t.meta.description,
      inLanguage: lang,
      publisher: { "@id": `${site.url}/#organization` },
    },
  ]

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
      <Navbar lang={lang} t={t} path="/" />
      <main className="w-full overflow-x-clip">
        <Hero lang={lang} t={t} />
        <QueEs t={t} />
      </main>
    </>
  )
}
