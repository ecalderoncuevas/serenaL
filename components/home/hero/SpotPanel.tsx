"use client"

import { createContext, use, useCallback, useEffect, useRef, useState } from "react"
import { ChevronLeftIcon, XIcon } from "lucide-react"

import { cn } from "@/lib/utils"

/**
 * Ficha del spot. Empieza cerrada y la abren el botón del spot y la pestaña
 * lateral (los dos con aria-expanded + aria-controls).
 *
 * Es un único <dialog id="spot-panel">:
 *   - Escritorio y tablet: panel lateral, no modal (dialog.show()).
 *   - Móvil: bottom sheet modal (dialog.showModal()): atrapa el foco, Esc y el
 *     clic en el fondo cierran.
 * Al abrir, el foco va al título. Esc cierra y devuelve el foco al botón que
 * la abrió.
 */
const PANEL_ID = "spot-panel"
const MOVIL = "(width < 40rem)"

type Ctx = {
  open: boolean
  toggle: (opener: HTMLElement) => void
  close: () => void
  dialogRef: React.RefObject<HTMLDialogElement | null>
  onClosed: () => void
}

const SpotCtx = createContext<Ctx | null>(null)

function useSpot() {
  const ctx = use(SpotCtx)
  if (!ctx) throw new Error("SpotPanel: falta <SpotPanelProvider>")
  return ctx
}

export function SpotPanelProvider({ children }: { children: React.ReactNode }) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const openerRef = useRef<HTMLElement | null>(null)
  const [open, setOpen] = useState(false)

  const close = useCallback(() => dialogRef.current?.close(), [])

  const toggle = useCallback((opener: HTMLElement) => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (dialog.open) {
      dialog.close()
      return
    }
    openerRef.current = opener
    if (window.matchMedia(MOVIL).matches) dialog.showModal()
    else dialog.show()
    setOpen(true)
    dialog.querySelector<HTMLElement>("[data-spot-title]")?.focus()
  }, [])

  const onClosed = useCallback(() => {
    setOpen(false)
    openerRef.current?.focus()
    openerRef.current = null
  }, [])

  // Esc en el panel no modal (el modal ya lo cierra el navegador) y cierre al
  // cambiar de móvil a tablet o al revés, porque cambia el tipo de panel.
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && !e.defaultPrevented) close()
    }
    const mq = window.matchMedia(MOVIL)
    document.addEventListener("keydown", onKey)
    mq.addEventListener("change", close)
    return () => {
      document.removeEventListener("keydown", onKey)
      mq.removeEventListener("change", close)
    }
  }, [open, close])

  return <SpotCtx value={{ open, toggle, close, dialogRef, onClosed }}>{children}</SpotCtx>
}

/** Botón del spot actual (nombre + estado + flecha). */
export function SpotButton({
  children,
  className,
}: {
  children: React.ReactNode
  className?: string
}) {
  const { open, toggle } = useSpot()
  return (
    <button
      type="button"
      aria-expanded={open}
      aria-controls={PANEL_ID}
      onClick={(e) => toggle(e.currentTarget)}
      className={className}
    >
      {children}
    </button>
  )
}

/**
 * Pestaña lateral «FICHA» (tablet y escritorio). Asoma 34 px del borde; el
 * botón mide 46 de ancho (los 12 de la izquierda son transparentes) para que
 * el objetivo táctil no baje de 44.
 */
export function SpotTab({ label }: { label: string }) {
  const { open, toggle } = useSpot()
  return (
    <button
      type="button"
      aria-expanded={open}
      aria-controls={PANEL_ID}
      onClick={(e) => toggle(e.currentTarget)}
      className="group absolute top-[45%] right-0 z-20 hidden h-[150px] w-[46px] pl-3 sm:block"
    >
      <span className="flex h-full flex-col items-center justify-center gap-4 rounded-l-2xl border border-r-0 border-border bg-surface/70 text-text backdrop-blur-md transition-colors group-hover:bg-surface">
        <span className="rotate-180 text-xs font-semibold tracking-[0.14em] [writing-mode:vertical-rl]">
          {label}
        </span>
        <ChevronLeftIcon
          aria-hidden
          className={cn("size-4 transition-transform", open && "rotate-180")}
        />
      </span>
    </button>
  )
}

/** El panel. `title` lleva el foco al abrir. */
export function SpotDialog({
  title,
  closeLabel,
  children,
}: {
  title: React.ReactNode
  closeLabel: string
  children: React.ReactNode
}) {
  const { close, dialogRef, onClosed } = useSpot()

  return (
    <dialog
      ref={dialogRef}
      id={PANEL_ID}
      aria-labelledby={`${PANEL_ID}-title`}
      onClose={onClosed}
      // Clic en el fondo del bottom sheet = cerrar (el contenido ocupa todo el dialog)
      onClick={(e) => {
        if (e.target === e.currentTarget && e.currentTarget.matches(":modal")) close()
      }}
      className={cn(
        "z-30 m-0 bg-surface p-0 text-text",
        // Tablet y escritorio: tarjeta de 364 a la derecha, centrada con la
        // pestaña (pestaña: top 45 %, alto 150; tarjeta: ~276 de alto)
        "sm:absolute sm:top-[calc(45%-63px)] sm:right-14 sm:left-auto sm:w-[364px] sm:rounded-2xl sm:border sm:border-border sm:shadow-xl",
        // Móvil: bottom sheet
        "max-sm:fixed max-sm:inset-x-0 max-sm:top-auto max-sm:bottom-0 max-sm:w-full max-sm:max-w-none max-sm:rounded-t-3xl",
        "backdrop:bg-black/50"
      )}
    >
      <div className="relative p-5 max-sm:pt-3 max-sm:pb-[max(1.25rem,env(safe-area-inset-bottom))]">
        {/* Asa visual del bottom sheet */}
        <span aria-hidden className="mx-auto mb-3 block h-1 w-10 rounded-full bg-border sm:hidden" />

        <div className="flex items-start justify-between gap-3">
          <h2
            id={`${PANEL_ID}-title`}
            data-spot-title
            tabIndex={-1}
            className="pt-1.5 text-xl leading-tight font-semibold"
          >
            {title}
          </h2>
          <button
            type="button"
            aria-label={closeLabel}
            onClick={close}
            className="-mt-1 -mr-2 inline-flex size-11 shrink-0 items-center justify-center rounded-full hover:bg-band"
          >
            <XIcon aria-hidden className="size-5" />
          </button>
        </div>

        {children}
      </div>
    </dialog>
  )
}
