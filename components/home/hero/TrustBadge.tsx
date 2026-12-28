import { CircleCheckIcon } from "lucide-react"

import type { Dictionary } from "@/lib/dictionaries"
import { cn } from "@/lib/utils"

/** Sello de fiabilidad, como línea de texto sin caja: «✓ Fuentes oficiales · Revisión fechada en cada zona». */
export function TrustBadge({ t, className }: { t: Dictionary; className?: string }) {
  return (
    <p className={cn("flex items-start gap-2 text-sm leading-snug sm:text-[15px]", className)}>
      <CircleCheckIcon aria-hidden className="mt-px size-[18px] shrink-0 text-accent-text" />
      <span>
        <strong className="font-extrabold">{t.hero.trustStrong}</strong>
        <span aria-hidden> · </span>
        <span className="sr-only">. </span>
        <span className="text-text-2">{t.hero.trustRest}</span>
      </span>
    </p>
  )
}
