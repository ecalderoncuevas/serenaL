import type { Dictionary } from "@/lib/dictionaries"
import { cn } from "@/lib/utils"

import type { HeroSpot } from "./hero-spot"
import { LegalChip, legalStateStyles } from "./LegalChip"

/**
 * Chinchetas de estado legal sobre las cumbres. Decorativas (aria-hidden): la
 * información está en la ficha y en el botón del spot.
 * Móvil: ninguna. Tablet: las dos primeras. Escritorio ancho: todas (la
 * tercera cae en el borde y en pantallas estrechas se cortaría).
 */
export function HeroPins({
  pins,
  states,
}: {
  pins: HeroSpot["pins"]
  states: Dictionary["states"]
}) {
  return (
    <ul aria-hidden className="hidden sm:contents">
      {pins.map((pin, i) => (
        <li
          key={`${pin.state}-${i}`}
          // El punto cae justo en (x, y): la columna sube su alto menos medio punto
          className={cn(
            "absolute flex -translate-x-1/2 translate-y-[calc(-100%+5px)] flex-col items-center",
            i >= 2 && "hidden xl:flex"
          )}
          style={{ left: `${pin.x}%`, top: `${pin.y}%` }}
        >
          <LegalChip state={pin.state} label={states[pin.state].label} />
          <span className="h-6 w-0.5 bg-text" />
          <span
            className={cn("size-2.5 rounded-full ring-2 ring-text", legalStateStyles[pin.state].dot)}
          />
        </li>
      ))}
    </ul>
  )
}
