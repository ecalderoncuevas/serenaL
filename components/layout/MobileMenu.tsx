"use client"

import { useRef } from "react"
import { MenuIcon, XIcon } from "lucide-react"

import { cn } from "@/lib/utils"

/**
 * Móvil: botón ☰ (44×44) y panel con los enlaces y el idioma.
 * <dialog> nativo: atrapa el foco, se cierra con Esc o con un clic en el fondo
 * y devuelve el foco al botón.
 */
export function MobileMenu({
  labels,
  children,
  className,
}: {
  labels: { menu: string; open: string; close: string }
  children: React.ReactNode
  className?: string
}) {
  const ref = useRef<HTMLDialogElement>(null)
  const cerrar = () => ref.current?.close()

  return (
    <>
      <button
        type="button"
        aria-label={labels.open}
        aria-haspopup="dialog"
        onClick={() => ref.current?.showModal()}
        className={cn(
          "inline-flex size-11 shrink-0 items-center justify-center rounded-full border border-border bg-surface text-text",
          className
        )}
      >
        <MenuIcon aria-hidden className="size-5" />
      </button>

      <dialog
        ref={ref}
        aria-label={labels.menu}
        // Clic en el fondo = cerrar. Un clic en un enlace también cierra el panel.
        onClick={(e) => {
          if (e.target === e.currentTarget || (e.target as HTMLElement).closest("a")) cerrar()
        }}
        className="m-0 ml-auto h-dvh max-h-dvh w-[min(22rem,100vw)] max-w-none bg-bg p-0 text-text shadow-2xl backdrop:bg-black/50"
      >
        <div className="flex h-full flex-col gap-10 p-4">
          <div className="flex justify-end">
            <button
              type="button"
              aria-label={labels.close}
              onClick={cerrar}
              className="inline-flex size-11 items-center justify-center rounded-full border border-border bg-surface"
            >
              <XIcon aria-hidden className="size-5" />
            </button>
          </div>
          {children}
        </div>
      </dialog>
    </>
  )
}
