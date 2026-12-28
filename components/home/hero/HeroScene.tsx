import { getImageProps, type StaticImageData } from "next/image"
import { preload } from "react-dom"

import type { Dictionary } from "@/lib/dictionaries"
import { localePath, type Locale } from "@/lib/i18n"
import nocheCrestaMovil from "@/public/images/hero/hero-noche-cresta-movil.png"
import nocheCresta from "@/public/images/hero/hero-noche-cresta.png"
import nocheMovil from "@/public/images/hero/hero-noche-movil.jpg"
import noche from "@/public/images/hero/hero-noche.jpg"
import tardeCrestaMovil from "@/public/images/hero/hero-tarde-cresta-movil.png"
import tardeCresta from "@/public/images/hero/hero-tarde-cresta.png"
import tardeMovil from "@/public/images/hero/hero-tarde-movil.jpg"
import tarde from "@/public/images/hero/hero-tarde.jpg"

import { heroScene, type HeroPin } from "./hero-spot"
import { HeroClock } from "./HeroClock"
import { HERO_DESKTOP, HERO_MOBILE, type HeroArt, type HeroLayer } from "./hero-art"
import { HeroMedia } from "./HeroMedia"
import { HeroPins, type PinView } from "./HeroPins"

/**
 * Imágenes del hero: son el LCP de la página, así que van con prioridad alta y
 * sin lazy. Cada una tiene dos recortes (art direction con <picture>):
 *   - escritorio y tablet (≥ 640 px): la foto completa, 2560 × 1607;
 *   - móvil: el recorte vertical centrado en el collado, 1334 × 1607
 *     (empieza en el píxel 709 de la foto completa; ver .hero-img en globals.css).
 * `sizes="100vw"` y calidad 70; next.config sirve AVIF o WebP.
 */
const common = {
  alt: "",
  sizes: "100vw",
  quality: 70,
  loading: "eager",
  fetchPriority: "high",
} as const

function art(desktop: StaticImageData, mobile: StaticImageData): HeroArt {
  return {
    desktop: getImageProps({ ...common, src: desktop }).props,
    mobile: getImageProps({ ...common, src: mobile }).props,
  }
}

const day: HeroLayer = {
  photo: art(tarde, tardeMovil),
  crest: art(tardeCresta, tardeCrestaMovil),
}
const night: HeroLayer = {
  photo: art(noche, nocheMovil),
  crest: art(nocheCresta, nocheCrestaMovil),
}

/**
 * Precarga en el <head>: una por modo y tamaño, cada una con su media query,
 * así el navegador solo pide la foto y la cresta que va a pintar.
 */
function preloadHero() {
  const scheme = { day: "(prefers-color-scheme: light)", night: "(prefers-color-scheme: dark)" }
  for (const [mode, layer] of [
    ["day", day],
    ["night", night],
  ] as const) {
    for (const img of [layer.photo, layer.crest]) {
      for (const [size, media] of [
        ["desktop", HERO_DESKTOP],
        ["mobile", HERO_MOBILE],
      ] as const) {
        const { src, srcSet, sizes } = img[size]
        if (typeof src !== "string") continue
        preload(src, {
          as: "image",
          imageSrcSet: srcSet,
          imageSizes: sizes,
          fetchPriority: "high",
          media: `${scheme[mode]} and ${media}`,
        })
      }
    }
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
  preloadHero()
  return (
    <HeroMedia
      className="relative isolate h-[clamp(300px,50svh,470px)] sm:h-auto sm:min-h-[50svh] sm:flex-1 lg:absolute lg:inset-0 lg:min-h-0"
      day={day}
      night={night}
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
