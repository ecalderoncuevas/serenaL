import { cn } from "@/lib/utils"

import { idiomas } from "./nav-data"

/**
 * Selector de idioma en píldora oscura: el activo en una cápsula clara.
 * Solo hay versión en español; catalán e inglés se muestran como
 * «próximamente», sin fingir un enlace que no lleva a ninguna parte.
 * Usa los colores de texto/fondo invertidos, así funciona en los dos modos.
 */
export function LanguagePill({ className }: { className?: string }) {
  return (
    <ul
      aria-label="Idioma"
      className={cn(
        "inline-flex h-7 items-center rounded-full bg-foreground p-0.5 text-xs font-semibold",
        className
      )}
    >
      {idiomas.map(({ code, nombre, actual }) => (
        <li key={code}>
          <span
            aria-current={actual ? "true" : undefined}
            title={actual ? undefined : `${nombre}: próximamente`}
            className={cn(
              "inline-flex h-6 items-center rounded-full px-2.5",
              actual ? "bg-background text-foreground" : "text-background/70"
            )}
          >
            <span lang={code}>{code.toUpperCase()}</span>
            {!actual && <span className="sr-only"> (próximamente)</span>}
          </span>
        </li>
      ))}
    </ul>
  )
}
