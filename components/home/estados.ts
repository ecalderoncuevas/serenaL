import {
  BanIcon,
  CheckIcon,
  CircleHelpIcon,
  SquareIcon,
  TriangleIcon,
} from "lucide-react"

/**
 * Los cinco estados legales. Siempre se muestran con símbolo + texto, nunca
 * solo con color. Las clases van escritas enteras para que Tailwind las vea.
 */
export const estados = [
  {
    slug: "permitido",
    label: "Permitido",
    Icon: CheckIcon,
    dot: "bg-estado-permitido",
    text: "text-estado-permitido",
  },
  {
    slug: "condiciones",
    label: "Con condiciones",
    Icon: TriangleIcon,
    dot: "bg-estado-condiciones",
    text: "text-estado-condiciones",
  },
  {
    slug: "autorizacion",
    label: "Con autorización",
    Icon: SquareIcon,
    dot: "bg-estado-autorizacion",
    text: "text-estado-autorizacion",
  },
  {
    slug: "prohibido",
    label: "Prohibido",
    Icon: BanIcon,
    dot: "bg-estado-prohibido",
    text: "text-estado-prohibido",
  },
  {
    slug: "sin-datos",
    label: "Sin datos",
    Icon: CircleHelpIcon,
    dot: "bg-estado-sin-datos",
    text: "text-estado-sin-datos",
  },
] as const

export type Estado = (typeof estados)[number]

export const estado = (slug: Estado["slug"]) =>
  estados.find((e) => e.slug === slug)!
