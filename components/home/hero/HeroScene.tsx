import type { Dictionary } from "@/lib/dictionaries"
import { localePath, type Locale } from "@/lib/i18n"

import type { HeroSpot } from "./hero-spot"
import { HeroClock } from "./HeroClock"
import { HeroPins } from "./HeroPins"

/**
 * Escena del hero, de atrás hacia delante:
 *   z-0  cielo
 *   z-1  SERENA (texto real; es el logo y enlaza a inicio)
 *   z-2  cresta: tapa la parte baja de SERENA
 *   z-3  scrim (legibilidad)
 *   z-4  hora y chinchetas
 *
 * Placeholder hasta que esté la foto: cielo en degradado y relieves en SVG
 * con los colores del modo. Con la foto definitiva, el cielo pasa a ser el
 * póster (<Image preload>) y la cresta, la misma foto recortada con
 * transparencia; las dos dentro de .hero-stage con object-fit: cover.
 *
 * Escritorio: ocupa todo el hero. Tablet: el alto que deja libre el
 * contenido (~55–62 %). Móvil: hasta 470 px, menos en pantallas bajas para
 * que H1, buscador y CTA queden por encima del pliegue.
 */
export function HeroScene({
  lang,
  t,
  spot,
}: {
  lang: Locale
  t: Dictionary
  spot: HeroSpot
}) {
  return (
    <div className="hero-media relative isolate h-[clamp(300px,50svh,470px)] sm:h-auto sm:min-h-[50svh] sm:flex-1 lg:absolute lg:inset-0 lg:min-h-0">
      <div aria-hidden className="hero-stage hero-sky" />

      <a
        href={localePath(lang)}
        aria-label={t.hero.home}
        translate="no"
        className="hero-word z-1 font-sans"
      >
        SERENA
      </a>

      <div aria-hidden className="hero-stage pointer-events-none z-2">
        <Ridge />
      </div>

      <div aria-hidden className="hero-scrim pointer-events-none absolute inset-0 z-3" />

      <div className="hero-stage pointer-events-none z-4">
        <HeroClock label={t.hero.sunset} clock={spot.clock} />
        <HeroPins pins={spot.pins} states={t.states} />
      </div>
    </div>
  )
}

/**
 * Relieves del mockup (escena de 1440 × 900): dos cumbres con un collado en
 * el centro para la hora, caras iluminadas por el alpenglow y en sombra, y
 * dos bandas de colinas que funden con el fondo.
 */
function Ridge() {
  return (
    <svg
      viewBox="0 0 1440 900"
      preserveAspectRatio="none"
      className="absolute inset-0 size-full"
      focusable="false"
    >
      <defs>
        <linearGradient id="ridge-mount" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0.25" style={{ stopColor: "var(--scene-mount-top)" }} />
          <stop offset="1" style={{ stopColor: "var(--scene-mount-bottom)" }} />
        </linearGradient>
        <linearGradient id="ridge-hills" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" style={{ stopColor: "var(--scene-hills-top)" }} />
          <stop offset="1" style={{ stopColor: "var(--scene-hills-bottom)" }} />
        </linearGradient>
        <linearGradient id="ridge-ground" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" style={{ stopColor: "var(--scene-hills-bottom)" }} />
          <stop offset="0.6" style={{ stopColor: "var(--color-bg)" }} />
        </linearGradient>
      </defs>

      {/* Cresta lejana a la derecha */}
      <path d="M1268 503 L1296 430 L1440 410 L1440 503 Z" style={{ fill: "var(--scene-far)" }} />

      {/* Macizo: hombro izquierdo, cumbre, collado (720, 448), cumbre, cresta */}
      <path
        d="M0 575 L70 552 L200 494 L330 388 L447 252 L505 296 L562 280 L676 422 L720 448 L778 414 L893 243 L950 290 L1007 270 L1080 358 L1296 430 L1440 410 L1440 660 L0 660 Z"
        style={{ fill: "url(#ridge-mount)" }}
      />

      {/* Caras al alpenglow */}
      <path d="M318 432 L447 252 L404 450 Z" style={{ fill: "var(--scene-lit)" }} />
      <path d="M793 438 L893 243 L866 450 Z" style={{ fill: "var(--scene-lit)" }} />
      <path d="M1007 270 L1080 358 L1050 450 L982 400 Z" style={{ fill: "var(--scene-lit)" }} />

      {/* Caras en sombra */}
      <path
        d="M447 252 L505 296 L562 280 L576 405 L475 432 Z"
        style={{ fill: "var(--scene-shade)" }}
      />
      <path
        d="M893 243 L950 290 L1007 270 L980 415 L907 432 Z"
        style={{ fill: "var(--scene-shade)" }}
      />

      {/* Colinas */}
      <path
        d="M0 598 L145 556 L420 600 L632 594 L805 628 L1050 594 L1440 558 L1440 900 L0 900 Z"
        style={{ fill: "url(#ridge-hills)" }}
      />
      <path
        d="M0 722 L250 710 L500 724 L720 738 L1000 712 L1440 704 L1440 900 L0 900 Z"
        style={{ fill: "url(#ridge-ground)" }}
      />
    </svg>
  )
}
