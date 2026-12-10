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
