import type { MetadataRoute } from "next"

import { site } from "@/lib/site"

/**
 * Todo el sitio abierto a buscadores y agentes. /mapa no se bloquea aquí: lleva
 * su propio «noindex», y si se bloqueara los rastreadores no podrían leerlo.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${site.url}/sitemap.xml`,
  }
}
