"use client"

import { useEffect, useId, useLayoutEffect, useRef, useState } from "react"
import { ArrowRightIcon } from "lucide-react"

import type { LegalState } from "@/lib/dictionaries"
import { cn } from "@/lib/utils"

import { LegalChip, legalStateStyles } from "./LegalChip"

/** Datos ya formateados en el servidor (idioma, fechas, números). */
export type PinView = {
  x: number
  y: number
  align: "start" | "end"
  state: LegalState
  stateLabel: string
  name: string
  area?: string
  rows: { label: string; value: string; dateTime?: string }[]
  href: string
  more: string
}

/**
 * Chinchetas de estado legal sobre la montaña. Cada una es un botón: al
 * pulsarla, la etiqueta se convierte en una mini ficha justo encima, pegada a
 * la ladera (puede tapar parte de SERENA: la ha pedido el usuario).
 *
 * - Solo una abierta a la vez. Se cierra al pulsar fuera, al pulsar otra
 *   chincheta o con Escape (el foco vuelve a la chincheta).
 * - Si arriba no cabe (tablet baja), la ficha se abre hacia abajo.
 * - Móvil: sin chinchetas. Tablet: las dos primeras. Escritorio ancho: todas.
 */
export function HeroPins({ pins }: { pins: PinView[] }) {
  const [open, setOpen] = useState<number | null>(null)
  const listRef = useRef<HTMLUListElement>(null)
  const baseId = useId()

  useEffect(() => {
    if (open === null) return

    const onPointer = (e: PointerEvent) => {
      if (!(e.target as Element).closest("[data-pin]")) setOpen(null)
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape" || e.defaultPrevented) return
      listRef.current?.querySelector<HTMLButtonElement>(`[data-pin="${open}"] button`)?.focus()
      setOpen(null)
    }
    document.addEventListener("pointerdown", onPointer)
    document.addEventListener("keydown", onKey)
    return () => {
      document.removeEventListener("pointerdown", onPointer)
      document.removeEventListener("keydown", onKey)
    }
  }, [open])

  return (
    <ul ref={listRef} className="hidden sm:contents">
      {pins.map((pin, i) => {
        const id = `${baseId}-${i}`
        const abierta = open === i
        return (
          <li
            key={id}
            data-pin={i}
            // El punto cae justo en (x, y): la columna sube su alto menos medio punto
            className={cn(
              "absolute flex -translate-x-1/2 translate-y-[calc(-100%+5px)] flex-col items-center",
              abierta && "z-10",
              i >= 2 && "hidden xl:flex"
            )}
            style={{ left: `${pin.x}%`, top: `${pin.y}%` }}
          >
            <button
              type="button"
              aria-expanded={abierta}
              aria-controls={id}
              onClick={() => setOpen(abierta ? null : i)}
              className="pointer-events-auto flex flex-col items-center rounded-md"
            >
              <LegalChip
                state={pin.state}
                label={pin.stateLabel}
                className={cn("transition-opacity", abierta && "opacity-0")}
              />
              <span className="sr-only"> · {pin.name}</span>
              <span aria-hidden className="h-6 w-0.5 bg-text" />
              <span
                aria-hidden
                className={cn(
                  "size-2.5 rounded-full ring-2 ring-text",
                  legalStateStyles[pin.state].dot
                )}
              />
            </button>

            {abierta && <PinCard id={id} pin={pin} />}
          </li>
        )
      })}
    </ul>
  )
}

/** Alto del menú de arriba: la ficha no se mete debajo. */
const TOP_GAP = 88

function PinCard({ id, pin }: { id: string; pin: PinView }) {
  const ref = useRef<HTMLDivElement>(null)
  const [below, setBelow] = useState(false)

  // Antes de pintar: si hacia arriba no cabe, se abre hacia abajo
  useLayoutEffect(() => {
    const card = ref.current
    if (card && card.getBoundingClientRect().top < TOP_GAP) setBelow(true)
  }, [])

  return (
    <div
      ref={ref}
      id={id}
      role="group"
      aria-labelledby={`${id}-title`}
      className={cn(
        "pointer-events-auto absolute w-[272px] rounded-2xl border border-border bg-surface p-4 text-left text-text shadow-lg",
        // Arriba: ocupa el sitio de la etiqueta y crece hacia arriba. Abajo: bajo el punto.
        below ? "top-[calc(100%+8px)]" : "bottom-[34px]",
        // El borde de la ficha queda a 24 px de la chincheta
        pin.align === "start" ? "left-[calc(50%-24px)]" : "right-[calc(50%-24px)]"
      )}
    >
      <p id={`${id}-title`} className="leading-tight font-semibold">
        {pin.name}
      </p>
      {pin.area && <p className="mt-0.5 text-[13px] text-text-2">{pin.area}</p>}
      <LegalChip state={pin.state} label={pin.stateLabel} size="sm" className="mt-2.5" />

      {pin.rows.length > 0 && (
        <dl className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2.5 border-t border-border pt-3 text-[13px]">
          {pin.rows.map((row) => (
            <div key={row.label}>
              <dt className="text-text-2">{row.label}</dt>
              <dd className="font-semibold">
                {row.dateTime ? <time dateTime={row.dateTime}>{row.value}</time> : row.value}
              </dd>
            </div>
          ))}
        </dl>
      )}

      <a
        href={pin.href}
        className="group mt-2 -mb-2 inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold underline decoration-1 underline-offset-4 hover:decoration-2"
      >
        {pin.more}
        <ArrowRightIcon
          aria-hidden
          className="size-4 transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none"
        />
      </a>
    </div>
  )
}
