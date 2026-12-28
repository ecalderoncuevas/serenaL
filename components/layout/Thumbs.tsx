import { cn } from "@/lib/utils"

/**
 * Miniaturas del menú y de la tarjeta «Explora el mapa». SVG con los colores
 * del modo (claro / oscuro), decorativas (aria-hidden).
 */

/**
 * Un trozo del mapa de Serena: relieve, un lago, tres zonas de estado
 * (permitido, con condiciones, prohibido) y el punto del Estany de Sant
 * Maurici. Rellena su caja (slice), así sirve a cualquier tamaño.
 */
export function MapThumb({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden
      focusable="false"
      viewBox="0 0 160 120"
      preserveAspectRatio="xMidYMid slice"
      className={cn("block size-full", className)}
    >
      <rect width="160" height="120" style={{ fill: "var(--color-band)" }} />

      {/* Curvas de nivel */}
      <g fill="none" strokeWidth="1" style={{ stroke: "var(--color-border)" }}>
        <path d="M-5 30 C 30 18, 55 40, 90 26 S 140 10, 170 22" />
        <path d="M-5 52 C 25 40, 60 62, 95 48 S 140 34, 170 46" />
        <path d="M-5 96 C 35 84, 70 104, 110 90 S 150 80, 170 88" />
        <path d="M-5 112 C 40 102, 80 118, 120 108 S 155 100, 170 106" />
      </g>

      {/* Zonas: con condiciones (centro), permitido (izquierda), prohibido (derecha) */}
      <path
        d="M52 34 L104 26 L118 62 L96 92 L58 86 L44 58 Z"
        strokeWidth="1.5"
        style={{ fill: "var(--color-state-cond)", fillOpacity: 0.32, stroke: "var(--color-state-cond)" }}
      />
      <path
        d="M0 40 L44 58 L58 86 L30 120 L0 120 Z"
        strokeWidth="1.5"
        style={{ fill: "var(--color-state-ok)", fillOpacity: 0.3, stroke: "var(--color-state-ok)" }}
      />
      <path
        d="M118 62 L160 50 L160 120 L104 120 L96 92 Z"
        strokeWidth="1.5"
        style={{ fill: "var(--color-state-no)", fillOpacity: 0.26, stroke: "var(--color-state-no)" }}
      />

      {/* Lago y el punto del Estany de Sant Maurici */}
      <path
        d="M66 62 C 72 54, 88 54, 94 60 C 99 66, 90 74, 80 73 C 70 72, 61 69, 66 62 Z"
        style={{ fill: "var(--color-water)" }}
      />
      <circle cx="80" cy="57" r="6" style={{ fill: "var(--color-surface)" }} />
      <circle cx="80" cy="57" r="3.6" style={{ fill: "var(--color-text)" }} />
    </svg>
  )
}

/** Zonas guardadas: un marcador rosa alpenglow. */
export function SavedThumb({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden
      focusable="false"
      viewBox="0 0 56 56"
      className={cn("block size-full", className)}
    >
      <rect width="56" height="56" style={{ fill: "var(--color-band)" }} />
      <path
        d="M28 12c-6.6 0-12 5.1-12 11.6C16 32 28 44 28 44s12-12 12-20.4C40 17.1 34.6 12 28 12Z"
        style={{ fill: "var(--color-accent)" }}
      />
      <circle cx="28" cy="23.5" r="4.5" style={{ fill: "var(--color-surface)" }} />
    </svg>
  )
}

/** Guías y FAQ: unas líneas de texto. */
export function GuidesThumb({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden
      focusable="false"
      viewBox="0 0 56 56"
      className={cn("block size-full", className)}
    >
      <rect width="56" height="56" style={{ fill: "var(--color-band)" }} />
      <g style={{ fill: "var(--color-text-2)" }}>
        <rect x="13" y="15" width="30" height="4" rx="2" style={{ fill: "var(--color-text)" }} />
        <rect x="13" y="25" width="26" height="3" rx="1.5" />
        <rect x="13" y="32" width="30" height="3" rx="1.5" />
        <rect x="13" y="39" width="18" height="3" rx="1.5" />
      </g>
    </svg>
  )
}
