import { ChevronDownIcon } from "lucide-react"

import { preguntas } from "./contenido"
import { Container, SectionTitle } from "./layout"

/** Preguntas frecuentes: <details> nativo, sin JavaScript. */
export function Preguntas() {
  return (
    <section
      id="preguntas"
      aria-labelledby="preguntas-titulo"
      className="scroll-mt-4 py-20 md:py-28"
    >
      <Container className="grid gap-10 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
        <div>
          <p className="text-sm font-semibold tracking-[0.08em] text-muted-foreground uppercase">
            Guías y FAQ
          </p>
          <SectionTitle id="preguntas-titulo" className="mt-3">
            Preguntas <em>frecuentes</em>
          </SectionTitle>
          <p className="mt-4 max-w-sm text-base leading-relaxed text-muted-foreground">
            Lo que más se pregunta antes de dormir en la montaña.
          </p>
        </div>

        <div className="divide-y divide-border border-y border-border">
          {preguntas.map(({ pregunta, respuesta }) => (
            <details key={pregunta} className="group py-1">
              <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-3 text-base font-semibold [&::-webkit-details-marker]:hidden">
                <h3>{pregunta}</h3>
                <ChevronDownIcon
                  aria-hidden
                  className="size-5 shrink-0 transition-transform group-open:rotate-180 motion-reduce:transition-none"
                />
              </summary>
              <p className="pb-5 text-[15px] leading-relaxed text-muted-foreground">{respuesta}</p>
            </details>
          ))}
        </div>
      </Container>
    </section>
  )
}
