import { cn } from "@/lib/utils"

import { aviso, paraQuien, queEs } from "./contenido"
import { estados } from "./estados"

/**
 * Qué es Serena y qué significa cada estado legal. Es el contenido de la
 * home en texto (HTML del servidor, sin depender de JavaScript) y el destino
 * de los enlaces del menú y de «Explorar el mapa».
 */
export function QueEs() {
  return (
    <section
      id="que-es"
      aria-labelledby="que-es-titulo"
      className="mx-auto grid w-full max-w-[1248px] scroll-mt-4 gap-10 px-4 py-16 md:px-8 md:py-24 lg:grid-cols-2 lg:gap-16 lg:px-6"
    >
      <div>
        <h2
          id="que-es-titulo"
          className="font-serif text-[clamp(2rem,4vw,3rem)] leading-[1.1] tracking-[-0.01em] text-balance"
        >
          Qué es <em>Serena</em>
        </h2>
        <p className="mt-5 text-base leading-relaxed text-muted-foreground md:text-lg">{queEs}</p>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground md:text-lg">
          {paraQuien}
        </p>
        <p className="mt-6 text-sm text-muted-foreground">{aviso}</p>
      </div>

      <div id="estados" className="scroll-mt-4">
        <h3 className="text-sm font-semibold tracking-[0.08em] uppercase">
          Los cinco estados legales
        </h3>
        <ul className="mt-5 divide-y divide-border border-y border-border">
          {estados.map(({ slug, label, significado, Icon, dot }) => (
            <li key={slug} className="flex items-start gap-3 py-4">
              <span className="mt-0.5 inline-flex shrink-0 items-center gap-1.5">
                <span aria-hidden className={cn("size-2.5 rounded-full", dot)} />
                <Icon aria-hidden className="size-4" />
              </span>
              <p className="text-[15px] leading-snug">
                <strong className="font-semibold">{label}.</strong>{" "}
                <span className="text-muted-foreground">{significado}</span>
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
