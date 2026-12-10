import {
  BanIcon,
  CheckIcon,
  CircleHelpIcon,
  SquareIcon,
  TriangleIcon,
} from "lucide-react"

/**
 * Los cinco estados legales: siempre con símbolo + texto, nunca solo color.
 * El significado es el mismo en la web, en la versión Markdown y en llms.txt.
 * Las clases van escritas enteras para que Tailwind las vea.
 */
export const estados = [
  {
    slug: "permitido",
    label: "Permitido",
    significado: "Puedes dormir aquí sin pedir permiso.",
    Icon: CheckIcon,
    dot: "bg-estado-permitido",
  },
  {
    slug: "condiciones",
    label: "Con condiciones",
    significado: "Se permite si cumples unas normas: altitud, horario o noches.",
    Icon: TriangleIcon,
    dot: "bg-estado-condiciones",
  },
  {
    slug: "autorizacion",
    label: "Con autorización",
    significado: "Hay que pedir permiso antes al espacio natural.",
    Icon: SquareIcon,
    dot: "bg-estado-autorizacion",
  },
  {
    slug: "prohibido",
    label: "Prohibido",
    significado: "No se puede pernoctar fuera de refugios o zonas habilitadas.",
    Icon: BanIcon,
    dot: "bg-estado-prohibido",
  },
  {
    slug: "sin-datos",
    label: "Sin datos",
    significado: "Aún no tenemos verificada la norma de esta zona.",
    Icon: CircleHelpIcon,
    dot: "bg-estado-sin-datos",
  },
] as const
