/**
 * Idiomas de la web. El español vive en la raíz (/, /mapa) y el catalán y el
 * inglés con prefijo (/ca, /en/mapa). proxy.ts reescribe las rutas sin prefijo
 * a /es por dentro, y redirige /es/... a la versión sin prefijo.
 */
export const locales = ["ca", "es", "en"] as const
export type Locale = (typeof locales)[number]
export const defaultLocale: Locale = "es"

export const hasLocale = (value: string): value is Locale =>
  (locales as readonly string[]).includes(value)

/** Ruta pública de `path` en `lang`: localePath("ca", "/mapa") → "/ca/mapa". */
export function localePath(lang: Locale, path = "/") {
  const ruta = path.startsWith("/") ? path : `/${path}`
  if (lang === defaultLocale) return ruta
  return ruta === "/" ? `/${lang}` : `/${lang}${ruta}`
}

/** Idioma de una ruta pública (sin prefijo = español). */
export function localeFromPath(pathname: string): Locale {
  const primero = pathname.split("/")[1] ?? ""
  return hasLocale(primero) && primero !== defaultLocale ? primero : defaultLocale
}

/** hreflang de cada versión de una ruta, más x-default. */
export function languageAlternates(path = "/", base = "") {
  return {
    ...Object.fromEntries(locales.map((l) => [l, `${base}${localePath(l, path)}`])),
    "x-default": `${base}${localePath(defaultLocale, path)}`,
  } as Record<Locale | "x-default", string>
}

export const localeNames: Record<Locale, string> = {
  ca: "Català",
  es: "Español",
  en: "English",
}

export const ogLocales: Record<Locale, string> = {
  ca: "ca_ES",
  es: "es_ES",
  en: "en_GB",
}
