import { enlaces } from "./nav-data"

/**
 * Menú principal de la cabecera: subrayado fino al pasar el ratón y fijo en
 * la página actual (aria-current="page").
 */
export function MainNav({ actual }: { actual?: string }) {
  return (
    <nav aria-label="Principal">
      <ul className="flex items-center gap-8 text-sm font-medium">
        {enlaces.map((enlace) => (
          <li key={enlace.label}>
            <a
              href={enlace.href}
              aria-current={enlace.label === actual ? "page" : undefined}
              className="decoration-1 underline-offset-4 hover:underline aria-[current=page]:underline"
            >
              {enlace.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}
