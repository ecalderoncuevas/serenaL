import { LanguagePill } from "./language-pill"
import { Logo } from "./logo"
import { MainNav } from "./main-nav"
import { MenuPanel } from "./menu-panel"
import { MAPA_HREF } from "./nav-data"

/**
 * Cabecera sobre Boira, fuera de la tarjeta del hero.
 * Escritorio: menú | SERENA | idioma + «Explorar el mapa» + ☰.
 * Móvil y tablet: SERENA en el centro y ☰ a la derecha (el resto, en el panel).
 */
export function SiteHeader() {
  return (
    <header className="relative z-40 w-full bg-background">
      <div className="grid h-14 grid-cols-[1fr_auto_1fr] items-center gap-4 px-4 md:h-18 md:px-8">
        <div className="hidden lg:block">
          <MainNav />
        </div>

        <div className="col-start-2">
          <Logo />
        </div>

        <div className="flex items-center justify-end gap-4">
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
