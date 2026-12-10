import { SearchBar } from "./search-bar"

/**
 * Llamada a la acción final: el buscador, que es la acción principal de
 * Serena, sobre una tarjeta oscura (hora azul).
 */
export function CtaFinal() {
  return (
    <section
      id="explorar"
      aria-labelledby="explorar-titulo"
      className="scroll-mt-4 px-3 pb-3 md:px-4 md:pb-4"
    >
      <div className="rounded-2xl bg-nit px-5 py-16 text-boira md:rounded-3xl md:px-12 md:py-20 dark:bg-hora-blava">
        <div className="mx-auto max-w-3xl text-center">
          <h2
            id="explorar-titulo"
            className="font-serif text-[clamp(2.25rem,5vw,3.75rem)] leading-[1.05] tracking-[-0.01em] text-balance"
          >
            Encuentra dónde dormir <em className="text-alpenglow">esta noche</em>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-boira/80 md:text-lg">
            Escribe un pueblo, un refugio o una zona y mira su estado legal
            antes de cargar la mochila.
          </p>
        </div>

        <div className="mx-auto mt-10 max-w-5xl rounded-2xl bg-card p-4 text-card-foreground md:p-6">
          <SearchBar className="lg:border-b-0 lg:px-4" />
        </div>
      </div>
    </section>
  )
}
