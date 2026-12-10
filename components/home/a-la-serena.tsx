import Image from "next/image"
import Link from "next/link"

import fondo from "@/public/images/Background_Home.jpg"
import { cn } from "@/lib/utils"

import { estado, estados } from "./estados"

const MAPA = "/mapa"

/** Ornamento decorativo ✦ en Alpenglow fosc. */
function Destello({ className }: { className?: string }) {
  return (
    <span aria-hidden className={cn("text-headline-accent", className)}>
      ✦
    </span>
  )
}

function Cifra({ valor, texto }: { valor: string; texto: string }) {
  return (
    <p>
      <span className="block font-serif text-5xl leading-none">{valor}</span>
      <span className="mt-2 block text-sm leading-snug text-muted-foreground">
        {texto}
      </span>
    </p>
  )
}

/**
 * Sección partida en dos, a sangre. Izquierda: el problema, con «a la serena»
 * de marca de agua. Derecha: la misma montaña un rato después (velo Hora blava)
 * con la tarjeta que lleva al mapa.
 */
export function ALaSerena() {
  const condiciones = estado("condiciones")

  return (
    <section
      id="normas"
      aria-labelledby="normas-titulo"
      className="grid w-full md:min-h-[720px] md:grid-cols-2"
    >
      {/* ── Mitad izquierda: texto ── */}
      <div className="relative isolate flex items-center justify-center overflow-hidden bg-background px-4 py-20 md:px-8 md:py-24">
        <p
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-1/2 -z-10 -translate-y-1/2 text-center font-serif text-[14vw] leading-none whitespace-nowrap text-foreground/5 italic"
        >
          a la serena
        </p>

        <Destello className="absolute top-6 left-6" />
        <Destello className="absolute top-6 right-6" />
        <Destello className="absolute bottom-6 left-6" />
        <Destello className="absolute right-6 bottom-6" />

        <div className="w-full max-w-[420px] text-center">
          <p className="text-sm font-semibold tracking-[0.08em] uppercase">
            De 20:00 a 08:00
          </p>
          <h2
            id="normas-titulo"
            className="mt-4 text-[22px] leading-snug font-semibold tracking-[0.04em] text-balance uppercase"
          >
            Cada parque tiene sus normas. Y casi nadie las encuentra.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground">
            Serena reúne en un solo mapa el estado legal de cada zona del
            Pirineo catalán, con sus condiciones y la fuente oficial.
          </p>

          <div className="mt-10 grid grid-cols-2 gap-6 text-left">
            <Cifra
              valor="17.847"
              texto="actuaciones de los Agents Rurals en verano de 2025"
            />
            <Cifra valor="3 de 3" texto="entrevistados sin una fuente fiable" />
          </div>
        </div>
      </div>

      {/* ── Mitad derecha: foto en la hora azul + tarjeta al mapa ── */}
      <div className="relative isolate flex items-center justify-center overflow-hidden px-2 py-16 md:px-8 md:py-24">
        <Image
          src={fondo}
          alt=""
          fill
          loading="lazy"
          sizes="(min-width: 768px) 50vw, 100vw"
          className="-z-20 object-cover object-[30%_center]"
        />
        <div aria-hidden className="absolute inset-0 -z-10 bg-hora-blava/45" />

        <Link
          href={MAPA}
          className="group block w-full max-w-[420px] rounded-[4px] bg-card p-6 text-card-foreground shadow-[0_2px_8px_rgb(16_21_31/0.12),0_12px_32px_rgb(16_21_31/0.16)] transition-[translate,box-shadow] duration-200 hover:-translate-y-1 hover:shadow-[0_4px_12px_rgb(16_21_31/0.16),0_20px_48px_rgb(16_21_31/0.24)] motion-reduce:transition-none motion-reduce:hover:translate-y-0"
        >
          {/* Fila superior: zona · ✦ · verificación */}
          <div className="grid grid-cols-[1fr_auto_1fr] items-start gap-3 text-xs leading-snug">
            <div>
              <p className="font-semibold">Capçaleres del Ter i del Freser</p>
              <p className="mt-0.5 inline-flex items-center gap-1">
                <condiciones.Icon aria-hidden className={cn("size-3", condiciones.text)} />
                {condiciones.label}
              </p>
            </div>
            <Destello className="pt-0.5 text-sm" />
            <div className="text-right">
              <p className="font-semibold">Verificado</p>
              <p className="mt-0.5">20/10/2026</p>
            </div>
          </div>

          {/* Ventana en arco: placeholder hasta tener /images/mapa-preview.webp */}
          <div
            role="img"
            aria-label="Vista previa del mapa"
            className="mx-auto mt-5 flex aspect-[320/360] w-full max-w-[320px] items-center justify-center rounded-t-full bg-[#d9d9d9]"
          >
            <span className="rounded bg-white px-2 py-1 text-xs text-nit">
              [Vista previa del mapa]
            </span>
          </div>

          <h3 className="mt-5 text-center text-[32px] leading-tight font-semibold tracking-tight">
            Explora el{" "}
            <span className="font-serif font-normal tracking-normal italic">mapa</span>
          </h3>

          <ul
            aria-label="Leyenda de estados legales"
            className="mt-3 flex flex-wrap justify-center gap-x-3 gap-y-1.5 text-xs"
          >
            {estados.map(({ slug, label, Icon, dot }) => (
              <li key={slug} className="inline-flex items-center gap-1">
                <span aria-hidden className={cn("size-2 rounded-full", dot)} />
                <Icon aria-hidden className="size-3" />
                {label}
              </li>
            ))}
          </ul>
        </Link>
      </div>
    </section>
  )
}
