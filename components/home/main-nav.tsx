"use client"

import { useState } from "react"

import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
} from "@/components/ui/navigation-menu"

type Highlight = { left: number; width: number; opacity: number }

const links = [
  { href: "#", label: "Mapa" },
  { href: "#", label: "Zonas guardadas" },
  { href: "#", label: "Guías y FAQ" },
]

/**
 * Navigation Menu clásico de shadcn con un fondo gris que se desliza
 * hasta el enlace bajo el ratón (o con el foco del teclado).
 */
export function MainNav() {
  const [highlight, setHighlight] = useState<Highlight>({
    left: 0,
    width: 0,
    opacity: 0,
  })

  const moveTo = (el: HTMLElement) => {
    const item = el.closest("li")
    if (!item) return
    setHighlight({ left: item.offsetLeft, width: item.offsetWidth, opacity: 1 })
  }
  const hide = () => setHighlight((h) => ({ ...h, opacity: 0 }))

  return (
    <NavigationMenu aria-label="Principal">
      <NavigationMenuList className="relative gap-1" onMouseLeave={hide}>
        {links.map((link) => (
          <NavigationMenuItem key={link.label} className="z-10">
            <NavigationMenuLink
              href={link.href}
              onMouseEnter={(e) => moveTo(e.currentTarget)}
              onFocus={(e) => moveTo(e.currentTarget)}
              onBlur={hide}
              className="rounded-lg px-4 py-2 text-sm font-semibold hover:bg-transparent focus:bg-transparent"
            >
              {link.label}
            </NavigationMenuLink>
          </NavigationMenuItem>
        ))}

        <li
          aria-hidden
          className="pointer-events-none absolute inset-y-0 z-0 rounded-lg bg-muted transition-[left,width,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
          style={highlight}
        />
      </NavigationMenuList>
    </NavigationMenu>
  )
}
