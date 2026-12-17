/**
 * Datos del sitio para metadatos, URLs canónicas, robots, sitemap y JSON-LD.
 * Los textos (título, descripción) están por idioma en lib/dictionaries.ts.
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
  ogImage: {
    url: "/images/Background_Home.jpg",
    width: 2400,
    height: 1600,
  },
}
