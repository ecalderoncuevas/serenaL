import type { Dictionary } from "@/lib/dictionaries"
import { localePath, type Locale } from "@/lib/i18n"
import { cn } from "@/lib/utils"

import { LanguageSwitch } from "./LanguageSwitch"
import { Logo } from "./Logo"
import { MobileMenu } from "./MobileMenu"

/**
 * Navbar integrado en el fondo, sin barra.
 * En la Home no hay logo pequeño: SERENA gigante es el logo. En las demás
 * páginas (`logo`) sí aparece.
 * Escritorio y tablet: enlaces a la izquierda, idiomas a la derecha.
 * Móvil: solo ☰ a la derecha; enlaces e idiomas van en el panel.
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
  const enHome = path === "/"
  const queEs = enHome ? "#que-es" : `${localePath(lang)}#que-es`
  const enlaces = [
    { href: localePath(lang, "/mapa"), label: t.nav.map },
    { href: queEs, label: t.nav.saved },
    { href: queEs, label: t.nav.guides },
  ]

  const lista = (clase: string) => (
    <ul className={clase}>
      {enlaces.map((enlace) => (
        <li key={enlace.label}>
          <a
            href={enlace.href}
            aria-current={enlace.href === localePath(lang, path) ? "page" : undefined}
            className="inline-flex min-h-11 items-center px-3 decoration-1 underline-offset-4 hover:underline aria-[current=page]:underline"
          >
            {enlace.label}
          </a>
        </li>
      ))}
    </ul>
  )

  return (
    <header className="absolute inset-x-0 top-0 z-30">
      <div className="flex h-18 items-center gap-4 px-4 sm:h-20 sm:px-5 lg:px-9">
        {logo && (
          <div className="px-3">
            <Logo href={localePath(lang)} />
          </div>
        )}

        <nav aria-label={t.nav.label} className="hidden sm:block">
          {lista("flex items-center text-[15px]")}
        </nav>

        <LanguageSwitch
          lang={lang}
          path={path}
          label={t.nav.language}
          className="ml-auto hidden sm:inline-flex"
        />

        <div className="ml-auto sm:hidden">
          <MobileMenu
            labels={{ menu: t.nav.menu, open: t.nav.openMenu, close: t.nav.closeMenu }}
          >
            <nav aria-label={t.nav.label}>
              {lista(cn("-mx-3 flex flex-col gap-2 text-2xl font-semibold"))}
            </nav>
            <LanguageSwitch lang={lang} path={path} label={t.nav.language} className="self-start" />
          </MobileMenu>
        </div>
      </div>
    </header>
  )
}
