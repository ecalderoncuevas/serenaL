import { CircleCheckIcon } from "lucide-react"

import type { Dictionary } from "@/lib/dictionaries"
import { cn } from "@/lib/utils"

/** Sello de fiabilidad: «Fuentes oficiales · Fecha de revisión en cada zona». */
export function TrustBadge({ t, className }: { t: Dictionary; className?: string }) {
  return (
    <p
      className={cn(
        "inline-flex min-h-9 items-center gap-2 rounded-full border border-border bg-surface/85 py-1.5 pr-4 pl-2 text-[13px] leading-tight sm:text-sm",
        className
      )}
    >
      <CircleCheckIcon aria-hidden className="size-5 shrink-0 text-accent-text" />
      <span>
        <strong className="font-semibold">{t.hero.trustStrong}</strong>
        <span aria-hidden> · </span>
        <span className="sr-only">. </span>
        <span className="text-text-2">{t.hero.trustRest}</span>
      </span>
    </p>
  )
}
