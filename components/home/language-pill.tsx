import { cn } from "@/lib/utils"

import { idiomas } from "./nav-data"

/**
 * Selector de idioma en píldora oscura: el activo en una cápsula clara.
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
      {idiomas.map(({ code, actual }) => (
        <li key={code}>
          <a
            href="#"
            lang={code}
            hrefLang={code}
            aria-current={actual ? "true" : undefined}
            className={cn(
              "inline-flex h-6 items-center rounded-full px-2.5 transition-colors",
              actual
                ? "bg-background text-foreground"
                : "text-background/70 hover:text-background"
            )}
          >
            {code.toUpperCase()}
          </a>
        </li>
      ))}
    </ul>
  )
}
