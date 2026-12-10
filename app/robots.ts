import type { MetadataRoute } from "next"

import { site } from "@/lib/site"

/** Todo el sitio (la home) abierto a buscadores y agentes de IA. */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${site.url}/sitemap.xml`,
  }
}
