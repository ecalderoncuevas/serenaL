import type { Metadata } from "next"
import Link from "next/link"

import { estados } from "@/components/home/estados"
import { Container } from "@/components/home/layout"
import { MapPreview } from "@/components/home/map-preview"
import { SiteFooter } from "@/components/home/site-footer"
import { SiteHeader } from "@/components/home/site-header"

export const metadata: Metadata = {
  title: "Mapa",
  description: "El mapa legal de vivac de Serena para el Pirineo catalán, en preparación.",
  alternates: { canonical: "/mapa" },
  // Página provisional: que no compita con la Home en los buscadores
  robots: { index: false, follow: true },
}

const tipos: Record<string, string> = { vivac: "Vivac", tienda: "Tienda", refugio: "Refugio" }

/**
 * Destino del buscador y de los enlaces «Explorar el mapa». El mapa
 * interactivo aún no existe: la página lo dice claramente y recoge lo que se
 * ha buscado, en vez de dar un 404.
 */
export default async function MapaPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}) {
  const params = await searchParams
  const uno = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v)

  const q = uno(params.q)
  const estado = estados.find((e) => e.slug === uno(params.estado))
  const tipo = tipos[uno(params.tipo) ?? ""]
  const filtros = [q && `«${q}»`, estado?.label, tipo].filter(Boolean)

  return (
    <>
      <SiteHeader />
      <main className="w-full overflow-x-clip">
        <Container className="grid items-center gap-10 py-16 md:py-24 lg:grid-cols-2">
          <div>
            <p className="text-sm font-semibold tracking-[0.08em] text-muted-foreground uppercase">
              Mapa
            </p>
            <h1 className="mt-3 font-serif text-[clamp(2.25rem,5vw,3.5rem)] leading-[1.05]">
              El mapa está <em>en preparación</em>
            </h1>
            <p className="mt-4 max-w-lg text-base leading-relaxed text-muted-foreground md:text-lg">
              Estamos verificando la normativa de cada zona del Pirineo catalán
              antes de publicarla. Mientras tanto, en la Home tienes cómo
              funciona Serena y qué significa cada estado legal.
            </p>
            {filtros.length > 0 && (
              <p className="mt-4 text-base">
                Has buscado: <strong>{filtros.join(" · ")}</strong>
              </p>
            )}
            <Link
              prefetch={false}
              href="/#funcionalidades"
              className="mt-8 inline-flex h-12 items-center rounded-full bg-foreground px-6 text-sm font-semibold text-background"
            >
              Ver cómo funciona
            </Link>
          </div>
          <div className="aspect-[4/3] overflow-hidden rounded-3xl">
            <MapPreview />
          </div>
        </Container>
      </main>
      <SiteFooter />
    </>
  )
}
