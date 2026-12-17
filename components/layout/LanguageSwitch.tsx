import { localeNames, localePath, locales, type Locale } from "@/lib/i18n"
import { cn } from "@/lib/utils"

/**
 * Selector CA · ES · EN: enlaces reales a la misma página en cada idioma
 * (funciona sin JavaScript). El activo va relleno y con aria-current.
 */
export function LanguageSwitch({
  lang,
  path,
  label,
  className,
}: {
  lang: Locale
  path: string
  label: string
  className?: string
}) {
  return (
    <ul
      aria-label={label}
      className={cn(
        "inline-flex h-11 items-center rounded-full border border-border bg-surface p-1 text-[13px] font-semibold",
        className
      )}
    >
      {locales.map((code) => {
        const actual = code === lang
        return (
          <li key={code}>
            <a
              href={localePath(code, path)}
              hrefLang={code}
              lang={code}
              aria-label={localeNames[code]}
              aria-current={actual ? "page" : undefined}
              className={cn(
                "inline-flex h-9 min-w-10 items-center justify-center rounded-full px-2.5 transition-colors",
                actual ? "bg-text text-bg" : "text-text-2 hover:text-text"
              )}
            >
              {code.toUpperCase()}
            </a>
          </li>
        )
      })}
    </ul>
  )
}
