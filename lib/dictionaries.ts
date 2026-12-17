import type { Locale } from "./i18n"

/**
 * Textos de la web en CA · ES · EN. Los usan las páginas, la versión Markdown
 * (proxy.ts), llms.txt y los datos estructurados, para que todos digan
 * exactamente lo mismo. Tono: seco e informativo.
 */

export type LegalState = "ok" | "cond" | "auth" | "no" | "nd"
export const legalStates: LegalState[] = ["ok", "cond", "auth", "no", "nd"]

const es = {
  meta: {
    title: "Serena · Dónde hacer vivac en el Pirineo sin saltarte la ley",
    description:
      "Mapa legal de vivac del Pirineo catalán: dónde se puede hacer vivac, plantar la tienda o dormir en refugio, con el estado legal de cada zona, sus condiciones y la fuente oficial.",
  },
  nav: {
    label: "Principal",
    map: "Mapa",
    saved: "Zonas guardadas",
    guides: "Guías y FAQ",
    menu: "Menú",
    openMenu: "Abrir el menú",
    closeMenu: "Cerrar el menú",
    language: "Idioma",
  },
  hero: {
    home: "Serena, inicio",
    eyebrow: "Vivac, tienda y refugios · Pirineo catalán",
    sloganStart: "La montaña tiene",
    sloganEm: "normas.",
    subtitle:
      "Zonas de vivac, tienda y refugios del Pirineo catalán con su estado legal, sus condiciones y la fuente oficial.",
    search: "Busca un pueblo, refugio o zona",
    cta: "Explorar el mapa",
    trustStrong: "Fuentes oficiales",
    trustRest: "Fecha de revisión en cada zona",
    sunset: "Puesta de sol",
  },
  spot: {
    tab: "FICHA",
    altitude: "Altitud mínima",
    hours: "Horario",
    nights: "Noches",
    verified: "Verificado",
    more: "Ver ficha completa en el mapa",
    close: "Cerrar la ficha",
  },
  states: {
    ok: { label: "Permitido", meaning: "Puedes dormir aquí sin pedir permiso." },
    cond: {
      label: "Con condiciones",
      meaning: "Se permite si cumples unas normas: altitud, horario o noches.",
    },
    auth: { label: "Con autorización", meaning: "Hay que pedir permiso antes al espacio natural." },
    no: {
      label: "Prohibido",
      meaning: "No se puede pernoctar fuera de refugios o zonas habilitadas.",
    },
    nd: { label: "Sin datos", meaning: "Aún no tenemos verificada la norma de esta zona." },
  },
  about: {
    title: "Qué es",
    whatIs:
      "Serena es un mapa legal de vivac para el Pirineo catalán. Reúne en un solo sitio la normativa de pernocta de los parques y espacios naturales, que hoy está repartida entre webs y PDF distintos, y la resume en un estado claro para cada zona, con sus condiciones y un enlace a la fuente oficial.",
    forWho:
      "Está pensada para quien duerme en la montaña —vivac, tienda o refugio— y quiere saber antes de salir si puede dormir donde ha pensado, y en qué condiciones.",
    notice: "Información orientativa: manda siempre la norma oficial del espacio natural.",
    statesTitle: "Los cinco estados legales",
  },
  map: {
    title: "El mapa está en preparación",
    body: "Pronto podrás ver aquí cada zona del Pirineo catalán con su estado legal, sus condiciones y la fuente oficial.",
    searched: "Has buscado",
    back: "Volver al inicio",
  },
  /** Términos de producto: en meta keywords y JSON-LD, y todos aparecen en la página. */
  keywords: [
    "mapa legal de vivac",
    "vivac",
    "Pirineo catalán",
    "normativa de pernocta",
    "refugios",
  ],
  area: "Pirineo catalán",
}

export type Dictionary = typeof es

const ca: Dictionary = {
  meta: {
    title: "Serena · On fer vivac al Pirineu sense saltar-te la llei",
    description:
      "Mapa legal de vivac del Pirineu català: on es pot fer vivac, plantar la tenda o dormir en refugi, amb l'estat legal de cada zona, les seves condicions i la font oficial.",
  },
  nav: {
    label: "Principal",
    map: "Mapa",
    saved: "Zones desades",
    guides: "Guies i FAQ",
    menu: "Menú",
    openMenu: "Obre el menú",
    closeMenu: "Tanca el menú",
    language: "Idioma",
  },
  hero: {
    home: "Serena, inici",
    eyebrow: "Vivac, tenda i refugis · Pirineu català",
    sloganStart: "La muntanya té",
    sloganEm: "normes.",
    subtitle:
      "Zones de vivac, tenda i refugis del Pirineu català amb el seu estat legal, les condicions i la font oficial.",
    search: "Cerca un poble, refugi o zona",
    cta: "Explora el mapa",
    trustStrong: "Fonts oficials",
    trustRest: "Data de revisió a cada zona",
    sunset: "Posta de sol",
  },
  spot: {
    tab: "FITXA",
    altitude: "Altitud mínima",
    hours: "Horari",
    nights: "Nits",
    verified: "Verificat",
    more: "Veure la fitxa completa al mapa",
    close: "Tanca la fitxa",
  },
  states: {
    ok: { label: "Permès", meaning: "Pots dormir aquí sense demanar permís." },
    cond: {
      label: "Amb condicions",
      meaning: "Es permet si compleixes unes normes: altitud, horari o nits.",
    },
    auth: { label: "Amb autorització", meaning: "Cal demanar permís abans a l'espai natural." },
    no: {
      label: "Prohibit",
      meaning: "No es pot pernoctar fora de refugis o zones habilitades.",
    },
    nd: { label: "Sense dades", meaning: "Encara no tenim verificada la norma d'aquesta zona." },
  },
  about: {
    title: "Què és",
    whatIs:
      "Serena és un mapa legal de vivac per al Pirineu català. Reuneix en un sol lloc la normativa de pernocta dels parcs i espais naturals, que avui està repartida entre webs i PDF diferents, i la resumeix en un estat clar per a cada zona, amb les seves condicions i un enllaç a la font oficial.",
    forWho:
      "Està pensada per a qui dorm a la muntanya —vivac, tenda o refugi— i vol saber abans de sortir si pot dormir on ha pensat, i en quines condicions.",
    notice: "Informació orientativa: mana sempre la norma oficial de l'espai natural.",
    statesTitle: "Els cinc estats legals",
  },
  map: {
    title: "El mapa està en preparació",
    body: "Aviat hi podràs veure cada zona del Pirineu català amb el seu estat legal, les condicions i la font oficial.",
    searched: "Has cercat",
    back: "Torna a l'inici",
  },
  keywords: [
    "mapa legal de vivac",
    "vivac",
    "Pirineu català",
    "normativa de pernocta",
    "refugis",
  ],
  area: "Pirineu català",
}

const en: Dictionary = {
  meta: {
    title: "Serena · Where to bivouac in the Pyrenees without breaking the law",
    description:
      "Legal bivouac map of the Catalan Pyrenees: where you can bivouac, pitch a tent or sleep in a hut, with each area's legal status, its conditions and the official source.",
  },
  nav: {
    label: "Main",
    map: "Map",
    saved: "Saved spots",
    guides: "Guides & FAQ",
    menu: "Menu",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    language: "Language",
  },
  hero: {
    home: "Serena, home",
    eyebrow: "Bivouac, tent and huts · Catalan Pyrenees",
    sloganStart: "The mountain has",
    sloganEm: "rules.",
    subtitle:
      "Bivouac, tent and hut spots in the Catalan Pyrenees with their legal status, conditions and official source.",
    search: "Search a village, hut or area",
    cta: "Explore the map",
    trustStrong: "Official sources",
    trustRest: "Review date on every spot",
    sunset: "Sunset",
  },
  spot: {
    tab: "DETAILS",
    altitude: "Minimum altitude",
    hours: "Hours",
    nights: "Nights",
    verified: "Verified",
    more: "See full details on the map",
    close: "Close details",
  },
  states: {
    ok: { label: "Allowed", meaning: "You can sleep here without asking for permission." },
    cond: {
      label: "With conditions",
      meaning: "Allowed if you follow some rules: altitude, hours or number of nights.",
    },
    auth: {
      label: "Permit required",
      meaning: "You must ask the protected area for permission beforehand.",
    },
    no: {
      label: "Prohibited",
      meaning: "Overnight stays are not allowed outside huts or designated areas.",
    },
    nd: { label: "No data", meaning: "We have not yet verified the rules for this area." },
  },
  about: {
    title: "What is",
    whatIs:
      "Serena is a legal bivouac map for the Catalan Pyrenees. It gathers in one place the overnight-stay rules of the parks and protected areas, which today are scattered across different websites and PDFs, and sums them up as a clear status for each area, with its conditions and a link to the official source.",
    forWho:
      "It is made for people who sleep in the mountains —bivouac, tent or hut— and want to know before setting off whether they can sleep where they planned, and under what conditions.",
    notice: "Guidance only: the official rules of the protected area always prevail.",
    statesTitle: "The five legal statuses",
  },
  map: {
    title: "The map is on its way",
    body: "Soon you will see every area of the Catalan Pyrenees here with its legal status, conditions and official source.",
    searched: "You searched for",
    back: "Back to home",
  },
  keywords: ["legal bivouac map", "bivouac", "Catalan Pyrenees", "overnight-stay rules", "huts"],
  area: "Catalan Pyrenees",
}

const dictionaries: Record<Locale, Dictionary> = { ca, es, en }

export const getDictionary = (lang: Locale) => dictionaries[lang]
