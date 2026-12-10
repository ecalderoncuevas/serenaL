import Link from "next/link"
import { Container } from "@/components/home/layout"
import { SiteFooter } from "@/components/home/site-footer"
import { SiteHeader } from "@/components/home/site-header"

/** 404 propia: Next ya responde con el código 404; esto solo la hace útil. */
export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main className="w-full">
        <Container className="py-24 text-center md:py-32">
          <p className="text-sm font-semibold tracking-[0.08em] text-muted-foreground uppercase">
            Error 404
          </p>
          <h1 className="mt-3 font-serif text-[clamp(2.25rem,5vw,3.5rem)] leading-[1.05]">
            Esta página se ha <em>perdido</em> en la niebla
          </h1>
          <p className="mx-auto mt-4 max-w-md text-base leading-relaxed text-muted-foreground">
            La dirección no existe o ha cambiado. Vuelve al inicio para seguir
            buscando dónde dormir.
          </p>
          <Link
            prefetch={false}
            href="/"
            className="mt-8 inline-flex h-12 items-center rounded-full bg-foreground px-6 text-sm font-semibold text-background"
          >
            Volver al inicio
          </Link>
        </Container>
      </main>
      <SiteFooter />
    </>
  )
}
