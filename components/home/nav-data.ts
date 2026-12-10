/** Enlaces y destinos compartidos por la cabecera, el panel y el hero. */

/** «Explorar el mapa» lleva al buscador de la sección final (el mapa está en preparación). */
export const MAPA_HREF = "#explorar"

export const enlaces = [
  { href: "#explorar", label: "Mapa" },
  { href: "#funcionalidades", label: "Zonas guardadas" },
  { href: "#preguntas", label: "Guías y FAQ" },
]

export const idiomas = [
  { code: "ca", nombre: "Català", actual: false },
  { code: "es", nombre: "Español", actual: true }, // idioma del contenido
  { code: "en", nombre: "English", actual: false },
]
