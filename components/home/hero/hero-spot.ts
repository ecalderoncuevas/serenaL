import type { LegalState } from "@/lib/dictionaries"

/**
 * Zonas del hero. De momento estáticas; luego saldrán de la base de datos y
 * rotarán (foto, zonas, chinchetas y hora real de la puesta de sol, calculada
 * con suncalc).
 */
export type HeroSpotData = {
  /** Sin slug, «Ver en el mapa» abre el mapa sin ninguna zona seleccionada */
  slug?: string
  /** Sin nombre, se muestra «Zona de ejemplo» (pin.sample del diccionario) */
  name?: string
  area?: string
  state: LegalState
  /** metros */
  minAltitude?: number
  hours?: string
  nights?: number
  /** AAAA-MM-DD */
  verifiedAt: string
  /**
   * Ficha de relleno, sin lugar real detrás: no se atribuye ninguna norma a
   * un sitio que exista. Sustituir por zonas verificadas.
   */
  sample?: boolean
}

export type HeroPin = {
  spot: HeroSpotData
  /**
   * Punto de la chincheta, en % de la foto: se apoya en la ladera, un poco
   * por debajo de la arista y nunca encima de la cumbre. Medido sobre la cresta.
   */
  x: number
  y: number
  /**
   * Hacia dónde se abre la mini ficha: «start» crece hacia la derecha (chinchetas
   * de la izquierda), «end» hacia la izquierda (las de la derecha), para que no
   * se salga de la pantalla.
   */
  align: "start" | "end"
}

export type HeroScene = {
  /** Hora del hero: tarde (modo claro) y noche (modo oscuro) */
  clock: { day: string; night: string }
  /** Móvil: ninguna. Tablet: las dos primeras. Escritorio ancho: todas. */
  pins: HeroPin[]
}

export const heroScene: HeroScene = {
  clock: { day: "20:12", night: "20:47" },
  pins: [
    // Ladera del pico izquierdo
    {
      x: 27,
      y: 41,
      align: "start",
      spot: {
        sample: true,
        state: "ok",
        minAltitude: 1600,
        hours: "19:00 – 9:00",
        nights: 1,
        verifiedAt: "2026-11-03",
      },
    },
    // Ladera del pico derecho
    {
      x: 76,
      y: 41,
      align: "end",
      spot: {
        slug: "estany-de-sant-maurici",
        name: "Estany de Sant Maurici",
        area: "Parc Nacional d'Aigüestortes",
        state: "cond",
        minAltitude: 2000,
        hours: "20:00 – 8:00",
        nights: 1,
        verifiedAt: "2026-11-03",
      },
    },
    // Hombro bajo de la derecha
    {
      x: 91.5,
      y: 52,
      align: "end",
      spot: { sample: true, state: "no", verifiedAt: "2026-11-03" },
    },
  ],
}
