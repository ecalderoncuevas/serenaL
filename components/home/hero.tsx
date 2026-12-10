import { existsSync } from "node:fs"
import path from "node:path"

import { ArrowRightIcon } from "lucide-react"
import Image from "next/image"

import { cn } from "@/lib/utils"

import { propuestaDeValor } from "./contenido"
import { MapCard } from "./hero-parts"
import { MAPA_HREF } from "./nav-data"

/**
 * Fotos del hero. La versión sin cielo es opcional: si está en /public/images
 * va por delante de la palabra gigante y la cresta tapa la base de las letras.
 * Se comprueba al compilar.
 */
function fotos() {
  const hay = (archivo: string) =>
    existsSync(path.join(process.cwd(), "public", "images", archivo))

  return {
    base: hay("Background_Home.webp")
      ? "/images/Background_Home.webp"
      : "/images/Background_Home.jpg",
    recorte: hay("Background_Home_sin_cielo.webp")
      ? "/images/Background_Home_sin_cielo.webp"
      : null,
  }
}

/**
 * Foto a sangre en la tarjeta; la base y el recorte comparten clases para
 * encajar al píxel. Sin fundido de entrada: la foto y el titular son el LCP y
 * tienen que pintarse visibles desde el primer momento.
 */
const claseFoto = "object-cover object-center"

/**
 * Hero con la estructura de Discver: foto en una tarjeta redondeada, SERENA
 * gigante arriba, titular y botón abajo a la izquierda, y fila inferior con
 * confianza · tarjeta del mapa.
 *
 * Alto: pantalla − cabecera (72) − margen inferior (16), con el mismo margen
 * de 16 px alrededor de la tarjeta.
 */
export function Hero() {
  const { base, recorte } = fotos()

  return (
    <section id="inicio" aria-labelledby="titulo-hero" className="px-3 md:px-4">
      <div
        className={cn(
          "relative isolate h-[78svh] min-h-[520px] overflow-hidden rounded-2xl bg-nit md:h-[max(640px,calc(100svh_-_5.5rem))] md:rounded-3xl",
          "[container-type:size] [--word-inset:1rem] md:[--word-inset:2rem]",
          // SERENA casi a todo el ancho, pero sin pasar del ~32 % del alto
          "[--word-size:min(calc((100cqw_-_2_*_var(--word-inset))_/_3.85),40cqh)]"
        )}
      >
        <Image
          src={base}
          alt="Cresta del Pirineo al atardecer con niebla en el valle"
          fill
          preload
          sizes="100vw"
          className={claseFoto}
        />

        {/* Palabra gigante: decorativa, el título de verdad es el h1 */}
        <p
          aria-hidden
          className="absolute inset-x-(--word-inset) top-(--word-inset) text-center text-(length:--word-size) leading-[0.8] font-bold tracking-[-0.02em] whitespace-nowrap text-white uppercase"
        >
          Serena
        </p>

        {/* Con el recorte, la cresta queda por delante de la base de las letras */}
        {recorte && (
          <Image
            src={recorte}
            alt=""
            fill
            preload
            sizes="100vw"
            className={cn(claseFoto, "pointer-events-none")}
          />
        )}

        {/* Velos de legibilidad: 20 % arriba y 40 % abajo */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_bottom,rgb(16_21_31/0.2),transparent_30%),linear-gradient(to_top,rgb(16_21_31/0.4),transparent_40%)]"
        />

        {/* Abajo a la izquierda: titular y botón */}
        <div className="absolute right-8 bottom-8 left-8 md:right-auto md:bottom-[104px] md:left-12">
          <h1
            id="titulo-hero"
            className="text-[2rem] leading-[1.05] font-bold tracking-normal whitespace-nowrap text-white [text-shadow:0_1px_16px_rgb(16_21_31/0.35)] md:text-[clamp(2.25rem,3.9vw,3.5rem)]"
          >
            <span className="block">Dónde hacer vivac</span>
            <span className="block">en el Pirineo</span>
            <span className="block">
              <span className="font-serif text-[1.1em] font-normal text-alpenglow italic">
                sin
              </span>{" "}
              saltarte la ley
            </span>
          </h1>

          {/* Propuesta de valor */}
          <p className="mt-4 max-w-[30rem] text-base leading-relaxed text-white/90 [text-shadow:0_1px_12px_rgb(16_21_31/0.4)] md:text-lg">
            {propuestaDeValor}
          </p>

          <a
            href={MAPA_HREF}
            className="group mt-6 inline-flex md:mt-8 h-12 items-center gap-3 rounded-full bg-white pr-5 pl-1.5 text-sm font-semibold tracking-[0.04em] text-nit uppercase"
          >
            <span className="inline-flex size-9 items-center justify-center rounded-full bg-nit text-white transition-colors group-hover:bg-alpenglow group-hover:text-nit">
              <ArrowRightIcon
                aria-hidden
                className="size-4 transition-transform group-hover:translate-x-1 motion-reduce:transition-none"
              />
            </span>
            Explorar el mapa
          </a>
        </div>

        {/* Fila inferior: confianza · tarjeta del mapa */}
        <p className="absolute bottom-6 left-12 hidden text-[13px] text-white/85 md:block">
          ✓ Información basada en fuentes oficiales
        </p>
        <MapCard
          variante="foto"
          // 300 px si la tarjeta del hero tiene alto de sobra; si no, 240 para no pisar el panel
          className="absolute right-6 bottom-6 hidden w-[240px] lg:block [@container(min-height:720px)]:w-[300px]"
        />
      </div>
    </section>
  )
}
