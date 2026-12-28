import type { LegalState } from "@/lib/dictionaries"

/**
 * Spot del hero. De momento estático; luego saldrá de la base de datos y
 * rotará (foto, nombre, estado, chinchetas y hora real de la puesta de sol,
 * calculada con suncalc).
 */
export type HeroSpot = {
  slug: string
  name: string
  area: string
  shortArea: string
  state: LegalState
  /** metros */
  minAltitude: number
  hours: string
  nights: number
  /** AAAA-MM-DD */
  verifiedAt: string
  /** Hora del hero: tarde (modo claro) y noche (modo oscuro) */
  clock: { day: string; night: string }
  /**
   * Chinchetas: x / y en % de la foto (el punto se apoya en la ladera, un poco
   * por debajo de la arista; nunca encima de la cumbre). Medidas sobre la cresta.
   */
  pins: { state: LegalState; x: number; y: number }[]
}

export const heroSpot: HeroSpot = {
  slug: "estany-de-sant-maurici",
  name: "Estany de Sant Maurici",
  area: "Parc Nacional d'Aigüestortes",
  shortArea: "Aigüestortes",
  state: "cond",
  minAltitude: 2000,
  hours: "20:00 – 8:00",
  nights: 1,
  verifiedAt: "2026-11-03",
  clock: { day: "20:12", night: "20:47" },
  pins: [
    { state: "ok", x: 27, y: 41 }, // ladera del pico izquierdo
    { state: "cond", x: 76, y: 41 }, // ladera del pico derecho
    { state: "no", x: 91.5, y: 52 }, // hombro bajo de la derecha
  ],
}
