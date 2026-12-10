/**
 * Datos del sitio para metadatos, URLs canónicas, robots, sitemap y JSON-LD.
 *
 * La URL sale de Vercel al compilar (VERCEL_PROJECT_PRODUCTION_URL). Si quieres
 * fijarla a mano, define SITE_URL en las variables de entorno del proyecto.
 */
function siteUrl() {
  if (process.env.SITE_URL) return process.env.SITE_URL.replace(/\/$/, "")
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL)
    return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  return "http://localhost:3000"
}

export const site = {
  name: "Serena",
  url: siteUrl(),
  title: "Serena · Dónde hacer vivac en el Pirineo sin saltarte la ley",
  description:
    "Mapa legal de vivac del Pirineo catalán: dónde se puede hacer vivac, plantar la tienda o dormir en refugio, con el estado legal de cada zona, sus condiciones y la fuente oficial.",
  locale: "es_ES",
}
