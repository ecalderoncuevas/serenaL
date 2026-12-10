/** Enlaces y destinos compartidos por la cabecera, el panel y el hero. */

export const MAPA_HREF = "/mapa"

/** id de la barra de búsqueda (destino de «Desliza»). */
export const BUSCADOR_ID = "buscar-mapa"

/** Rutas con «/» delante para que funcionen también desde /mapa. */
export const enlaces = [
  { href: "/mapa", label: "Mapa" },
  { href: "/#funcionalidades", label: "Zonas guardadas" },
  { href: "/#preguntas", label: "Guías y FAQ" },
]

export const idiomas = [
  { code: "ca", nombre: "Català", actual: false },
  { code: "es", nombre: "Español", actual: true }, // idioma del contenido
  { code: "en", nombre: "English", actual: false },
]
