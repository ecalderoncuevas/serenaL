import type { NextConfig } from "next"

const nextConfig: NextConfig = {
  images: {
    // AVIF si el navegador lo acepta; si no, WebP
    formats: ["image/avif", "image/webp"],
    // 70: fotos del hero (son el LCP). 75: el resto.
    qualities: [70, 75],
  },
  experimental: {
    // El layout raíz está en app/[lang]: los 404 de rutas inexistentes los pinta
    // app/global-not-found.tsx.
    globalNotFound: true,
    // El CSS (Tailwind, ~9 KiB) va en un <style> del <head>: no bloquea el renderizado
    inlineCss: true,
  },
}

export default nextConfig
