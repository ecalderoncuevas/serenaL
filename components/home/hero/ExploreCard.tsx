import { ArrowRightIcon } from "lucide-react"

import { localePath, type Locale } from "@/lib/i18n"
import { cn } from "@/lib/utils"

/**
 * Tarjeta «Explora el mapa»: la única acción del hero. Un único enlace al mapa.
 *
 * Marco de superficie con borde fino → un bloque rosa alpenglow (igual en los
 * dos modos) con curvas de nivel muy suaves → «Explora / el mapa» en Telegraf
 * Ultrabold, en minúsculas, y un círculo tinta con la flecha, del mismo alto
 * que el texto.
 *
 * Jerarquía del hero: SERENA > eslogan > esta tarjeta > eyebrow y sello. El
 * tamaño del texto va siempre por debajo del eslogan (ver Hero.tsx).
 *
 * Alto del texto: con line-height .9 y las métricas fijadas en app/fonts.ts, de
 * lo alto de las ascendentes («l», 0,7 em) a la base de la segunda línea hay
 * 1,6 em: es el alto del círculo. Se recortan 0,0825 em arriba y 0,1175 em
 * abajo; la «p» de «mapa» cuelga en el relleno inferior.
 */
export function ExploreCard({
  lang,
  label,
  className,
}: {
  lang: Locale
  label: string
  className?: string
}) {
  // «Explora el mapa» → «Explora» / «el mapa»
  const [primera, ...resto] = label.split(" ")

  return (
    <a
      href={localePath(lang, "/mapa")}
      className={cn(
        "group block shrink-0 rounded-[28px] border border-border bg-surface p-1.5",
        className
      )}
    >
      <span className="relative block overflow-hidden rounded-[22px] bg-accent text-on-accent transition-colors duration-300 group-hover:bg-accent-hover group-active:bg-accent-active">
        <Contours />

        <span className="relative flex items-center justify-between gap-5 p-4 text-[clamp(2rem,1.45rem+1.9vw,3rem)]">
          <span className="-mt-[0.0825em] -mb-[0.1175em] leading-[0.9] font-extrabold tracking-[-0.015em] whitespace-nowrap">
            <span className="block">{primera} </span>
            <span className="block">{resto.join(" ")}</span>
          </span>

          <span
            aria-hidden
            className="inline-flex size-[1.6em] shrink-0 items-center justify-center rounded-full bg-on-accent text-accent"
          >
            <ArrowRightIcon
              strokeWidth={2.25}
              className="size-[0.90em] transition-transform duration-300 ease-out group-hover:translate-x-[0.08em] motion-reduce:transition-none motion-reduce:group-hover:translate-x-0"
            />
          </span>
        </span>
      </span>
    </a>
  )
}

/**
 * Curvas de nivel finas en un rosa algo más oscuro, como grabadas en el papel.
 * Al pasar el ratón se desplazan muy despacio («el mapa se mueve debajo»).
 * Con «reducir movimiento», quietas.
 */
function Contours() {
  return (
    <svg
      aria-hidden
      focusable="false"
      viewBox="0 0 640 200"
      preserveAspectRatio="xMidYMid slice"
      fill="none"
      strokeWidth="1.25"
      className="absolute inset-y-0 -left-[6%] h-full w-[112%] text-accent-active opacity-60 transition-transform duration-[2400ms] ease-out group-hover:-translate-x-[4%] motion-reduce:transition-none motion-reduce:group-hover:translate-x-0"
      style={{ stroke: "currentColor" }}
    >
      {/* Cima a la derecha: curvas cerradas una dentro de otra */}
      <path d="M470 98c0-26 30-44 64-42s58 22 56 46-30 40-62 38-58-16-58-42Z" />
      <path d="M442 100c0-40 44-66 94-64s86 34 84 70-46 60-94 58-84-24-84-64Z" />
      <path d="M414 102c-2-54 58-90 124-88s116 46 112 96-62 82-126 80-108-34-110-88Z" />
      <path d="M386 104c-4-68 72-114 154-112s146 60 140 124" />
      {/* Ladera: líneas abiertas que cruzan la tarjeta */}
      <path d="M-20 60c80-22 150 8 230-6s150-48 210-40" />
      <path d="M-20 96c90-20 160 10 240-2s130-34 160-30" />
      <path d="M-20 134c100-18 170 12 250 0s110-20 150-14" />
      <path d="M-20 172c110-14 180 14 260 4s140-8 220 6 140 6 200-6" />
      <path d="M-20 210c120-14 200 10 280 0s160 0 240 8 120 0 160-8" />
    </svg>
  )
}
