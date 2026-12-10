import { cn } from "@/lib/utils"

/**
 * Vista previa ilustrada del mapa: curvas de nivel, un río y zonas coloreadas
 * con los cinco estados legales. SVG en línea: sin peticiones extra.
 * Se sustituirá por una captura real del mapa cuando exista.
 */
export function MapPreview({ className }: { className?: string }) {
  return (
    <svg
      role="img"
      aria-label="Vista previa del mapa: zonas del Pirineo coloreadas según su estado legal"
      viewBox="0 0 320 240"
      preserveAspectRatio="xMidYMid slice"
      className={cn("block size-full", className)}
    >
      <rect width="320" height="240" fill="#e7eae3" />

      {/* Curvas de nivel */}
      <g fill="none" stroke="#c9cfc6" strokeWidth="1">
        <path d="M-10 60 C40 30 90 70 140 45 S240 20 330 50" />
        <path d="M-10 90 C50 60 100 100 150 75 S250 50 330 85" />
        <path d="M-10 125 C40 100 110 135 160 110 S260 90 330 120" />
        <path d="M-10 160 C60 140 120 170 170 150 S270 130 330 160" />
        <path d="M-10 195 C50 180 120 205 180 188 S280 170 330 195" />
        <path d="M60 30 C90 15 120 25 130 40 S100 70 70 60 S40 40 60 30Z" />
        <path d="M200 120 C230 105 265 115 268 135 S240 160 212 152 S185 132 200 120Z" />
      </g>

      {/* Zonas por estado legal */}
      <g strokeWidth="1.5" fillOpacity="0.35">
        <path d="M20 40 L95 25 L120 70 L70 100 L25 85Z" fill="#2a7f5e" stroke="#2a7f5e" />
        <path d="M120 70 L190 45 L230 85 L175 120 L130 110Z" fill="#d99a1e" stroke="#d99a1e" />
        <path d="M230 85 L300 60 L310 130 L255 150 L210 125Z" fill="#2f6fb0" stroke="#2f6fb0" />
        <path d="M70 100 L130 110 L150 170 L90 190 L40 150Z" fill="#c63a30" stroke="#c63a30" />
        <path d="M150 170 L210 125 L255 150 L240 210 L170 215Z" fill="#767676" stroke="#767676" />
        <path d="M255 150 L310 130 L315 215 L240 210Z" fill="#2a7f5e" stroke="#2a7f5e" />
      </g>

      {/* Río */}
      <path
        d="M-10 205 C40 195 70 215 110 200 S170 175 200 190 S260 225 330 215"
        fill="none"
        stroke="#7fa2cf"
        strokeWidth="2.5"
        strokeLinecap="round"
      />

      {/* Refugios */}
      <g fill="#10151f">
        <path d="M78 58 l6 -9 l6 9z" />
        <path d="M178 82 l6 -9 l6 9z" />
        <path d="M262 108 l6 -9 l6 9z" />
      </g>

      {/* Ubicación buscada */}
      <circle cx="184" cy="96" r="9" fill="#f2a7a0" fillOpacity="0.45" />
      <circle cx="184" cy="96" r="4" fill="#10151f" stroke="#ffffff" strokeWidth="1.5" />
    </svg>
  )
}
