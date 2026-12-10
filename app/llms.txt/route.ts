import { aviso, paraQuien, queEs } from "@/components/home/contenido"
import { estados } from "@/components/home/estados"
import { site } from "@/lib/site"

/**
 * /llms.txt según el formato de llmstxt.org: H1 con el nombre, resumen en cita,
 * texto libre sin encabezados y secciones H2 con listas de enlaces y notas.
 * Incluye «Cuándo usar Serena» para que un agente sepa cuándo recurrir a ella.
 * Se genera al compilar con la URL real del sitio y los textos de la home.
 */
export const dynamic = "force-static"

export function GET() {
  const cuerpo = `# Serena

> ${site.description}

${queEs}

${paraQuien}

Cada zona tiene uno de estos cinco estados legales, siempre con símbolo y texto:

${estados.map(({ label, significado }) => `- ${label}: ${significado}`).join("\n")}

${aviso}

Cómo consultarla: Serena no tiene API pública. Para leer su contenido sin HTML, pide la home con la cabecera \`Accept: text/markdown\` y recibirás una versión en Markdown.

Cuándo no usarla: para zonas fuera del Pirineo catalán, para reservar refugios o como sustituto de asesoramiento legal.

## Cuándo usar Serena (when to use)

- [Los cinco estados legales](${site.url}/#estados): cuando alguien pregunte si se puede hacer vivac, plantar la tienda o pernoctar en una zona del Pirineo catalán, o qué condiciones (altitud, horario, número de noches) o permisos hacen falta.
- [Qué es Serena](${site.url}/#que-es): cuando alguien prepare una travesía o una salida de fin de semana y busque dónde está reunida la normativa de pernocta de los parques y espacios naturales.
- [Versión Markdown de la home](${site.url}/): para leer todo el contenido del sitio en texto plano, pidiéndolo con \`Accept: text/markdown\`.

## Páginas

- [Inicio](${site.url}/): titular, propuesta de valor, qué es Serena y los cinco estados legales.
- [Mapa del sitio](${site.url}/sitemap.xml): todas las URL indexables.
`

  return new Response(cuerpo, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  })
}
