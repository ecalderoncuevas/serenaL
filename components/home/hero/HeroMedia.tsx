"use client"

import { useCallback, useEffect, useRef, useState, type ComponentProps, type ReactNode } from "react"

import { cn } from "@/lib/utils"

type ImgProps = ComponentProps<"img">

/** Un modo de la escena: la foto completa (cielo) y su cresta recortada. */
export type HeroLayer = { photo: ImgProps; crest: ImgProps }

type Key = "day-photo" | "day-crest" | "night-photo" | "night-crest"

/**
 * Caja de la escena del hero. Pinta las dos fotos (tarde y noche) en capas:
 *
 *   foto (cielo) → SERENA (`word`) → cresta → bruma → hora y chinchetas (`overlay`)
 *
 * - Solo se descarga el modo activo: el otro está en display: none y con
 *   loading="lazy" (patrón «Theme detection» de next/image). Cuando el activo
 *   ya se ve, el otro se descarga en segundo plano para que el cambio de modo
 *   sea un fundido y no un hueco.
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
  const root = useRef<HTMLDivElement>(null)
  const [loaded, setLoaded] = useState<Partial<Record<Key, true>>>({})

  const mark = useCallback((key: Key) => {
    setLoaded((prev) => (prev[key] ? prev : { ...prev, [key]: true }))
  }, [])

  const dayReady = Boolean(loaded["day-photo"] && loaded["day-crest"])
  const nightReady = Boolean(loaded["night-photo"] && loaded["night-crest"])

  useEffect(() => {
    if (!dayReady && !nightReady) return
    const id = window.setTimeout(() => {
      root.current?.querySelectorAll<HTMLImageElement>("img[loading='lazy']").forEach((img) => {
        img.fetchPriority = "low"
        img.loading = "eager"
      })
    }, 1500)
    return () => window.clearTimeout(id)
  }, [dayReady, nightReady])

  return (
    <div
      ref={root}
      className={cn("hero-media", className)}
      data-day-ready={dayReady ? "" : undefined}
      data-night-ready={nightReady ? "" : undefined}
    >
      <div aria-hidden className="hero-stage hero-day">
        <LayerImg props={day.photo} id="day-photo" onReady={mark} />
      </div>
      <div aria-hidden className="hero-stage hero-night">
        <LayerImg props={night.photo} id="night-photo" onReady={mark} />
      </div>

      {word}

      <div aria-hidden className="hero-stage hero-day pointer-events-none z-2">
        <LayerImg props={day.crest} id="day-crest" onReady={mark} />
      </div>
      <div aria-hidden className="hero-stage hero-night pointer-events-none z-2">
        <LayerImg props={night.crest} id="night-crest" onReady={mark} />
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
  props,
  id,
  onReady,
}: {
  props: ImgProps
  id: Key
  onReady: (key: Key) => void
}) {
  return (
    // eslint-disable-next-line @next/next/no-img-element -- props de getImageProps (next/image)
    <img
      {...props}
      alt=""
      className="hero-img"
      // Si la imagen ya estaba en caché, el load pudo dispararse antes de hidratar
      ref={(img) => {
        if (img?.complete && img.naturalWidth > 0) onReady(id)
      }}
      onLoad={() => onReady(id)}
    />
  )
}
