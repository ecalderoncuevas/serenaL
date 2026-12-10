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
        "flex min-h-dvh w-full scroll-mt-14 lg:scroll-mt-18 flex-col justify-center py-16 lg:py-24",
        className
      )}
      {...props}
    />
  )
}

/**
 * Título de sección: Instrument Serif. Se permite una palabra en cursiva con
 * <em> (p. ej. «Zonas para <em>empezar</em>»).
 */
export function SectionTitle({
  className,
  ...props
}: React.ComponentProps<"h2">) {
  return (
    <h2
      className={cn(
        "font-serif text-[clamp(2rem,4vw,3rem)] leading-[1.1] font-normal tracking-[-0.01em] text-balance text-foreground [&_em]:italic",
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
        "relative flex items-center justify-center overflow-hidden rounded-lg bg-band",
        className
      )}
    >
      <svg
        aria-hidden
        className="absolute inset-0 size-full text-muted-foreground/40"
        preserveAspectRatio="none"
        viewBox="0 0 100 100"
      >
        <line x1="0" y1="0" x2="100" y2="100" stroke="currentColor" vectorEffect="non-scaling-stroke" />
        <line x1="100" y1="0" x2="0" y2="100" stroke="currentColor" vectorEffect="non-scaling-stroke" />
      </svg>
      <span className="relative rounded-lg bg-card px-2 py-1 text-xs text-card-foreground lg:text-sm">
        [{label}]
      </span>
    </div>
  )
}
