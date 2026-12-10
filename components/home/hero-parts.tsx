import { cn } from "@/lib/utils"

import { estados } from "./estados"
import { MapPreview } from "./map-preview"
import { MAPA_HREF } from "./nav-data"

/**
 * Tarjeta del mapa: la puerta al Mapa. Sobre la foto («foto»), marco de
 * cristal; sobre Boira («claro»), marco sólido.
 */
export function MapCard({
  variante,
  className,
}: {
  variante: "foto" | "claro"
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
      <div className="aspect-[288/164] overflow-hidden rounded-[14px]">
        <MapPreview />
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
