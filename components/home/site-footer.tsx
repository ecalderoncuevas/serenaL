import Link from "next/link"
import { propuestaDeValor } from "./contenido"
import { Container } from "./layout"
import { MAPA_HREF } from "./nav-data"

const navegacion = [
  { href: MAPA_HREF, label: "Mapa" },
  { href: "/#que-es", label: "Qué es Serena" },
  { href: "/#funcionalidades", label: "Funcionalidades" },
  { href: "/#beneficios", label: "Beneficios" },
  { href: "/#preguntas", label: "Preguntas frecuentes" },
]

/** Pie: identidad, navegación e información complementaria. */
export function SiteFooter() {
  return (
    <footer className="bg-footer pt-16 pb-8 text-foreground">
      <Container>
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <Link prefetch={false} href="/#inicio" className="text-xl font-semibold tracking-[0.16em]">
              SERENA
            </Link>
            <p className="mt-4 max-w-xs text-[15px] leading-relaxed text-muted-foreground">
              {propuestaDeValor}
            </p>
          </div>

          <nav aria-label="Pie de página">
            <h2 className="text-sm font-semibold tracking-[0.08em] uppercase">Explora</h2>
            <ul className="mt-4 flex flex-col gap-2.5 text-[15px]">
              {navegacion.map(({ href, label }) => (
                <li key={label}>
                  <a href={href} className="underline-offset-4 hover:underline">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="text-sm font-semibold tracking-[0.08em] uppercase">Información</h2>
            <ul className="mt-4 flex flex-col gap-2.5 text-[15px] text-muted-foreground">
              <li>Cubre el Pirineo catalán.</li>
              <li>Cada ficha enlaza su fuente oficial y su fecha de revisión.</li>
              <li>Disponible en español; catalán e inglés, próximamente.</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-border pt-6 text-sm text-muted-foreground md:flex-row md:justify-between">
          <p>© 2026 Serena · Dormir a la serena, sin saltarte la ley.</p>
          <p>
            Información orientativa: manda siempre la norma oficial del espacio
            natural.
          </p>
        </div>
      </Container>
    </footer>
  )
}
