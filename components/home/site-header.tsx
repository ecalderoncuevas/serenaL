import { LanguagePill } from "./language-pill"
import { MainNav } from "./main-nav"
import { MenuPanel } from "./menu-panel"
import { MAPA_HREF } from "./nav-data"

/**
 * Cabecera sobre Boira, fuera de la tarjeta del hero.
 * Escritorio: menú a la izquierda | idioma + «Explorar el mapa» + ☰ a la derecha.
 * Móvil y tablet: solo ☰ (el resto, en el panel). El nombre ya lo da la
 * palabra gigante SERENA del hero.
 */
export function SiteHeader() {
  return (
    <header className="relative z-40 w-full bg-background">
      <div className="flex h-14 items-center justify-between gap-4 px-4 md:h-18 md:px-8">
        <div className="hidden lg:block">
          <MainNav />
        </div>

        <div className="ml-auto flex items-center justify-end gap-4">
          <LanguagePill className="hidden lg:inline-flex" />
          <a
            href={MAPA_HREF}
            className="hidden text-sm font-medium underline decoration-1 underline-offset-4 hover:decoration-2 lg:inline"
          >
            Explorar el mapa
          </a>
          <MenuPanel />
        </div>
      </div>
    </header>
  )
}
