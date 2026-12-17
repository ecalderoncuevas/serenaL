import { BanIcon, CheckIcon, CircleHelpIcon, SquareIcon, TriangleIcon } from "lucide-react"

import type { LegalState } from "@/lib/dictionaries"
import { cn } from "@/lib/utils"

/**
 * Estado legal: siempre icono + texto, nunca solo color. Reutilizable en toda
 * la app. El icono es decorativo; el texto es real.
 * Las clases van escritas enteras para que Tailwind las vea.
 */
export const legalStateStyles: Record<
  LegalState,
  { Icon: typeof CheckIcon; chip: string; dot: string }
> = {
  ok: { Icon: CheckIcon, chip: "bg-state-ok text-white", dot: "bg-state-ok" },
  cond: { Icon: TriangleIcon, chip: "bg-state-cond text-[#10151f]", dot: "bg-state-cond" },
  auth: { Icon: SquareIcon, chip: "bg-state-auth text-white", dot: "bg-state-auth" },
  no: { Icon: BanIcon, chip: "bg-state-no text-white", dot: "bg-state-no" },
  nd: { Icon: CircleHelpIcon, chip: "bg-state-nd text-white", dot: "bg-state-nd" },
}

export function LegalChip({
  state,
  label,
  size = "md",
  className,
}: {
  state: LegalState
  label: string
  size?: "sm" | "md"
  className?: string
}) {
  const { Icon, chip } = legalStateStyles[state]

  return (
    <span
      className={cn(
        "inline-flex shrink-0 items-center gap-1 rounded-md font-semibold whitespace-nowrap",
        size === "sm" ? "h-6 px-2 text-xs" : "h-7 px-2.5 text-[13px]",
        chip,
        className
      )}
    >
      <Icon aria-hidden strokeWidth={3} className={size === "sm" ? "size-3" : "size-3.5"} />
      {label}
    </span>
  )
}
