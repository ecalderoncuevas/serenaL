/**
 * Preparación para agentes de IA (Is Agentic): pruebas contra el servidor.
 *
 *   npm run build && npm start          # en otra terminal
 *   npm run test:agentes                # contra http://localhost:3000
 *   BASE_URL=https://serena-l.vercel.app npm run test:agentes   # contra producción
 */
import assert from "node:assert/strict"
import { describe, it } from "node:test"

const BASE = (process.env.BASE_URL ?? "http://localhost:3000").replace(/\/$/, "")

const pedir = (ruta, accept) =>
  fetch(BASE + ruta, { headers: accept ? { Accept: accept } : {}, redirect: "follow" })

/** Texto visible del HTML del servidor (sin scripts, estilos ni SVG). */
function textoVisible(html) {
  const sinCodigo = html.replace(/<(script|style|svg)[^>]*>[\s\S]*?<\/\1>/g, " ")
  return sinCodigo
    .replace(/<[^>]+>/g, " ")
    .replace(/&[a-z#0-9]+;/gi, " ")
    .replace(/\s+/g, " ")
    .trim()
}

const varyIncluyeAccept = (res) =>
  (res.headers.get("vary") ?? "")
    .split(",")
    .some((v) => v.trim().toLowerCase() === "accept")

describe("home en HTML", async () => {
  const res = await pedir("/", "text/html")
  const html = await res.text()

  it("responde 200 con HTML", () => {
    assert.equal(res.status, 200)
    assert.match(res.headers.get("content-type"), /text\/html/)
  })

  it("tiene un solo h1 y encabezados sin saltos", () => {
    const niveles = [...html.matchAll(/<h([1-6])[\s>]/g)].map((m) => Number(m[1]))
    assert.equal(niveles.filter((n) => n === 1).length, 1)
    niveles.reduce((anterior, nivel) => {
      assert.ok(nivel <= anterior + 1, `salto de h${anterior} a h${nivel}`)
      return nivel
    })
  })

  it("sirve al menos 500 caracteres de contenido del <main> sin JavaScript", () => {
    const main = html.match(/<main[\s\S]*?<\/main>/)?.[0] ?? ""
    const texto = textoVisible(main)
    assert.ok(texto.length >= 500, `solo ${texto.length} caracteres`)
  })

  it("todos los enlaces internos (#ancla) llevan a un id que existe", () => {
    const ids = new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]))
    const anclas = [...html.matchAll(/href="#([^"]+)"/g)].map((m) => m[1])
    assert.ok(anclas.length > 0)
    for (const ancla of anclas) assert.ok(ids.has(ancla), `#${ancla} no existe`)
  })

  it("incluye JSON-LD de SoftwareApplication y Organization con sus campos", () => {
    const bloques = [
      ...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g),
    ].map((m) => JSON.parse(m[1]))
    const tipo = (t) => bloques.find((b) => b["@type"] === t)

    for (const t of ["SoftwareApplication", "Organization", "WebSite"]) {
      const b = tipo(t)
      assert.ok(b, `falta ${t}`)
      assert.equal(b["@context"], "https://schema.org")
      for (const campo of ["name", "description", "url"]) assert.ok(b[campo], `${t}.${campo}`)
    }
    assert.ok(tipo("SoftwareApplication").keywords)
    assert.ok(tipo("Organization").knowsAbout?.length)
  })

  it("los términos de producto del JSON-LD aparecen en la página", () => {
    const texto = textoVisible(html).toLowerCase()
    const app = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)]
      .map((m) => JSON.parse(m[1]))
      .find((b) => b["@type"] === "SoftwareApplication")
    for (const termino of app.keywords.split(",").map((t) => t.trim().toLowerCase())) {
      assert.ok(texto.includes(termino), `«${termino}» no aparece en la página`)
    }
  })
})

describe("idiomas (CA · ES · EN)", () => {
  const casos = [
    { ruta: "/", lang: "es", h1: /La montaña tiene/ },
    { ruta: "/ca", lang: "ca", h1: /La muntanya té/ },
    { ruta: "/en", lang: "en", h1: /The mountain has/ },
  ]

  for (const { ruta, lang, h1 } of casos) {
    it(`${ruta} responde en ${lang}, con su lang y los hreflang de las tres versiones`, async () => {
      const res = await pedir(ruta, "text/html")
      const html = await res.text()
      assert.equal(res.status, 200)
      assert.match(html, new RegExp(`<html[^>]* lang="${lang}"`))
      assert.match(textoVisible(html.match(/<h1[\s\S]*?<\/h1>/)?.[0] ?? ""), h1)
      for (const l of ["ca", "es", "en", "x-default"]) {
        assert.match(html, new RegExp(`<link rel="alternate" hrefLang="${l}"`))
      }
    })
  }

  it("/es redirige a / (el español va sin prefijo)", async () => {
    const res = await fetch(BASE + "/es", { redirect: "manual" })
    assert.equal(res.status, 308)
    assert.equal(new URL(res.headers.get("location"), BASE).pathname, "/")
  })

  it("la Home no tiene buscador: su única acción es la tarjeta «Explora el mapa», un enlace a /mapa", async () => {
    const html = await (await pedir("/", "text/html")).text()
    assert.doesNotMatch(html, /<form/)
    const enlaces = [...html.matchAll(/<a[^>]*href="\/mapa"[^>]*>([\s\S]*?)<\/a>/g)].map((m) => textoVisible(m[1]))
    assert.ok(
      enlaces.some((texto) => /Explora\s*el mapa/.test(texto)),
      `ningún enlace a /mapa dice «Explora el mapa»: ${JSON.stringify(enlaces)}`
    )
  })

  it("el menú y el idioma se despliegan en su propio bloque (botón con aria-expanded y aria-controls)", async () => {
    const html = await (await pedir("/en", "text/html")).text()
    for (const id of ["menu-principal", "menu-idioma"]) {
      assert.match(html, new RegExp(`<button[^>]*aria-expanded="false"[^>]*aria-controls="${id}"`))
      assert.match(html, new RegExp(`<div[^>]*id="${id}"[^>]*inert`))
    }
    assert.match(html, /<a[^>]*href="\/en\/mapa"/)
    for (const ruta of ["/ca", "/", "/en"]) assert.match(html, new RegExp(`href="${ruta}"[^>]*hrefLang`))
  })

  it("las fichas de ejemplo no atribuyen normas a lugares reales", async () => {
    const html = await (await pedir("/", "text/html")).text()
    assert.match(html, /Zona de ejemplo/)
  })

  it("el mapa muestra su buscador nada más entrar: formulario GET a /mapa que funciona sin JavaScript", async () => {
    const res = await pedir("/mapa?q=Sant%20Maurici", "text/html")
    const html = await res.text()
    assert.equal(res.status, 200)
    assert.match(html, /<form[^>]*action="\/mapa"[^>]*method="get"/)
    assert.match(html, /<input[^>]*name="q"/)
    assert.match(html, /Sant Maurici/)
  })
})

describe("negociación de Markdown (acceptmarkdown.com)", () => {
  it("la home responde Markdown con Accept: text/markdown", async () => {
    const res = await pedir("/", "text/markdown")
    const cuerpo = await res.text()
    assert.equal(res.status, 200)
    assert.match(res.headers.get("content-type"), /^text\/markdown/)
    assert.ok(varyIncluyeAccept(res))
    assert.match(cuerpo, /^# Serena/)
    assert.ok(cuerpo.length > 500)
  })

  it("con Accept: text/html sigue llegando HTML", async () => {
    const res = await pedir("/", "text/html")
    assert.match(res.headers.get("content-type"), /text\/html/)
    assert.match(await res.text(), /<!DOCTYPE html>/i)
  })

  it("/ca y /en también responden en Markdown", async () => {
    for (const ruta of ["/ca", "/en"]) {
      const res = await pedir(ruta, "text/markdown")
      assert.equal(res.status, 200)
      assert.match(res.headers.get("content-type"), /^text\/markdown/)
      assert.match(await res.text(), /^# Serena/)
    }
  })

  it("q=0 no cuenta como petición de Markdown", async () => {
    const res = await pedir("/", "text/html, text/markdown;q=0")
    assert.match(res.headers.get("content-type"), /text\/html/)
  })
})

describe("404 para agentes", () => {
  const ruta = `/__prueba-404-${Date.now()}`

  it("mantiene el 404 y responde Markdown útil con Accept: text/markdown", async () => {
    const res = await pedir(ruta, "text/markdown")
    const cuerpo = await res.text()
    assert.equal(res.status, 404)
    assert.match(res.headers.get("content-type"), /^text\/markdown/)
    assert.ok(cuerpo.length >= 20)
    assert.match(cuerpo, /\/llms\.txt/)
    assert.match(cuerpo, /\/sitemap\.xml/)
  })

  it("en HTML también responde 404", async () => {
    const res = await pedir(ruta, "text/html")
    assert.equal(res.status, 404)
    assert.match(res.headers.get("content-type"), /text\/html/)
  })
})

describe("archivos para rastreadores", () => {
  it("robots.txt permite el acceso y declara el sitemap", async () => {
    const res = await pedir("/robots.txt")
    const cuerpo = await res.text()
    assert.equal(res.status, 200)
    assert.match(cuerpo, /^User-Agent: \*$/m)
    assert.match(cuerpo, /^Allow: \/$/m)
    assert.match(cuerpo, /^Sitemap: https?:\/\/\S+\/sitemap\.xml$/m)
  })

  it("sitemap.xml es un urlset válido con loc y lastmod", async () => {
    const res = await pedir("/sitemap.xml")
    const xml = await res.text()
    assert.equal(res.status, 200)
    assert.match(res.headers.get("content-type"), /xml/)
    assert.match(xml, /^<\?xml version="1\.0" encoding="UTF-8"\?>/)
    assert.match(xml, /<urlset xmlns="http:\/\/www\.sitemaps\.org\/schemas\/sitemap\/0\.9"[\s>]/)
    assert.match(xml, /<loc>https?:\/\/[^<]+<\/loc>/)
    const lastmod = xml.match(/<lastmod>([^<]+)<\/lastmod>/)?.[1]
    assert.ok(lastmod && !Number.isNaN(Date.parse(lastmod)), `lastmod: ${lastmod}`)
  })

  it("llms.txt sigue el formato de llmstxt.org e incluye cuándo usar Serena", async () => {
    const res = await pedir("/llms.txt")
    const texto = await res.text()
    assert.equal(res.status, 200)
    assert.match(texto, /^# Serena\n\n> \S/)

    // Antes del primer H2 no puede haber más encabezados que el H1
    const libre = texto.slice(0, texto.indexOf("\n## "))
    assert.equal((libre.match(/^#{1,6} /gm) ?? []).length, 1)

    // Cada sección H2 es una lista de enlaces
    const secciones = texto.split(/\n(?=## )/).slice(1)
    assert.ok(secciones.some((s) => /^## Cuándo usar Serena \(when to use\)/.test(s)))
    for (const s of secciones) {
      const items = s.split("\n").filter((l) => l.startsWith("- "))
      assert.ok(items.length > 0)
      for (const item of items) assert.match(item, /^- \[[^\]]+\]\(https?:\/\/[^)]+\)/)
    }
  })
})
