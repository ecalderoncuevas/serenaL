import { cn } from "@/lib/utils"

import { estados } from "./estados"
import { MAPA_HREF } from "./nav-data"

/**
 * Piezas que van sobre la foto en escritorio («foto») y debajo de la barra de
 * búsqueda en móvil, sobre Boira («claro»).
 */
type Variante = "foto" | "claro"

export function HeroSubtitle({
  variante,
  className,
}: {
  variante: Variante
  className?: string
}) {
  return (
    <p
      className={cn(
        "max-w-[320px] text-[15px] leading-[1.45] tracking-[0.07em]",
        variante === "foto" ? "text-white" : "text-muted-foreground",
        className
      )}
    >
      Zonas de vivac, tienda y refugios del Pirineo catalán con su estado
      legal, sus condiciones y la fuente oficial.
    </p>
  )
}

/** Leyenda como etiquetas: punto de color + símbolo + texto. Clic = Mapa filtrado. */
export function EstadoPills({
  variante,
  className,
}: {
  variante: Variante
  className?: string
}) {
  return (
    <ul aria-label="Leyenda de estados legales" className={cn("flex flex-wrap gap-2", className)}>
      {estados.map(({ slug, label, Icon, dot, fill }) => (
        <li key={slug}>
          <a
            href={`${MAPA_HREF}?estado=${slug}`}
            className={cn(
              "inline-flex h-8 items-center gap-1.5 rounded-full border px-3 text-xs transition-colors duration-150 max-md:h-12 max-md:px-4 max-md:text-sm",
              variante === "foto"
                ? "border-white/60 text-white"
                : "border-field text-foreground",
              fill
            )}
          >
            <span aria-hidden className={cn("size-2 rounded-full ring-1 ring-white/70", dot)} />
            <Icon aria-hidden className="size-3.5" />
            {label}
          </a>
        </li>
      ))}
    </ul>
  )
}

/**
 * Tarjeta del mapa: la puerta al Mapa. Sobre la foto, marco de cristal; en
 * claro, marco sólido. El arco de la vista previa es un placeholder hasta
 * tener la captura del mapa.
 */
export function MapCard({
  variante,
  className,
}: {
  variante: Variante
  className?: string
}) {
  return (
    <a
      href={MAPA_HREF}
      className={cn(
        "group block rounded-[20px] border-2 border-transparent p-1.5 transition-[translate,border-color] duration-200 hover:-translate-y-1 hover:border-alpenglow motion-reduce:transition-none motion-reduce:hover:translate-y-0",
        variante === "foto"
          ? "bg-white/20 text-white backdrop-blur-md"
          : "border-border bg-card text-card-foreground",
        className
      )}
    >
      <div
        role="img"
        aria-label="Vista previa del mapa"
        className="flex aspect-[288/164] items-center justify-center rounded-[14px] bg-[#d9d9d9]"
      >
        <span className="rounded bg-white px-2 py-1 text-xs text-nit">
          [Vista previa del mapa]
        </span>
      </div>
      <div className="flex items-center justify-between gap-3 px-1.5 pt-2 pb-1">
        <span aria-hidden className="flex gap-1">
          {estados.map(({ slug, dot }) => (
            <span key={slug} className={cn("size-2 rounded-full", dot)} />
          ))}
        </span>
        <span className="text-[13px] font-medium">
          Explorar el mapa{" "}
          <span aria-hidden className="inline-block transition-transform group-hover:translate-x-0.5">
            →
          </span>
        </span>
      </div>
    </a>
  )
}
