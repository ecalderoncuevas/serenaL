import type { NextConfig } from "next"

const nextConfig: NextConfig = {
  images: {
    // 80: fotos del hero (conserva el grano de la película). 75: el resto.
    qualities: [75, 80],
  },
  experimental: {
    // El layout raíz está en app/[lang]: los 404 de rutas inexistentes los pinta
    // app/global-not-found.tsx.
    globalNotFound: true,
  },
}

export default nextConfig
