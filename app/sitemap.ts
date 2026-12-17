import type { MetadataRoute } from "next"

import { localePath, locales } from "@/lib/i18n"
import { site } from "@/lib/site"

/** La Home en los tres idiomas, cada una con sus hreflang. */
export default function sitemap(): MetadataRoute.Sitemap {
  const languages = Object.fromEntries(
    locales.map((lang) => [lang, `${site.url}${localePath(lang)}`])
  )

  return locales.map((lang) => ({
    url: `${site.url}${localePath(lang)}`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: 1,
    alternates: { languages },
  }))
}
