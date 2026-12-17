import type { NextConfig } from "next"

const nextConfig: NextConfig = {
  experimental: {
    // El layout raíz está en app/[lang]: los 404 de rutas inexistentes los pinta
    // app/global-not-found.tsx.
    globalNotFound: true,
  },
}

export default nextConfig
