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
    /** Relleno al pasar el ratón o con el foco (texto con contraste AA) */
    fill: "hover:border-transparent hover:bg-estado-permitido hover:text-white focus-visible:border-transparent focus-visible:bg-estado-permitido focus-visible:text-white",
  },
  {
    slug: "condiciones",
    label: "Con condiciones",
    Icon: TriangleIcon,
    dot: "bg-estado-condiciones",
    text: "text-estado-condiciones",
    /** Relleno al pasar el ratón o con el foco (texto con contraste AA) */
    fill: "hover:border-transparent hover:bg-estado-condiciones hover:text-nit focus-visible:border-transparent focus-visible:bg-estado-condiciones focus-visible:text-nit",
  },
  {
    slug: "autorizacion",
    label: "Con autorización",
    Icon: SquareIcon,
    dot: "bg-estado-autorizacion",
    text: "text-estado-autorizacion",
    /** Relleno al pasar el ratón o con el foco (texto con contraste AA) */
    fill: "hover:border-transparent hover:bg-estado-autorizacion hover:text-white focus-visible:border-transparent focus-visible:bg-estado-autorizacion focus-visible:text-white",
  },
  {
    slug: "prohibido",
    label: "Prohibido",
    Icon: BanIcon,
    dot: "bg-estado-prohibido",
    text: "text-estado-prohibido",
    /** Relleno al pasar el ratón o con el foco (texto con contraste AA) */
    fill: "hover:border-transparent hover:bg-estado-prohibido hover:text-white focus-visible:border-transparent focus-visible:bg-estado-prohibido focus-visible:text-white",
  },
  {
    slug: "sin-datos",
    label: "Sin datos",
    Icon: CircleHelpIcon,
    dot: "bg-estado-sin-datos",
    text: "text-estado-sin-datos",
    /** Relleno al pasar el ratón o con el foco (texto con contraste AA) */
    fill: "hover:border-transparent hover:bg-estado-sin-datos hover:text-white focus-visible:border-transparent focus-visible:bg-estado-sin-datos focus-visible:text-white",
  },
] as const

export type Estado = (typeof estados)[number]

export const estado = (slug: Estado["slug"]) =>
  estados.find((e) => e.slug === slug)!
