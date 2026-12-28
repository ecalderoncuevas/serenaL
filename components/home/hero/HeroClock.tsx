import type { HeroScene } from "./hero-spot"

/**
 * Hora en una píldora, en el cielo del collado (53,7 % / 44,2 % de la foto):
 * la base de la píldora queda un poco por encima del punto más bajo. Cambia con el modo:
 * 20:12 (tarde, claro) / 20:47 (noche, oscuro). Se pintan las dos y el CSS
 * oculta una (display: none también la quita del lector de pantalla).
 */
export function HeroClock({ label, clock }: { label: string; clock: HeroScene["clock"] }) {
  return (
    <p className="absolute top-[calc(44.2%-2.25rem)] left-[53.7%] inline-flex h-7 w-[76px] -translate-1/2 items-center justify-center rounded-full bg-surface/90 text-sm font-semibold text-time tabular-nums">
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
