import { MenuIcon } from "lucide-react"

import { Container } from "./layout"
import { MainNav } from "./main-nav"

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-gray-line bg-white">
      <Container className="flex h-16 items-center justify-between gap-6 lg:h-20">
        <a href="#inicio" className="text-lg font-bold lg:text-xl">
          Serena
        </a>

        <div className="hidden items-center gap-6 md:flex">
          <MainNav />

          {/* Selector de idioma */}
          <div className="flex items-center gap-1 text-sm font-semibold">
            <a href="#" lang="ca" hrefLang="ca" className="text-gray-mid hover:underline">
              CA
            </a>
            <span aria-hidden className="text-gray-mid">·</span>
            <a href="#" lang="es" hrefLang="es" aria-current="true" className="hover:underline">
              ES
            </a>
          </div>
        </div>

        {/* Menú móvil: pendiente de conectar a un Sheet de shadcn */}
        <button
          type="button"
          aria-label="Abrir menú"
          className="inline-flex size-10 items-center justify-center rounded-lg border border-gray-line md:hidden"
        >
          <MenuIcon className="size-5" />
        </button>
      </Container>
    </header>
  )
}
