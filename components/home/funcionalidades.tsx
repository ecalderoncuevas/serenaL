import { cn } from "@/lib/utils"

import { funcionalidades, significadoEstados } from "./contenido"
import { estados } from "./estados"
import { Container, SectionTitle } from "./layout"

/** Características y funcionalidades, con la leyenda de los cinco estados. */
export function Funcionalidades() {
  return (
    <section
      id="funcionalidades"
      aria-labelledby="funcionalidades-titulo"
      className="scroll-mt-4 py-20 md:py-28"
    >
      <Container>
        <p className="text-sm font-semibold tracking-[0.08em] text-muted-foreground uppercase">
          Funcionalidades
        </p>
        <SectionTitle id="funcionalidades-titulo" className="mt-3 max-w-2xl">
          Todo lo que necesitas saber <em>antes</em> de salir
        </SectionTitle>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
          Serena junta en un mismo sitio lo que hoy está repartido entre webs,
          PDF y normativas de cada parque.
        </p>

        <ul className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {funcionalidades.map(({ Icon, titulo, texto }) => (
            <li
              key={titulo}
              className="flex flex-col gap-4 rounded-2xl border border-border bg-card p-6 text-card-foreground"
            >
              <span className="inline-flex size-11 items-center justify-center rounded-full bg-alpenglow-suave text-nit">
                <Icon aria-hidden className="size-5" />
              </span>
              <h3 className="text-lg leading-snug font-semibold">{titulo}</h3>
              <p className="text-[15px] leading-relaxed text-muted-foreground">{texto}</p>
            </li>
          ))}

          {/* Las condiciones de un vistazo */}
          <li className="flex flex-col gap-4 rounded-2xl bg-foreground p-6 text-background">
            <h3 className="text-lg leading-snug font-semibold">
              Las condiciones de un vistazo
            </h3>
            <ul className="flex flex-col gap-3">
              {estados.map(({ slug, label, Icon, dot }) => (
                <li key={slug} className="flex items-start gap-2.5 text-sm leading-snug">
                  <span className="mt-0.5 inline-flex shrink-0 items-center gap-1.5">
                    <span aria-hidden className={cn("size-2.5 rounded-full ring-1 ring-background/60", dot)} />
                    <Icon aria-hidden className="size-4" />
                  </span>
                  <span>
                    <strong className="font-semibold">{label}.</strong>{" "}
                    <span className="opacity-80">{significadoEstados[slug]}</span>
                  </span>
                </li>
              ))}
            </ul>
          </li>
        </ul>
      </Container>
    </section>
  )
}
