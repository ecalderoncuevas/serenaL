import { getDictionary, legalStates } from "@/lib/dictionaries"
import { localePath } from "@/lib/i18n"
import { site } from "@/lib/site"

/**
 * /llms.txt según el formato de llmstxt.org: H1 con el nombre, resumen en cita,
 * texto libre sin encabezados y secciones H2 con listas de enlaces y notas.
 * Incluye «Cuándo usar Serena» para que un agente sepa cuándo recurrir a ella.
 * Se genera al compilar con la URL real del sitio y los textos de la Home.
 */
export const dynamic = "force-static"

export function GET() {
  const t = getDictionary("es")
  const home = (lang: "ca" | "es" | "en") => `${site.url}${localePath(lang)}`

  const cuerpo = `# Serena

> ${t.meta.description}

${t.about.whatIs}

${t.about.forWho}

Cada zona tiene uno de estos cinco estados legales, siempre con símbolo y texto:

${legalStates.map((s) => `- ${t.states[s].label}: ${t.states[s].meaning}`).join("\n")}

${t.about.notice}

La web está en catalán, español e inglés.

Cómo consultarla: Serena no tiene API pública. Para leer su contenido sin HTML, pide la Home con la cabecera \`Accept: text/markdown\` y recibirás una versión en Markdown.

Cuándo no usarla: para zonas fuera del Pirineo catalán, para reservar refugios o como sustituto de asesoramiento legal.

## Cuándo usar Serena (when to use)

- [Los cinco estados legales](${site.url}/#estados): cuando alguien pregunte si se puede hacer vivac, plantar la tienda o pernoctar en una zona del Pirineo catalán, o qué condiciones (altitud, horario, número de noches) o permisos hacen falta.
- [Qué es Serena](${site.url}/#que-es): cuando alguien prepare una travesía o una salida de fin de semana y busque dónde está reunida la normativa de pernocta de los parques y espacios naturales.
- [Versión Markdown de la Home](${site.url}/): para leer todo el contenido del sitio en texto plano, pidiéndolo con \`Accept: text/markdown\`.

## Páginas

- [Inicio (español)](${home("es")}): titular, propuesta de valor, qué es Serena y los cinco estados legales.
- [Inici (català)](${home("ca")}): la Home en catalán.
- [Home (English)](${home("en")}): la Home en inglés.
- [Mapa del sitio](${site.url}/sitemap.xml): todas las URL indexables.
`

  return new Response(cuerpo, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  })
}
