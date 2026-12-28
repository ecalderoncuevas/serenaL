"use client"

import { useTheme } from "next-themes"
import { useCallback, useEffect, useState, type ReactNode } from "react"

import { cn } from "@/lib/utils"

import { HERO_DESKTOP, type HeroArt, type HeroLayer } from "./hero-art"

type Mode = "day" | "night"
type Key = `${Mode}-${"photo" | "crest"}`

/** GIF transparente de 1 px: lo que muestra el modo que no toca (no hace petición). */
const BLANK = "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7"

/** Esquema del sistema en el que cada modo NO se descarga al cargar la página. */
const OTHER_SCHEME: Record<Mode, string> = {
  day: "(prefers-color-scheme: dark)",
  night: "(prefers-color-scheme: light)",
}

/**
 * Caja de la escena del hero. Pinta las dos fotos (tarde y noche) en capas:
 *
 *   foto (cielo) → SERENA (`word`) → cresta → bruma → hora y chinchetas (`overlay`)
 *
 * Carga (las imágenes son el LCP):
 * - Todas van con loading="eager" y fetchPriority="high", en un <picture> con
 *   el recorte de escritorio y el de móvil.
 * - Para que solo se descargue el modo del sistema, cada <picture> empieza con
 *   un <source> que, en el otro esquema, apunta a un GIF vacío. Cuando el modo
 *   activo ya se ve (o si el usuario cambia de modo con la tecla «d»), esos
 *   <source> se quitan y el otro modo se descarga en segundo plano, con
 *   prioridad baja: así el cambio de modo es un fundido y no un hueco.
 * - Cada modo aparece solo cuando han cargado su foto **y** su cresta
 *   (data-day-ready / data-night-ready): así SERENA nunca asoma delante de las
 *   montañas. Mientras tanto se ve el color de fondo del modo.
 * - El fundido entre modos está en globals.css (.hero-day / .hero-night).
 */
export function HeroMedia({
  day,
  night,
  word,
  overlay,
  className,
}: {
  day: HeroLayer
  night: HeroLayer
  word: ReactNode
  overlay: ReactNode
  className?: string
}) {
  const [loaded, setLoaded] = useState<Partial<Record<Key, true>>>({})
  /** El otro modo ya puede descargarse */
  const [warm, setWarm] = useState(false)
  const { resolvedTheme } = useTheme()

  const mark = useCallback((key: Key) => {
    setLoaded((prev) => (prev[key] ? prev : { ...prev, [key]: true }))
  }, [])

  const dayReady = Boolean(loaded["day-photo"] && loaded["day-crest"])
  const nightReady = Boolean(loaded["night-photo"] && loaded["night-crest"])

  // Precarga el otro modo cuando el activo ya se ve. Si el modo de la página
  // no es el del sistema (tecla «d»), su imagen está «tapada»: hace falta ya.
  useEffect(() => {
    if (warm || !resolvedTheme) return
    const system = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"
    const mismatch = resolvedTheme !== system
    if (!mismatch && !dayReady && !nightReady) return
    const id = window.setTimeout(() => setWarm(true), mismatch ? 0 : 1500)
    return () => window.clearTimeout(id)
  }, [warm, resolvedTheme, dayReady, nightReady])

  /** El modo que no se ve se descarga después y sin prisa */
  const idle: Mode | null = warm ? (resolvedTheme === "dark" ? "day" : "night") : null
  const layerProps = (mode: Mode, part: "photo" | "crest") => ({
    art: (mode === "day" ? day : night)[part],
    id: `${mode}-${part}` as const,
    gate: warm ? undefined : OTHER_SCHEME[mode],
    low: idle === mode,
    onReady: mark,
  })

  return (
    <div
      className={cn("hero-media", className)}
      data-day-ready={dayReady ? "" : undefined}
      data-night-ready={nightReady ? "" : undefined}
    >
      <div aria-hidden className="hero-stage hero-day">
        <LayerImg {...layerProps("day", "photo")} />
      </div>
      <div aria-hidden className="hero-stage hero-night">
        <LayerImg {...layerProps("night", "photo")} />
      </div>

      {word}

      <div aria-hidden className="hero-stage hero-day pointer-events-none z-2">
        <LayerImg {...layerProps("day", "crest")} />
      </div>
      <div aria-hidden className="hero-stage hero-night pointer-events-none z-2">
        <LayerImg {...layerProps("night", "crest")} />
      </div>

      <div aria-hidden className="hero-scrim pointer-events-none absolute inset-0 z-3" />

      {overlay}

      {/* Sin JavaScript no hay aviso de carga: las fotos se muestran tal cual */}
      <noscript>
        <style>{".hero-img{opacity:1}"}</style>
      </noscript>
    </div>
  )
}

function LayerImg({
  art,
  id,
  gate,
  low,
  onReady,
}: {
  art: HeroArt
  id: Key
  /** Media query en la que esta imagen no se descarga (muestra BLANK) */
  gate?: string
  low: boolean
  onReady: (key: Key) => void
}) {
  const { desktop, mobile } = art
  // El GIF vacío también dispara load: solo cuenta la imagen de verdad
  const ready = (img: HTMLImageElement | null) => {
    if (img?.complete && img.naturalWidth > 0 && !img.currentSrc.startsWith("data:")) onReady(id)
  }
  return (
    <picture>
      {gate && <source media={gate} srcSet={BLANK} />}
      <source
        media={HERO_DESKTOP}
        srcSet={desktop.srcSet}
        sizes={desktop.sizes}
        width={desktop.width}
        height={desktop.height}
      />
      <img
        {...mobile}
        alt=""
        fetchPriority={low ? "low" : "high"}
        className="hero-img"
        // Si la imagen ya estaba en caché, el load pudo dispararse antes de hidratar
        ref={ready}
        onLoad={(e) => ready(e.currentTarget)}
      />
    </picture>
  )
}
