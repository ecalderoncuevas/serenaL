"use client"

import { cn } from "@/lib/utils"

/**
 * «Desliza»: ratón de líneas finas con el punto subiendo y bajando. Al pulsar,
 * baja hasta la barra de búsqueda y pone el foco en el primer campo.
 */
export function ScrollHint({ destino, className }: { destino: string; className?: string }) {
  const bajar = () => {
    const form = document.getElementById(destino)
    if (!form) return
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    form.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "center" })
    form.querySelector<HTMLElement>("input, select")?.focus({ preventScroll: true })
  }

  return (
    <button
      type="button"
      onClick={bajar}
      className={cn("flex flex-col items-center gap-1.5 text-xs text-white", className)}
    >
      <svg aria-hidden viewBox="0 0 20 30" className="h-7 w-5" fill="none">
        <rect x="1" y="1" width="18" height="28" rx="9" stroke="currentColor" strokeWidth="1.25" />
        <circle
          cx="10"
          cy="9"
          r="2"
          fill="currentColor"
          className="animate-scroll-dot motion-reduce:animate-none"
        />
      </svg>
      Desliza
    </button>
  )
}
