import { ArrowRightIcon } from "lucide-react"

import { antesYDespues, beneficios } from "./contenido"
import { Container, SectionTitle } from "./layout"

/** Beneficios: el cambio «antes / con Serena» y los tres argumentos de valor. */
export function Beneficios() {
  return (
    <section
      id="beneficios"
      aria-labelledby="beneficios-titulo"
      className="scroll-mt-4 bg-band py-20 md:py-28"
    >
      <Container>
        <p className="text-sm font-semibold tracking-[0.08em] text-muted-foreground uppercase">
          Beneficios
        </p>
        <SectionTitle id="beneficios-titulo" className="mt-3 max-w-2xl">
          Lo que cambia <em>con</em> Serena
        </SectionTitle>

        {/* Antes y con Serena */}
        <div className="mt-12 overflow-hidden rounded-2xl border border-border bg-card text-card-foreground">
          <div
            aria-hidden
            className="hidden grid-cols-[1fr_auto_1fr] gap-6 border-b border-border px-6 py-4 text-sm font-semibold tracking-[0.08em] uppercase md:grid"
          >
            <span className="text-muted-foreground">Antes</span>
            <span className="w-5" />
            <span>Con Serena</span>
          </div>
          <ul>
            {antesYDespues.map(({ antes, despues }) => (
              <li
                key={antes}
                className="grid gap-2 border-b border-border px-6 py-5 last:border-b-0 md:grid-cols-[1fr_auto_1fr] md:items-center md:gap-6"
              >
                <p className="text-[15px] leading-relaxed text-muted-foreground">
                  <span className="font-semibold md:sr-only">Antes: </span>
                  {antes}
                </p>
                <ArrowRightIcon aria-hidden className="hidden size-5 text-headline-accent md:block" />
                <p className="text-[15px] leading-relaxed font-medium">
                  <span className="font-semibold md:sr-only">Con Serena: </span>
                  {despues}
                </p>
              </li>
            ))}
          </ul>
        </div>

        {/* Tres argumentos */}
        <ul className="mt-12 grid gap-8 md:grid-cols-3">
          {beneficios.map(({ cifra, titulo, texto }) => (
            <li key={titulo}>
              <span aria-hidden className="font-serif text-5xl leading-none text-headline-accent italic">
                {cifra}
              </span>
              <h3 className="mt-3 text-lg font-semibold">{titulo}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-muted-foreground">{texto}</p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  )
}
