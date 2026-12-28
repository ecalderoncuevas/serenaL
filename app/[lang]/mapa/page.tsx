import type { Metadata } from "next"
import { notFound } from "next/navigation"

import { Navbar } from "@/components/layout/Navbar"
import { MapSearch } from "@/components/map/MapSearch"
import { getDictionary } from "@/lib/dictionaries"
import { hasLocale, localePath } from "@/lib/i18n"

/**
 * Mapa (provisional mientras no exista): destino de «Explora el mapa», del
 * menú y de las chinchetas (?spot=…). El buscador se ve nada más entrar
 * (GET /mapa?q=…). No se indexa.
 */
type Props = {
  params: Promise<{ lang: string }>
  searchParams: Promise<Record<string, string | string[] | undefined>>
}

export async function generateMetadata({ params }: Pick<Props, "params">): Promise<Metadata> {
  const { lang } = await params
  if (!hasLocale(lang)) notFound()
  const t = getDictionary(lang)
  return {
    title: t.nav.map.title,
    robots: { index: false, follow: true },
    alternates: { canonical: localePath(lang, "/mapa") },
  }
}

export default async function MapaPage({ params, searchParams }: Props) {
  const { lang } = await params
  if (!hasLocale(lang)) notFound()
  const t = getDictionary(lang)
  const { q } = await searchParams
  const busqueda = (Array.isArray(q) ? q[0] : q)?.trim()

  return (
    <>
      <Navbar lang={lang} t={t} path="/mapa" logo />
      <main className="mx-auto w-full max-w-2xl px-4 pt-28 pb-20 sm:px-8">
        <MapSearch lang={lang} t={t} defaultValue={busqueda} />
        <h1 className="mt-12 font-serif text-[clamp(2.5rem,1.6rem+3vw,4rem)] leading-none text-balance">
          {t.map.title}
        </h1>
        {busqueda && (
          <p className="mt-6 text-lg">
            {t.map.searched}: «<strong className="font-semibold">{busqueda}</strong>»
          </p>
        )}
        <p className="mt-4 text-lg leading-relaxed text-text-2">{t.map.body}</p>
        <a
          href={localePath(lang)}
          className="mt-8 inline-flex min-h-11 items-center gap-2 font-semibold underline decoration-1 underline-offset-4 hover:decoration-2"
        >
          <span aria-hidden>←</span> {t.map.back}
        </a>
      </main>
    </>
  )
}
