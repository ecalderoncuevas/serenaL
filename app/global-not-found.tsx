import type { Metadata } from "next"

import "./globals.css"
import { museum, telegraf } from "./fonts"
import { getDictionary } from "@/lib/dictionaries"
import { localePath, locales } from "@/lib/i18n"

/**
 * 404 de cualquier ruta que no existe. Va fuera del layout de [lang], así que
 * carga aquí los estilos y las fuentes. Sin next-themes: el modo lo decide
 * prefers-color-scheme.
 */
export const metadata: Metadata = {
  title: "404 · Serena",
  description: "Esta página no existe en Serena.",
}

const textos = {
  ca: { title: "Aquesta pàgina no existeix", link: "Torna a l'inici" },
  es: { title: "Esta página no existe", link: "Volver al inicio" },
  en: { title: "This page does not exist", link: "Back to home" },
}

export default function GlobalNotFound() {
  return (
    <html lang="es" className={`${telegraf.variable} ${museum.variable}`}>
      <body>
        <main className="mx-auto flex min-h-svh w-full max-w-2xl flex-col justify-center px-4 py-20 sm:px-8">
          <p className="text-sm font-semibold tracking-[0.18em] text-time uppercase tabular-nums">
            404
          </p>
          <h1 className="mt-3 font-serif text-[clamp(2.5rem,1.6rem+3vw,4rem)] leading-none text-balance">
            {textos.es.title}
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-text-2">
            {getDictionary("es").meta.description}
          </p>
          <ul className="mt-8 flex flex-col gap-1">
            {locales.map((lang) => (
              <li key={lang} lang={lang}>
                <a
                  href={localePath(lang)}
                  className="inline-flex min-h-11 items-center gap-2 font-semibold underline decoration-1 underline-offset-4 hover:decoration-2"
                >
                  <span aria-hidden>←</span> {textos[lang].link}
                  {lang !== "es" && <span className="font-normal text-text-2">({lang.toUpperCase()})</span>}
                </a>
              </li>
            ))}
          </ul>
        </main>
      </body>
    </html>
  )
}
