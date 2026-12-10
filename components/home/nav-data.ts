/** Enlaces y destinos compartidos por la cabecera, el panel y el hero. */

export const MAPA_HREF = "/mapa"

/** id de la barra de búsqueda (destino de «Desliza»). */
export const BUSCADOR_ID = "buscar-mapa"

export const enlaces = [
  { href: "/mapa", label: "Mapa" },
  { href: "#", label: "Zonas guardadas" },
  { href: "#", label: "Guías y FAQ" },
]

export const idiomas = [
  { code: "ca", actual: false },
  { code: "es", actual: true }, // idioma del contenido
  { code: "en", actual: false },
]
