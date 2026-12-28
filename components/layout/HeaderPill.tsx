"use client"

import { useEffect, useRef, useState } from "react"

import { cn } from "@/lib/utils"

const toggler =
  "inline-flex h-11 shrink-0 items-center gap-2 px-4 text-sm font-semibold whitespace-nowrap text-text"

/**
 * Píldora de la cabecera que se despliega en el mismo bloque: al pulsarla, el
 * fondo crece desde la píldora hasta envolver su contenido (animación en
 * globals.css, .hpill-*). La usan el menú y el idioma.
 *
 * - Se abre al pulsar (ratón, dedo o teclado) y se cierra al pulsar fuera, con
 *   Escape (el foco vuelve a la píldora) o al elegir un enlace.
 * - Cerrada, el contenido es `inert`: ni se enfoca ni lo lee el lector.
 * - El bloque flota sobre la página: una copia invisible de la píldora guarda
 *   su sitio en la cabecera, así al crecer no empuja nada.
 *
 * `--hp-w` (en `className`) es el ancho del bloque abierto.
 */
export function HeaderPill({
  id,
  side,
  label,
  toggleLabel,
  className,
  children,
}: {
  id: string
  side: "left" | "right"
  /** Contenido de la píldora (texto e icono .hpill-icon) */
  label: React.ReactNode
  /** Nombre accesible, si el texto visible no basta («Idioma: Español») */
  toggleLabel?: string
  className?: string
  children: React.ReactNode
}) {
  const [open, setOpen] = useState(false)
  const root = useRef<HTMLDivElement>(null)
  const button = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!open) return
    const onPointer = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false)
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape" || e.defaultPrevented) return
      setOpen(false)
      button.current?.focus()
    }
    document.addEventListener("pointerdown", onPointer)
    document.addEventListener("keydown", onKey)
    return () => {
      document.removeEventListener("pointerdown", onPointer)
      document.removeEventListener("keydown", onKey)
    }
  }, [open])

  return (
    <div className={cn("relative h-11", className)}>
      {/* Guarda el sitio de la píldora en la cabecera */}
      <span aria-hidden className={cn(toggler, "invisible")}>
        {label}
      </span>

      <div
        ref={root}
        data-open={open ? "" : undefined}
        className={cn(
          "hpill absolute top-0 z-40 flex flex-col",
          side === "left" ? "left-0 items-start" : "right-0 items-end"
        )}
      >
        <span aria-hidden className="hpill-bg absolute inset-0" />

        <button
          ref={button}
          type="button"
          aria-expanded={open}
          aria-controls={id}
          aria-label={toggleLabel}
          onClick={() => setOpen((v) => !v)}
          className={cn(
            toggler,
            "relative rounded-full",
            // Idioma: al abrirse, el código se va a la izquierda y la flecha a la derecha
            side === "right" && "self-stretch justify-between"
          )}
        >
          {label}
        </button>

        <div
          id={id}
          inert={!open}
          onClick={(e) => {
            if ((e.target as HTMLElement).closest("a")) setOpen(false)
          }}
          className="hpill-wrap relative"
        >
          <div>{children}</div>
        </div>
      </div>
    </div>
  )
}
