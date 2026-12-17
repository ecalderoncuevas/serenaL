import type { Metadata, Viewport } from "next"
import { notFound } from "next/navigation"

import "../globals.css"
import { museum, telegraf } from "../fonts"
import { ThemeProvider } from "@/components/theme-provider"
import { getDictionary } from "@/lib/dictionaries"
import { hasLocale, locales, ogLocales } from "@/lib/i18n"
import { site } from "@/lib/site"

type Props = {
  children: React.ReactNode
  params: Promise<{ lang: string }>
}

/** Solo existen /ca, /es (servido en /) y /en: cualquier otro valor es 404. */
export const dynamicParams = false

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }))
}

export async function generateMetadata({ params }: Omit<Props, "children">): Promise<Metadata> {
  const { lang } = await params
  if (!hasLocale(lang)) notFound()
  const t = getDictionary(lang)

  return {
    metadataBase: new URL(site.url),
    title: { default: t.meta.title, template: "%s · Serena" },
    description: t.meta.description,
    applicationName: site.name,
    keywords: t.keywords,
    openGraph: {
      type: "website",
      locale: ogLocales[lang],
      alternateLocale: locales.filter((l) => l !== lang).map((l) => ogLocales[l]),
      siteName: site.name,
      title: t.meta.title,
      description: t.meta.description,
      images: [{ ...site.ogImage, alt: t.meta.title }],
    },
    twitter: {
      card: "summary_large_image",
      title: t.meta.title,
      description: t.meta.description,
      images: [site.ogImage.url],
    },
    robots: { index: true, follow: true },
  }
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#eef0ea" },
    { media: "(prefers-color-scheme: dark)", color: "#15111a" },
  ],
}

export default async function RootLayout({ children, params }: Props) {
  const { lang } = await params
  if (!hasLocale(lang)) notFound()

  return (
    <html lang={lang} suppressHydrationWarning className={`${telegraf.variable} ${museum.variable}`}>
      <body>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  )
}
