import {
  BanIcon,
  CheckIcon,
  CircleHelpIcon,
  FileTextIcon,
  SearchIcon,
  TriangleAlertIcon,
} from "lucide-react"

import { Container, ImagePlaceholder } from "./layout"

const estados = [
  { label: "Permitido", Icon: CheckIcon },
  { label: "Con condiciones", Icon: TriangleAlertIcon },
  { label: "Con autorización", Icon: FileTextIcon },
  { label: "Prohibido", Icon: BanIcon },
  { label: "Sin datos", Icon: CircleHelpIcon },
]

/**
 * Primer pantallazo: titular, buscador, «Abrir el mapa» y leyenda de estados.
 * Cabecera (80 px) + este bloque = 100dvh, así todo queda por encima del pliegue.
 */
export function Hero() {
  return (
    <section
      id="inicio"
      className="flex min-h-[calc(100dvh-4rem)] w-full lg:min-h-[calc(100dvh-5rem)] items-center py-6 lg:py-12"
    >
      <Container className="grid items-center gap-8 lg:grid-cols-12 lg:gap-6">
        {/* Texto: 5 columnas en escritorio */}
        <div className="flex flex-col lg:col-span-5">
          <h1 className="text-[28px] leading-[1.1] font-bold tracking-tight text-balance sm:text-4xl lg:text-5xl xl:text-[52px]">
            Dónde hacer vivac en el Pirineo, sin saltarte la ley
          </h1>

          <p className="mt-4 max-w-[480px] text-base leading-relaxed text-gray-mid lg:mt-5 lg:text-lg">
            Vivac, tienda y refugios del Pirineo catalán con su estado legal y
            la fuente oficial.
          </p>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row lg:mt-7">
            <form role="search" action="#" className="relative flex-1">
              <label htmlFor="buscar" className="sr-only">
                Busca una zona o un pueblo
              </label>
              <SearchIcon
                aria-hidden
                className="pointer-events-none absolute top-1/2 left-3.5 size-5 -translate-y-1/2 text-gray-mid"
              />
              <input
                id="buscar"
                type="search"
                placeholder="Busca una zona o un pueblo"
                className="h-12 w-full rounded-lg border border-gray-mid bg-white pr-3 pl-11 text-base placeholder:text-gray-mid focus-visible:ring-2 focus-visible:ring-gray-ink focus-visible:outline-none lg:h-14"
              />
            </form>

            <a
              href="#"
              className="inline-flex h-12 shrink-0 items-center justify-center rounded-lg bg-gray-ink px-8 text-base font-semibold text-white transition-opacity hover:opacity-90 lg:h-14 lg:px-10"
            >
              Abrir el mapa
            </a>
          </div>

          <ul
            aria-label="Leyenda de estados legales"
            className="mt-4 flex flex-wrap gap-2"
          >
            {estados.map(({ label, Icon }) => (
              <li
                key={label}
                className="inline-flex h-7 items-center gap-1.5 rounded-full border border-gray-mid px-3 text-[13px]"
              >
                <Icon aria-hidden className="size-3.5" />
                {label}
              </li>
            ))}
          </ul>
        </div>

        {/* Mapa: 7 columnas que se extienden hasta 16 px del borde derecho de la ventana */}
        <ImagePlaceholder
          label="Mapa del Pirineo con relieve"
          className="aspect-[4/5] w-full sm:aspect-[4/3] lg:col-span-7 lg:-mr-2 lg:w-auto min-[1248px]:mr-[calc((1200px_-_100vw)/2_+_1rem)] lg:aspect-auto lg:h-[calc(100dvh-11rem)] lg:min-h-[520px]"
        />
      </Container>
    </section>
  )
}
