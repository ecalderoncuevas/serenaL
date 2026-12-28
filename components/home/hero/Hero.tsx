import { ArrowRightIcon } from "lucide-react"

import type { Dictionary } from "@/lib/dictionaries"
import { localePath, type Locale } from "@/lib/i18n"

import { heroSpot } from "./hero-spot"
import { HeroScene } from "./HeroScene"
import { HeroSearch } from "./HeroSearch"
import { LegalChip } from "./LegalChip"
import { SpotButton, SpotDialog, SpotPanelProvider, SpotTab } from "./SpotPanel"
import { TrustBadge } from "./TrustBadge"

/**
 * Hero de la Home (Server Component). Solo son cliente la ficha del spot, el
 * menú móvil y el tema.
 *
 * Escritorio (≥1024): escena a sangre; H1 abajo a la izquierda; subtítulo y
 * buscador abajo a la derecha; franja inferior con sello · botón del spot.
 * Tablet (640–1023): escena arriba (62 %) y el contenido debajo, a todo el ancho.
 * Móvil (<640): escena (~470) y contenido apilado; H1, buscador y CTA por
 * encima del pliegue.
 *
 * El H1 no se anima desde opacity: 0: puede ser el LCP (la foto entra con
 * un fundido cuando ha cargado).
 */
export function Hero({ lang, t }: { lang: Locale; t: Dictionary }) {
  const spot = heroSpot
  const estado = t.states[spot.state]

  return (
    <SpotPanelProvider>
      <section
        id="inicio"
        aria-labelledby="hero-title"
        className="relative isolate flex flex-col overflow-clip sm:min-h-svh lg:block lg:h-[max(720px,100svh)] lg:min-h-0"
      >
        <HeroScene lang={lang} t={t} spot={spot} />

        <div className="relative z-10 -mt-16 px-4 pb-8 sm:-mt-28 sm:px-8 lg:absolute lg:inset-x-0 lg:bottom-0 lg:mt-0 lg:px-12 lg:pb-7">
          <div className="lg:grid lg:grid-cols-[minmax(0,1fr)_min(552px,44vw)] lg:items-end lg:gap-x-8">
            <h1 id="hero-title">
              <span className="block text-[11px] leading-snug font-semibold tracking-[0.18em] uppercase sm:text-xs lg:text-[13px]">
                {t.hero.eyebrow}
              </span>
              <span className="mt-2 block font-serif text-[clamp(2.875rem,1.6rem+5vw,5.5rem)] leading-[0.98] font-normal tracking-[-0.01em] text-balance sm:mt-3 lg:text-[min(5.5rem,6.4vw)]">
                {t.hero.sloganStart} <em className="text-accent-text italic">{t.hero.sloganEm}</em>
              </span>
            </h1>

            <div className="mt-4 sm:mt-5 lg:mt-0 lg:pb-1">
              <p className="max-w-[552px] text-[15px] leading-normal text-text-2 sm:text-[17px]">
                {t.hero.subtitle}
              </p>
              <HeroSearch lang={lang} t={t} className="mt-5" />
            </div>
          </div>

          {/* Sello · botón del spot */}
          <div className="mt-6 flex flex-col items-start gap-3 sm:mt-5 lg:mt-6 lg:flex-row lg:items-center lg:justify-between">
            <TrustBadge t={t} />
            <SpotButton className="group inline-flex h-11 max-w-full items-center gap-3 self-stretch rounded-full border border-border bg-surface py-1 pr-1 pl-4 text-left text-sm sm:self-end lg:self-auto">
              <span className="min-w-0 flex-1 truncate">
                {spot.name}
                <span className="hidden sm:inline">
                  <span aria-hidden> · </span>
                  <span className="sr-only">, </span>
                  {spot.shortArea}
                </span>
              </span>
              <LegalChip state={spot.state} label={estado.label} size="sm" />
              <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-full bg-text text-bg">
                <ArrowRightIcon
                  aria-hidden
                  className="size-4 transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none"
                />
              </span>
            </SpotButton>
          </div>
        </div>

        <SpotTab label={t.spot.tab} />

        <SpotDialog title={spot.name} closeLabel={t.spot.close}>
          <SpotDetails lang={lang} t={t} />
        </SpotDialog>
      </section>
    </SpotPanelProvider>
  )
}

/** Contenido de la ficha (se pinta en el servidor y viaja dentro del dialog). */
function SpotDetails({ lang, t }: { lang: Locale; t: Dictionary }) {
  const spot = heroSpot
  const fecha = new Intl.DateTimeFormat(lang, {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(spot.verifiedAt))
  const altitud = `${new Intl.NumberFormat(lang).format(spot.minAltitude)} m`

  const datos = [
    { label: t.spot.altitude, value: altitud },
    { label: t.spot.hours, value: spot.hours },
    { label: t.spot.nights, value: String(spot.nights) },
    {
      label: t.spot.verified,
      value: <time dateTime={spot.verifiedAt}>{fecha}</time>,
    },
  ]

  return (
    <>
      <p className="mt-0.5 text-sm text-text-2">{spot.area}</p>
      <LegalChip state={spot.state} label={t.states[spot.state].label} className="mt-3" />

      <dl className="mt-4 grid grid-cols-2 gap-x-4 gap-y-3 border-t border-border pt-4 text-sm">
        {datos.map(({ label, value }) => (
          <div key={label}>
            <dt className="text-text-2">{label}</dt>
            <dd className="font-semibold tabular-nums">{value}</dd>
          </div>
        ))}
      </dl>

      <a
        href={`${localePath(lang, "/mapa")}?spot=${spot.slug}`}
        className="mt-4 inline-flex min-h-11 items-center gap-1 text-sm font-semibold underline decoration-1 underline-offset-4 hover:decoration-2 max-sm:w-full max-sm:justify-center max-sm:rounded-full max-sm:bg-accent max-sm:text-base max-sm:text-on-accent max-sm:no-underline"
      >
        {t.spot.more} <span aria-hidden>→</span>
      </a>
    </>
  )
}
