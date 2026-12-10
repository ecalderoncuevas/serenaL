"use client"

import { useRef } from "react"
import { MenuIcon, XIcon } from "lucide-react"

import { LanguagePill } from "./language-pill"
import { enlaces, MAPA_HREF } from "./nav-data"

/**
 * Botón redondo ☰ y panel lateral con los enlaces y el idioma.
 * En escritorio es un atajo; en móvil, el menú principal.
 * <dialog> nativo: atrapa el foco, se cierra con Esc y devuelve el foco al botón.
 */
export function MenuPanel() {
  const ref = useRef<HTMLDialogElement>(null)
  const cerrar = () => ref.current?.close()

  return (
    <>
      <button
        type="button"
        aria-label="Abrir el menú"
        aria-haspopup="dialog"
        onClick={() => ref.current?.showModal()}
        className="inline-flex size-10 shrink-0 items-center justify-center rounded-full bg-foreground text-background transition-colors hover:bg-foreground/85"
      >
        <MenuIcon aria-hidden className="size-5" />
      </button>

      <dialog
        ref={ref}
        aria-label="Menú"
        // Clic fuera del panel (en el fondo) = cerrar
        onClick={(e) => e.target === e.currentTarget && cerrar()}
        className="m-0 ml-auto h-dvh max-h-dvh w-[min(22rem,100vw)] max-w-none bg-background p-0 text-foreground shadow-2xl backdrop:bg-nit/50"
      >
        <div className="flex h-full flex-col gap-10 p-6">
          <div className="flex justify-end">
            <button
              type="button"
              aria-label="Cerrar el menú"
              onClick={cerrar}
              className="inline-flex size-10 items-center justify-center rounded-full border border-border"
            >
              <XIcon aria-hidden className="size-5" />
            </button>
          </div>

          <nav aria-label="Menú">
            <ul className="flex flex-col gap-5 text-2xl font-semibold">
              {enlaces.map((enlace) => (
                <li key={enlace.label}>
                  <a href={enlace.href} onClick={cerrar} className="hover:underline">
                    {enlace.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <a
            href={MAPA_HREF}
            onClick={cerrar}
            className="text-sm font-medium underline decoration-1 underline-offset-4"
          >
            Explorar el mapa
          </a>

          <LanguagePill className="self-start" />
        </div>
      </dialog>
    </>
  )
}
