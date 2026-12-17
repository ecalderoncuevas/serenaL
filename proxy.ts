import { NextResponse, type NextRequest } from "next/server"

import { getDictionary, legalStates } from "@/lib/dictionaries"
import { defaultLocale, localeFromPath, localePath, locales, type Locale } from "@/lib/i18n"
import { site } from "@/lib/site"

/**
 * 1. Idiomas. El español vive sin prefijo: «/» y «/mapa» se reescriben por
 *    dentro a /es y /es/mapa; quien pida /es/... recibe un 308 a la versión
 *    sin prefijo. /ca y /en pasan tal cual.
 *
 * 2. Negociación de contenido para agentes de IA (acceptmarkdown.com).
 *    Con «Accept: text/markdown»:
 *      - la Home (/, /ca, /en) responde con su contenido en Markdown (200);
 *      - cualquier otra ruta responde con un 404 en Markdown con un camino de vuelta.
 *    Sin él (navegadores, Accept: text/html) se sirve la página HTML de siempre.
 *    Las respuestas Markdown llevan «Vary: Accept». En la HTML no se puede añadir:
 *    Next fija su propio «Vary» al servir la página y lo sobrescribe.
 */

const MARKDOWN = "text/markdown; charset=utf-8"

function homeMarkdown(lang: Locale) {
  const t = getDictionary(lang)
  const otras = locales
    .filter((l) => l !== lang)
    .map((l) => `- ${l.toUpperCase()}: ${site.url}${localePath(l)}`)
    .join("\n")

  return `# ${t.meta.title}

> ${t.meta.description}

${t.hero.subtitle}

## ${t.about.title} Serena

${t.about.whatIs}

${t.about.forWho}

## ${t.about.statesTitle}

${legalStates.map((s) => `- **${t.states[s].label}.** ${t.states[s].meaning}`).join("\n")}

${t.about.notice}

## Más información

- Inicio: ${site.url}${localePath(lang)}
${otras}
- Resumen para agentes y cuándo usar Serena: ${site.url}/llms.txt
- Mapa del sitio: ${site.url}/sitemap.xml
`
}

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
  const { pathname } = request.nextUrl

  // /es y /es/... → sin prefijo
  if (pathname === `/${defaultLocale}` || pathname.startsWith(`/${defaultLocale}/`)) {
    const url = request.nextUrl.clone()
    url.pathname = pathname.slice(defaultLocale.length + 1) || "/"
    return NextResponse.redirect(url, 308)
  }

  const lang = localeFromPath(pathname)

  if (pideMarkdown(request.headers.get("accept") ?? "")) {
    const esHome = pathname === localePath(lang)
    return new NextResponse(esHome ? homeMarkdown(lang) : noEncontradoMarkdown(pathname), {
      status: esHome ? 200 : 404,
      headers: { "Content-Type": MARKDOWN, Vary: "Accept" },
    })
  }

  if (lang === defaultLocale) {
    const url = request.nextUrl.clone()
    url.pathname = `/${defaultLocale}${pathname === "/" ? "" : pathname}`
    return NextResponse.rewrite(url)
  }

  return NextResponse.next()
}

export const config = {
  // Todo menos los recursos internos de Next y los archivos (rutas con punto:
  // /images/…, favicon.ico, robots.txt, sitemap.xml, llms.txt…)
  matcher: ["/((?!_next/|__nextjs|.*\\.).*)"],
}
