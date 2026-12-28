import { SearchIcon } from "lucide-react"

import type { Dictionary } from "@/lib/dictionaries"
import { localePath, type Locale } from "@/lib/i18n"
import { cn } from "@/lib/utils"

/**
 * Buscador del mapa: se ve nada más entrar (en la Home ya no hay buscador).
 * Formulario GET que funciona sin JavaScript: el mapa lee ?q= y se centra en
 * el resultado; vacío, abre el mapa general. `defaultValue`: la última búsqueda.
 * Móvil: campo y botón apilados (52 + 52). Desde tablet: una píldora de 62
 * con el botón dentro.
 */
export function MapSearch({
  lang,
  t,
  defaultValue,
  className,
}: {
  lang: Locale
  t: Dictionary
  defaultValue?: string
  className?: string
}) {
  return (
    <form
      action={localePath(lang, "/mapa")}
      method="get"
      role="search"
      className={cn(
        "flex flex-col gap-2",
        "sm:h-[62px] sm:flex-row sm:gap-0 sm:rounded-full sm:border sm:border-field sm:bg-surface sm:p-1.5",
        "sm:has-[input:focus-visible]:outline-3 sm:has-[input:focus-visible]:outline-offset-3 sm:has-[input:focus-visible]:outline-focus",
        className
      )}
    >
      <label htmlFor="mapa-q" className="sr-only">
        {t.map.search}
      </label>
      <div className="relative min-w-0 flex-1">
        <SearchIcon
          aria-hidden
          className="pointer-events-none absolute top-1/2 left-4 size-5 -translate-y-1/2 text-text-2"
        />
        <input
          id="mapa-q"
          name="q"
          type="search"
          defaultValue={defaultValue}
          placeholder={t.map.search}
          autoComplete="off"
          enterKeyHint="search"
          className={cn(
            "h-13 w-full rounded-full border border-field bg-surface pr-4 pl-12 text-base text-ellipsis text-text placeholder:text-text-2",
            "[&::-webkit-search-cancel-button]:hidden",
            "sm:h-full sm:border-0 sm:bg-transparent sm:pl-11 sm:focus-visible:outline-none"
          )}
        />
      </div>
      <button
        type="submit"
        className="inline-flex h-13 shrink-0 items-center justify-center rounded-full bg-accent px-6 text-base font-semibold text-on-accent transition-colors hover:bg-accent-hover active:bg-accent-active sm:h-full sm:px-7"
      >
        {t.map.submit}
      </button>
    </form>
  )
}
