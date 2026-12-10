/** Enlaces y destinos compartidos por la cabecera, el panel y el hero. */

/**
 * Todos los destinos existen en la home: «Explorar el mapa» y «Mapa» llevan a
 * los estados legales; el resto, a la explicación de qué es Serena.
 */
export const MAPA_HREF = "#estados"

export const enlaces = [
  { href: "#estados", label: "Mapa" },
  { href: "#que-es", label: "Zonas guardadas" },
  { href: "#que-es", label: "Guías y FAQ" },
]

export const idiomas = [
  { code: "ca", nombre: "Català", actual: false },
  { code: "es", nombre: "Español", actual: true }, // idioma del contenido
  { code: "en", nombre: "English", actual: false },
]
