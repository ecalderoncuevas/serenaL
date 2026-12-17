import localFont from "next/font/local"

/*
 * Tipografía, propuesta A: SERENA y la interfaz en Telegraf; el eslogan en
 * Museum (Regular + Italic en «normas.»). Solo 2 familias y 4 archivos.
 *
 * Para probar la B (SERENA en Museum Ultrabold), añade a `museum`:
 *   { path: "./fonts/PPMuseum-Ultrabold.woff2", weight: "800", style: "normal" }
 * y pon `font-serif` en el enlace SERENA de HeroScene. Museum es más estrecha:
 * habría que subir el tamaño en .hero-word para que siga sobresaliendo.
 *
 * Licencia: versiones de prueba de Pangram Pangram (uso personal no comercial).
 */

export const telegraf = localFont({
  src: [
    { path: "./fonts/PPTelegraf-Regular.woff2", weight: "400", style: "normal" },
    { path: "./fonts/PPTelegraf-Ultrabold.woff2", weight: "800", style: "normal" },
  ],
  variable: "--font-telegraf",
  display: "swap",
  fallback: ["system-ui", "Arial", "sans-serif"],
  // Cada navegador elige métricas distintas (hhea / typo) para esta fuente; se
  // fijan para que SERENA y los textos caigan en el mismo sitio en todos.
  declarations: [
    { prop: "ascent-override", value: "96.5%" },
    { prop: "descent-override", value: "30%" },
    { prop: "line-gap-override", value: "0%" },
  ],
})

export const museum = localFont({
  src: [
    { path: "./fonts/PPMuseum-Regular.woff2", weight: "400", style: "normal" },
    { path: "./fonts/PPMuseum-RegularItalic.woff2", weight: "400", style: "italic" },
  ],
  variable: "--font-museum",
  display: "swap",
  fallback: ["Georgia", "serif"],
  adjustFontFallback: "Times New Roman",
})
