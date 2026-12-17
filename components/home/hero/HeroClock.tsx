import type { HeroSpot } from "./hero-spot"

/**
 * Hora en una píldora, en el collado entre los dos picos. Cambia con el modo:
 * 20:12 (tarde, claro) / 20:47 (noche, oscuro). Se pintan las dos y el CSS
 * oculta una (display: none también la quita del lector de pantalla).
 */
export function HeroClock({ label, clock }: { label: string; clock: HeroSpot["clock"] }) {
  return (
    <p className="absolute top-[43.2%] left-1/2 inline-flex h-7 w-[76px] -translate-1/2 items-center justify-center rounded-full bg-surface/90 text-sm font-semibold text-time tabular-nums">
      <span className="sr-only">{label}: </span>
      <time dateTime={clock.day} className="dark:hidden">
        {clock.day}
      </time>
      <time dateTime={clock.night} className="hidden dark:inline">
        {clock.night}
      </time>
    </p>
  )
}
