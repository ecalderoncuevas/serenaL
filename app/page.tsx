import { Hero } from "@/components/home/hero"
import { MapCard } from "@/components/home/hero-parts"
import { SiteHeader } from "@/components/home/site-header"

export default function Page() {
  return (
    <>
      <SiteHeader />
      <main className="w-full overflow-x-clip pb-3 md:pb-4">
        <Hero />
        {/* Móvil: la tarjeta del mapa y la señal de confianza pasan debajo del hero */}
        <div className="mx-3 mt-10 flex flex-col gap-6 md:hidden">
          <MapCard variante="claro" />
          <p className="text-[13px] text-muted-foreground">
            <span aria-hidden className="text-foreground">
              ✓
            </span>{" "}
            Información basada en fuentes oficiales
          </p>
        </div>
      </main>
    </>
  )
}
