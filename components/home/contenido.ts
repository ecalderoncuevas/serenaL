import {
  BookmarkIcon,
  FileCheckIcon,
  MapIcon,
  SearchIcon,
  WifiOffIcon,
} from "lucide-react"

/**
 * Textos de la Home. Viven aquí para que la página y el JSON-LD (FAQPage)
 * usen exactamente el mismo contenido.
 */

export const propuestaDeValor =
  "Vivac, tienda y refugios del Pirineo catalán con su estado legal, sus condiciones y la fuente oficial."

/** Qué significa cada estado legal (misma frase en el mapa y en las fichas). */
export const significadoEstados: Record<string, string> = {
  permitido: "Puedes dormir aquí sin pedir permiso.",
  condiciones: "Se permite si cumples unas normas: altitud, horario o noches.",
  autorizacion: "Hay que pedir permiso antes al espacio natural.",
  prohibido: "No se puede pernoctar fuera de refugios o zonas habilitadas.",
  "sin-datos": "Aún no tenemos verificada la norma de esta zona.",
}

export const funcionalidades = [
  {
    Icon: MapIcon,
    titulo: "Un mapa con el estado legal de cada zona",
    texto:
      "Cada zona del Pirineo catalán aparece con su estado: permitido, con condiciones, con autorización, prohibido o sin datos. Siempre con símbolo y texto, no solo con color.",
  },
  {
    Icon: FileCheckIcon,
    titulo: "Fichas con condiciones y fuente oficial",
    texto:
      "Altitud mínima, horario, número de noches o a quién pedir permiso. Cada ficha enlaza la norma oficial y muestra la fecha de la última revisión.",
  },
  {
    Icon: SearchIcon,
    titulo: "Busca por pueblo, refugio o zona",
    texto:
      "Escribe dónde quieres dormir y filtra por estado legal y por tipo de pernocta: vivac, tienda o refugio.",
  },
  {
    Icon: BookmarkIcon,
    titulo: "Zonas guardadas",
    texto:
      "Guarda las zonas de tu ruta para tenerlas a mano al planificar la salida y compararlas entre sí.",
  },
  {
    Icon: WifiOffIcon,
    titulo: "Sin cobertura, también",
    texto:
      "Las zonas guardadas se pueden consultar sin conexión, justo donde más falta hace: en la montaña.",
  },
]

/** Antes y con Serena: el beneficio contado como cambio. */
export const antesYDespues = [
  {
    antes: "Buscar la norma de cada parque en webs y PDF distintos.",
    despues: "Un solo mapa con todas las zonas y su estado legal.",
  },
  {
    antes: "Leer normativa para adivinar si tu sitio está dentro o fuera.",
    despues: "El estado de la zona de un vistazo, con sus condiciones.",
  },
  {
    antes: "No saber si la información sigue vigente.",
    despues: "La fuente oficial enlazada y la fecha de revisión en cada ficha.",
  },
  {
    antes: "Quedarte sin datos justo cuando necesitas comprobarlo.",
    despues: "Tus zonas guardadas disponibles sin cobertura.",
  },
]

export const beneficios = [
  {
    cifra: "1",
    titulo: "Duerme tranquilo",
    texto: "Sabes antes de salir si puedes dormir donde has pensado, y en qué condiciones.",
  },
  {
    cifra: "2",
    titulo: "Ahorra tiempo",
    texto: "Lo que antes era una tarde leyendo normativa, ahora es una consulta en el mapa.",
  },
  {
    cifra: "3",
    titulo: "Cuida la montaña",
    texto: "Las normas protegen fauna, flora y espacios frágiles. Cumplirlas es más fácil si las conoces.",
  },
]

export const preguntas = [
  {
    pregunta: "¿Qué diferencia hay entre vivac y acampada?",
    respuesta:
      "El vivac es dormir al raso o con un refugio mínimo, normalmente de la puesta a la salida del sol, sin montar tienda. La acampada implica plantar una tienda. Muchas normas tratan los dos casos de forma distinta, por eso Serena los separa.",
  },
  {
    pregunta: "¿De dónde sale la información?",
    respuesta:
      "De la normativa publicada por las administraciones y los espacios naturales protegidos. Cada ficha enlaza su fuente oficial y muestra la fecha en que se revisó por última vez.",
  },
  {
    pregunta: "¿Serena sustituye a la normativa oficial?",
    respuesta:
      "No. Serena resume y ordena la información para que sea fácil de consultar, pero manda siempre la norma oficial. Ante cualquier duda, consulta la fuente enlazada o al espacio natural.",
  },
  {
    pregunta: "¿Qué zonas cubre?",
    respuesta:
      "El Pirineo catalán: sus parques y espacios naturales y las zonas de montaña de su entorno. Las zonas que aún no hemos verificado aparecen como «Sin datos».",
  },
  {
    pregunta: "¿Funciona sin cobertura?",
    respuesta:
      "Sí, para las zonas que hayas guardado antes de salir: puedes consultar su estado y sus condiciones sin conexión.",
  },
]
