import type { Dictionary } from "@/lib/dictionaries"
import { type Locale } from "@/lib/i18n"

import { ExploreCard } from "./ExploreCard"
import { HeroScene } from "./HeroScene"
import { TrustBadge } from "./TrustBadge"

/**
 * Hero de la Home (Server Component). Cuenta tres cosas y ofrece una acción:
 * qué es Serena (eyebrow), por qué importa (eslogan), por qué fiarse (sello)
 * y una única puerta de entrada: la tarjeta «Explora el mapa».
 * El buscador, el subtítulo y la ficha viven en el mapa o en las chinchetas.
 *
 * Escritorio (≥1024): escena a sangre; titular y sello abajo a la izquierda,
 * tarjeta abajo a la derecha, con la misma base que el sello.
 * Tablet (640–1023): escena arriba y el bloque debajo.
 * Móvil (<640): escena y todo apilado, por encima del pliegue.
 *
 * El H1 (eyebrow + eslogan) no se anima desde opacity: 0: puede ser el LCP.
 */
export function Hero({ lang, t }: { lang: Locale; t: Dictionary }) {
  return (
    <section
      id="inicio"
      aria-labelledby="hero-title"
      className="relative isolate flex flex-col overflow-clip sm:min-h-svh lg:block lg:h-[max(720px,100svh)] lg:min-h-0"
    >
      <HeroScene lang={lang} t={t} />

      <div className="relative z-10 -mt-16 px-4 pb-6 sm:-mt-28 sm:px-8 sm:pb-8 lg:absolute lg:inset-x-0 lg:bottom-0 lg:mt-0 lg:px-12 lg:pb-10">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-10">
          <div className="min-w-0">
            <h1 id="hero-title">
              <span className="block text-[11px] leading-snug font-extrabold tracking-[0.14em] uppercase sm:text-xs sm:tracking-[0.18em] lg:text-[13px]">
                {t.hero.eyebrow}
              </span>
              <span className="mt-2 block text-[clamp(2.75rem,1.4rem+5.6vw,6rem)] leading-[0.95] font-extrabold tracking-[-0.025em] text-balance sm:mt-3 lg:text-[min(6rem,6.6vw)]">
                {t.hero.sloganStart}{" "}
                <em className="font-serif font-normal tracking-[-0.01em] text-accent-text italic">
                  {t.hero.sloganEm}
                </em>
              </span>
            </h1>

            <TrustBadge t={t} className="mt-4 sm:mt-5" />
          </div>

          <ExploreCard lang={lang} label={t.hero.card} className="sm:w-fit sm:max-w-full" />
        </div>
      </div>
    </section>
  )
}
