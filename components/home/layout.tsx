import { cn } from "@/lib/utils"

/**
 * Contenedor de la rejilla.
 * Móvil: 16 px de margen · Tablet vertical: 32 px · Escritorio: 1200 px centrados.
 */
export function Container({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      className={cn(
        "mx-auto w-full max-w-[1248px] px-4 md:px-8 lg:px-6",
        className
      )}
      {...props}
    />
  )
}

/** Sección a pantalla completa (100vw × 100vh como mínimo). */
export function Section({
  className,
  ...props
}: React.ComponentProps<"section">) {
  return (
    <section
      className={cn(
        "flex min-h-dvh w-full scroll-mt-16 lg:scroll-mt-20 flex-col justify-center py-16 lg:py-24",
        className
      )}
      {...props}
    />
  )
}

export function SectionTitle({
  className,
  ...props
}: React.ComponentProps<"h2">) {
  return (
    <h2
      className={cn(
        "text-lg leading-tight font-bold text-balance lg:text-[32px]",
        className
      )}
      {...props}
    />
  )
}

/** Imagen provisional: caja gris con aspa y etiqueta entre corchetes. */
export function ImagePlaceholder({
  label,
  className,
}: {
  label: string
  className?: string
}) {
  return (
    <div
      role="img"
      aria-label={label}
      className={cn(
        "relative flex items-center justify-center overflow-hidden rounded-lg bg-gray-line",
        className
      )}
    >
      <svg
        aria-hidden
        className="absolute inset-0 size-full text-gray-mid/40"
        preserveAspectRatio="none"
        viewBox="0 0 100 100"
      >
        <line x1="0" y1="0" x2="100" y2="100" stroke="currentColor" vectorEffect="non-scaling-stroke" />
        <line x1="100" y1="0" x2="0" y2="100" stroke="currentColor" vectorEffect="non-scaling-stroke" />
      </svg>
      <span className="relative rounded-lg bg-white px-2 py-1 text-xs text-gray-ink lg:text-sm">
        [{label}]
      </span>
    </div>
  )
}
