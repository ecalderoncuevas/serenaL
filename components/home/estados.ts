/**
 * Los cinco estados legales con su color. Las clases van escritas enteras
 * para que Tailwind las vea.
 */
export const estados = [
  { slug: "permitido", label: "Permitido", dot: "bg-estado-permitido" },
  { slug: "condiciones", label: "Con condiciones", dot: "bg-estado-condiciones" },
  { slug: "autorizacion", label: "Con autorización", dot: "bg-estado-autorizacion" },
  { slug: "prohibido", label: "Prohibido", dot: "bg-estado-prohibido" },
  { slug: "sin-datos", label: "Sin datos", dot: "bg-estado-sin-datos" },
] as const
