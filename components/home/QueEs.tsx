import { legalStates, type Dictionary } from "@/lib/dictionaries"

import { LegalChip } from "./hero/LegalChip"

/**
 * Qué es Serena y qué significa cada estado legal. Es el contenido de la
 * Home en texto (HTML del servidor, sin depender de JavaScript) y el destino
 * de «Zonas guardadas» y «Guías y FAQ» mientras no existan.
 */
export function QueEs({ t }: { t: Dictionary }) {
  return (
    <section
      id="que-es"
      aria-labelledby="que-es-titulo"
      className="mx-auto grid w-full max-w-[1248px] scroll-mt-4 gap-10 px-4 py-16 sm:px-8 md:py-24 lg:grid-cols-2 lg:gap-16 lg:px-12"
    >
      <div>
        <h2
          id="que-es-titulo"
          className="font-serif text-[clamp(2rem,4vw,3rem)] leading-[1.1] tracking-[-0.01em] text-balance"
        >
          {t.about.title} <em>Serena</em>
        </h2>
        <p className="mt-5 text-base leading-relaxed text-text-2 md:text-lg">{t.about.whatIs}</p>
        <p className="mt-4 text-base leading-relaxed text-text-2 md:text-lg">{t.about.forWho}</p>
        <p className="mt-6 text-sm text-text-2">{t.about.notice}</p>
      </div>

      <div id="estados" className="scroll-mt-4">
        <h3 className="text-sm font-semibold tracking-[0.08em] uppercase">{t.about.statesTitle}</h3>
        <ul className="mt-5 divide-y divide-border border-y border-border">
          {legalStates.map((state) => (
            <li key={state} className="flex flex-col items-start gap-2 py-4 sm:flex-row sm:gap-4">
              <LegalChip state={state} label={t.states[state].label} className="sm:w-44" />
              <p className="text-[15px] leading-snug text-text-2 sm:pt-1">
                {t.states[state].meaning}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
