import { ChevronDownIcon } from "lucide-react"

import type { Dictionary } from "@/lib/dictionaries"
import { localeNames, localePath, locales, type Locale } from "@/lib/i18n"

import { HeaderPill } from "./HeaderPill"
import { Logo } from "./Logo"
import { GuidesThumb, MapThumb, SavedThumb } from "./Thumbs"

type Css = React.CSSProperties & { "--i"?: number }
const paso = (i: number): Css => ({ "--i": i })

/**
 * Cabecera sobre la foto, sin barra:
 * - Izquierda: «Menú ··». Se despliega en el mismo bloque con los tres
 *   destinos (miniatura, nombre y frase). En móvil ocupa casi todo el ancho y
 *   lleva debajo la fila de idioma.
 * - Derecha (tablet y escritorio): «ES ▾», gemela, con CA · ES · EN.
 * En la Home no hay logo pequeño: SERENA gigante es el logo. En las demás
 * páginas (`logo`) aparece junto al menú.
 */
export function Navbar({
  lang,
  t,
  path,
  logo = false,
}: {
  lang: Locale
  t: Dictionary
  /** Ruta actual sin prefijo de idioma, para el selector («/», «/mapa») */
  path: string
  logo?: boolean
}) {
  // Zonas guardadas y Guías aún no existen: llevan a «Qué es Serena» de la Home
  const queEs = path === "/" ? "#que-es" : `${localePath(lang)}#que-es`
  const items = [
    { href: localePath(lang, "/mapa"), Thumb: MapThumb, ...t.nav.map, current: path === "/mapa" },
    { href: queEs, Thumb: SavedThumb, ...t.nav.saved, current: false },
    { href: queEs, Thumb: GuidesThumb, ...t.nav.guides, current: false },
  ]

  return (
    <header className="absolute inset-x-0 top-0 z-30">
      <div className="flex h-18 items-center gap-4 px-4 sm:h-20 sm:px-5 lg:px-9">
        <HeaderPill
          id="menu-principal"
          side="left"
          className="[--hp-w:calc(100vw-2rem)] sm:[--hp-w:23rem]"
          label={
            <>
              {t.nav.menu}
              <span aria-hidden className="hpill-icon flex gap-[3px]">
                <span className="size-[3px] rounded-full bg-current" />
                <span className="size-[3px] rounded-full bg-current" />
              </span>
            </>
          }
        >
          <nav aria-label={t.nav.label} className="px-2 pb-2">
            <ul className="flex flex-col">
              {items.map(({ href, Thumb, title, desc, current }, i) => (
                <li key={title}>
                  <a
                    href={href}
                    aria-current={current ? "page" : undefined}
                    className="flex items-center gap-4 rounded-[20px] p-2 transition-colors hover:bg-band aria-[current=page]:bg-band"
                  >
                    <span
                      className="hpill-thumb size-14 shrink-0 overflow-hidden rounded-2xl"
                      style={paso(i)}
                    >
                      <Thumb />
                    </span>
                    <span className="min-w-0">
                      <span className="hpill-mask">
                        <span className="hpill-rise font-semibold" style={paso(i)}>
                          {title}
                        </span>
                      </span>
                      <span className="hpill-mask">
                        <span className="hpill-rise text-sm text-text-2" style={paso(i)}>
                          {desc}
                        </span>
                      </span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>

            {/* Móvil: el idioma va dentro del menú */}
            <div className="mx-2 mt-1 flex items-center border-t border-border/70 pt-1 text-sm sm:hidden">
              <span className="hpill-mask mr-2">
                <span className="hpill-rise text-text-2" style={paso(items.length)}>
                  {t.nav.language}:
                </span>
              </span>
              <ul aria-label={t.nav.language} className="flex items-center">
                {locales.map((code, i) => (
                  <li key={code}>
                    <a
                      href={localePath(code, path)}
                      hrefLang={code}
                      lang={code}
                      aria-label={localeNames[code]}
                      aria-current={code === lang ? "page" : undefined}
                      className="inline-flex min-h-11 min-w-11 items-center justify-center font-semibold text-text-2 aria-[current=page]:text-text aria-[current=page]:underline aria-[current=page]:underline-offset-4"
                    >
                      <span className="hpill-mask">
                        <span className="hpill-rise" style={paso(items.length + i * 0.5)}>
                          {code.toUpperCase()}
                        </span>
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </nav>
        </HeaderPill>

        {logo && <Logo href={localePath(lang)} />}

        <HeaderPill
          id="menu-idioma"
          side="right"
          toggleLabel={`${t.nav.language}: ${localeNames[lang]}`}
          className="ml-auto hidden [--hp-stagger:0.065s] [--hp-w:6.5rem] sm:block"
          label={
            <>
              {lang.toUpperCase()}
              <ChevronDownIcon aria-hidden className="hpill-icon hpill-icon-flip -mr-1 size-4" />
            </>
          }
        >
          <ul aria-label={t.nav.language} className="flex flex-col px-1.5 pb-1.5">
            {locales.map((code, i) => (
              <li key={code}>
                <a
                  href={localePath(code, path)}
                  hrefLang={code}
                  lang={code}
                  aria-label={localeNames[code]}
                  aria-current={code === lang ? "page" : undefined}
                  className="flex min-h-11 items-center rounded-[18px] px-2.5 text-sm font-semibold text-text-2 transition-colors hover:bg-band hover:text-text aria-[current=page]:bg-text aria-[current=page]:text-bg"
                >
                  <span className="hpill-mask">
                    <span className="hpill-rise" style={paso(i)}>
                      {code.toUpperCase()}
                    </span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </HeaderPill>
      </div>
    </header>
  )
}
