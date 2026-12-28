import { getImageProps, type StaticImageData } from "next/image"

import type { Dictionary } from "@/lib/dictionaries"
import { localePath, type Locale } from "@/lib/i18n"
import nocheCresta from "@/public/images/hero/hero-noche-cresta.png"
import noche from "@/public/images/hero/hero-noche.jpg"
import tardeCresta from "@/public/images/hero/hero-tarde-cresta.png"
import tarde from "@/public/images/hero/hero-tarde.jpg"

import { heroScene, type HeroPin } from "./hero-spot"
import { HeroClock } from "./HeroClock"
import { HeroMedia, type HeroLayer } from "./HeroMedia"
import { HeroPins, type PinView } from "./HeroPins"

/**
 * Ancho del escenario respecto a la ventana (ver --stage-w en globals.css):
 * móvil hasta 215 %, tablet hasta 150 %, escritorio ~108–125 %.
 */
const sizes = "(max-width: 639px) 215vw, (max-width: 1023px) 150vw, 125vw"

function layer(photo: StaticImageData, crest: StaticImageData): HeroLayer {
  const common = { alt: "", sizes, quality: 80, fetchPriority: "high" } as const
  return {
    photo: getImageProps({ ...common, src: photo }).props,
    crest: getImageProps({ ...common, src: crest }).props,
  }
}

/**
 * Escena del hero: lo que ve alguien de vivac mirando al este al atardecer.
 * Tarde (modo claro, 20:12) y noche (modo oscuro, 20:47): la misma vista unos
 * minutos después. De atrás hacia delante:
 *
 *   foto completa (cielo) → SERENA → cresta recortada → bruma → hora y chinchetas
 *
 * Las cuatro imágenes se colocan igual dentro de .hero-stage (mismo ancho,
 * ancladas arriba, sin deformar), así la cresta cae justo encima de su foto.
 * El collado va siempre en el centro de la ventana.
 */
export function HeroScene({ lang, t }: { lang: Locale; t: Dictionary }) {
  const scene = heroScene
  return (
    <HeroMedia
      className="relative isolate h-[clamp(300px,50svh,470px)] sm:h-auto sm:min-h-[50svh] sm:flex-1 lg:absolute lg:inset-0 lg:min-h-0"
      day={layer(tarde, tardeCresta)}
      night={layer(noche, nocheCresta)}
      word={
        <a
          href={localePath(lang)}
          aria-label={t.hero.home}
          translate="no"
          className="hero-word z-1 font-sans"
        >
          SERENA
        </a>
      }
      overlay={
        <div className="hero-stage pointer-events-none z-4">
          <HeroClock label={t.hero.sunset} clock={scene.clock} />
          <HeroPins pins={scene.pins.map((pin) => pinView(pin, lang, t))} />
        </div>
      }
    />
  )
}

/** Mini ficha de una chincheta, con el idioma, las fechas y los números ya formateados. */
function pinView({ spot, x, y, align }: HeroPin, lang: Locale, t: Dictionary): PinView {
  const fecha = new Intl.DateTimeFormat(lang, {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(spot.verifiedAt))

  const rows: PinView["rows"] = []
  if (spot.minAltitude !== undefined)
    rows.push({
      label: t.pin.altitude,
      value: `${new Intl.NumberFormat(lang).format(spot.minAltitude)} m`,
    })
  if (spot.hours) rows.push({ label: t.pin.hours, value: spot.hours })
  if (spot.nights !== undefined) rows.push({ label: t.pin.nights, value: String(spot.nights) })
  rows.push({ label: t.pin.verified, value: fecha, dateTime: spot.verifiedAt })

  const mapa = localePath(lang, "/mapa")
  return {
    x,
    y,
    align,
    state: spot.state,
    stateLabel: t.states[spot.state].label,
    name: spot.name ?? t.pin.sample,
    area: spot.area,
    rows,
    href: spot.slug ? `${mapa}?spot=${spot.slug}` : mapa,
    more: t.pin.more,
  }
}
