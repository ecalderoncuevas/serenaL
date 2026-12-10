import { NextResponse, type NextRequest } from "next/server"

import { aviso, paraQuien, propuestaDeValor, queEs } from "@/components/home/contenido"
import { estados } from "@/components/home/estados"
import { site } from "@/lib/site"

/**
 * Negociación de contenido para agentes de IA (acceptmarkdown.com).
 *
 * Con «Accept: text/markdown»:
 *   - la home responde con su contenido en Markdown (200);
 *   - cualquier otra ruta responde con un 404 en Markdown con un camino de vuelta.
 * Sin él (navegadores, Accept: text/html) se sirve la página HTML de siempre.
 * Las respuestas Markdown llevan «Vary: Accept». En la HTML no se puede añadir:
 * Next fija su propio «Vary» al servir la página y lo sobrescribe.
 */

const MARKDOWN = "text/markdown; charset=utf-8"

const homeMarkdown = `# Serena · Dónde hacer vivac en el Pirineo sin saltarte la ley

> ${site.description}

${propuestaDeValor}

## Qué es Serena

${queEs}

${paraQuien}

## Los cinco estados legales

${estados.map(({ label, significado }) => `- **${label}.** ${significado}`).join("\n")}

${aviso}

## Más información

- Inicio: ${site.url}/
- Resumen para agentes y cuándo usar Serena: ${site.url}/llms.txt
- Mapa del sitio: ${site.url}/sitemap.xml
`

const noEncontradoMarkdown = (ruta: string) => `# 404 · Página no encontrada

La dirección \`${ruta}\` no existe en Serena, el mapa legal de vivac del Pirineo catalán.

Puedes continuar desde aquí:

- Inicio: ${site.url}/
- Resumen del sitio para agentes: ${site.url}/llms.txt
- Mapa del sitio: ${site.url}/sitemap.xml
`

/** ¿El cliente prefiere Markdown? (cualquier mención de text/markdown con q > 0) */
function pideMarkdown(accept: string) {
  return accept
    .split(",")
    .map((parte) => parte.trim().toLowerCase())
    .some((parte) => parte.startsWith("text/markdown") && !/;\s*q=0(\.0*)?\s*$/.test(parte))
}

export function proxy(request: NextRequest) {
  if (!pideMarkdown(request.headers.get("accept") ?? "")) return NextResponse.next()

  const ruta = request.nextUrl.pathname
  const cuerpo = ruta === "/" ? homeMarkdown : noEncontradoMarkdown(ruta)
  return new NextResponse(cuerpo, {
    status: ruta === "/" ? 200 : 404,
    headers: { "Content-Type": MARKDOWN, Vary: "Accept" },
  })
}

export const config = {
  // Todo menos los recursos estáticos y los archivos que ya existen
  matcher: [
    "/((?!_next/|images/|favicon\\.ico|robots\\.txt|sitemap\\.xml|llms\\.txt).*)",
  ],
}
