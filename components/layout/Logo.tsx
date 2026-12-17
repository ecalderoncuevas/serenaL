"use client"

import { useEffect, useState } from "react"

import { cn } from "@/lib/utils"

/**
 * Estrellas del logo (paso 3, EN PRUEBA). Si al revisarlas se cumple alguno
 * de los criterios de la propuesta, pon `false` y desaparecen.
 */
const ESTRELLAS = true

const LETRAS = "SERENA".split("")

/** Entrada: 0–700 ms desenfoque · 700–1.500 brillo · 1.100–2.300 estrellas. */
const INTRO = {
  letra: 60, // separación entre letras (cada una dura 400 ms)
  brillo: 700,
  estrellas: [1100, 1280, 1460, 1640],
}

/** Al pasar el ratón: solo brillo y 2 estrellas, desde la mitad del brillo. */
const HOVER = { brillo: 0, estrellas: [400, 580] }

/**
 * Estrellas alrededor de la palabra, nunca encima de las letras.
 * Posiciones respecto a la caja del texto (interlineado 1).
 */
const POSICIONES: { size: number; style: React.CSSProperties }[] = [
  { size: 8, style: { top: -10, left: "14%" } }, // encima de la primera E
  { size: 6, style: { bottom: -9, left: "46%" } }, // debajo, entre R y E
  { size: 10, style: { top: -12, left: "76%" } }, // encima de la N
  { size: 7, style: { top: "calc(50% - 3.5px)", right: -14 } }, // a la derecha
]
/** Las dos que vuelven con el hover. */
const POSICIONES_HOVER = [POSICIONES[2], POSICIONES[0]]

/** La entrada solo se hace la primera vez que se carga la web, no al navegar. */
let entradaHecha = false

/** Logo pequeño: en las demás páginas y en el navbar fijo (nunca en el hero). */
export function Logo({ href }: { href: string }) {
  // id cambia en cada hover para reiniciar las animaciones (remontando con key)
  const [pase, setPase] = useState(() => ({ id: 0, entrada: !entradaHecha }))

  useEffect(() => {
    entradaHecha = true
  }, [])

  const repetir = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return // en móvil, tocar solo lleva al inicio
    setPase((p) => ({ id: p.id + 1, entrada: false }))
  }

  const animando = pase.entrada || pase.id > 0
  const tiempos = pase.entrada ? INTRO : HOVER
  const estrellas = pase.entrada ? POSICIONES : POSICIONES_HOVER

  return (
    <a
      href={href}
      onPointerEnter={repetir}
      className="relative inline-flex items-center text-lg leading-none font-semibold tracking-[0.16em] lg:text-[22px]"
    >
      <span className="sr-only">Serena</span>

      {/* -mr compensa el interletrado que queda detrás de la última A */}
      <span aria-hidden className="relative -mr-[0.16em] block">
        {/* Paso 1 · aparecen desenfocadas, de la S a la A */}
        {LETRAS.map((letra, i) => (
          <span
            key={i}
            className={cn(
              "inline-block",
              pase.entrada && "animate-logo-blur motion-reduce:animate-none"
            )}
            style={
              pase.entrada
                ? { animationDelay: `${i * INTRO.letra}ms` }
                : undefined
            }
          >
            {letra}
          </span>
        ))}

        {animando && (
          <>
            {/* Paso 2 · franja alpenglow, una sola pasada. En claro es solo un reflejo. */}
            <span
              key={`brillo-${pase.id}`}
              className="pointer-events-none absolute inset-0 animate-logo-shine bg-[linear-gradient(110deg,transparent_40%,var(--color-accent)_50%,transparent_60%)] bg-[length:300%_100%] bg-clip-text text-transparent opacity-75 motion-reduce:hidden dark:opacity-100"
              style={{ animationDelay: `${tiempos.brillo}ms` }}
            >
              {LETRAS.map((letra, i) => (
                <span key={i} className="inline-block">
                  {letra}
                </span>
              ))}
            </span>

            {/* Paso 3 · estrellas de cuatro puntas que titilan y se van */}
            {ESTRELLAS &&
              estrellas.map(({ size, style }, i) => (
                <svg
                  key={`estrella-${pase.id}-${i}`}
                  viewBox="0 0 24 24"
                  width={size}
                  height={size}
                  className="pointer-events-none absolute animate-logo-star text-time motion-reduce:hidden"
                  style={{
                    ...style,
                    animationDelay: `${tiempos.estrellas[i]}ms`,
                  }}
                >
                  <path
                    fill="currentColor"
                    d="M12 0C12 6.6 17.4 12 24 12C17.4 12 12 17.4 12 24C12 17.4 6.6 12 0 12C6.6 12 12 6.6 12 0Z"
                  />
                </svg>
              ))}
          </>
        )}
      </span>
    </a>
  )
}
