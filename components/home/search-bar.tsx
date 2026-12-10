"use client"

import { ChevronDownIcon, CircleCheckIcon, MapPinIcon, SearchIcon, TentIcon } from "lucide-react"
import { useRouter } from "next/navigation"

import { cn } from "@/lib/utils"

import { estados } from "./estados"
import { BUSCADOR_ID, MAPA_HREF } from "./nav-data"

const tipos = [
  { value: "vivac", label: "Vivac" },
  { value: "tienda", label: "Tienda" },
  { value: "refugio", label: "Refugio" },
]

/** Celda de la barra: icono + etiqueta visible + campo. */
function Campo({
  id,
  etiqueta,
  Icon,
  children,
  className,
}: {
  id: string
  etiqueta: string
  Icon: React.ComponentType<{ className?: string; "aria-hidden"?: boolean }>
  children: React.ReactNode
  className?: string
}) {
  return (
    <div
      className={cn(
        "flex min-w-0 items-center gap-3 border-b border-border py-3 lg:border-b-0 lg:border-l lg:px-6 lg:first:border-l-0 lg:first:pl-0",
        className
      )}
    >
      <Icon aria-hidden className="size-5 shrink-0 text-muted-foreground" />
      <div className="flex min-w-0 flex-1 flex-col gap-0.5">
        <label htmlFor={id} className="text-sm font-medium">
          {etiqueta}
        </label>
        {children}
      </div>
    </div>
  )
}

const valor =
  "w-full min-w-0 bg-transparent text-sm text-muted-foreground placeholder:text-muted-foreground focus-visible:outline-offset-4"

/** Desplegable nativo: funciona con teclado y sin JavaScript. */
function Desplegable({
  id,
  name,
  children,
}: {
  id: string
  name: string
  children: React.ReactNode
}) {
  return (
    <div className="relative">
      <select id={id} name={name} defaultValue="" className={cn(valor, "appearance-none pr-6")}>
        {children}
      </select>
      <ChevronDownIcon
        aria-hidden
        className="pointer-events-none absolute top-1/2 right-0 size-4 -translate-y-1/2 text-muted-foreground"
      />
    </div>
  )
}

/**
 * Barra de búsqueda bajo el hero: dónde (obligatorio solo si se escribe),
 * estado legal y tipo de pernocta (opcionales). Abre /mapa con los filtros
 * elegidos, sin parámetros vacíos.
 */
export function SearchBar({ className }: { className?: string }) {
  const router = useRouter()

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const params = new URLSearchParams()
    for (const [clave, v] of new FormData(e.currentTarget)) {
      if (typeof v === "string" && v.trim()) params.set(clave, v.trim())
    }
    const qs = params.toString()
    router.push(qs ? `${MAPA_HREF}?${qs}` : MAPA_HREF)
  }

  return (
    <form
      id={BUSCADOR_ID}
      role="search"
      action={MAPA_HREF}
      method="get"
      onSubmit={onSubmit}
      className={cn(
        "flex scroll-mt-6 flex-col gap-4 lg:h-18 lg:flex-row lg:items-center lg:gap-0 lg:border-b lg:border-border lg:px-12",
        className
      )}
    >
      <div className="grid flex-1 lg:grid-cols-[1.4fr_1fr_1fr]">
        <Campo id="buscar-donde" etiqueta="Dónde" Icon={MapPinIcon}>
          <input
            id="buscar-donde"
            name="q"
            type="search"
            autoComplete="off"
            placeholder="Busca un pueblo, refugio o zona"
            className={valor}
          />
        </Campo>

        <Campo id="buscar-estado" etiqueta="Estado legal" Icon={CircleCheckIcon}>
          <Desplegable id="buscar-estado" name="estado">
            <option value="">Todos</option>
            {estados.map(({ slug, label }) => (
              <option key={slug} value={slug}>
                {label}
              </option>
            ))}
          </Desplegable>
        </Campo>

        <Campo id="buscar-tipo" etiqueta="Tipo de pernocta" Icon={TentIcon}>
          <Desplegable id="buscar-tipo" name="tipo">
            <option value="">Todos</option>
            {tipos.map(({ value, label }) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </Desplegable>
        </Campo>
      </div>

      <button
        type="submit"
        aria-label="Buscar"
        className="inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-full bg-foreground font-semibold text-background transition-colors hover:bg-alpenglow hover:text-nit lg:size-14 lg:gap-0"
      >
        <SearchIcon aria-hidden className="size-5" />
        <span className="lg:sr-only">Buscar</span>
      </button>
    </form>
  )
}
