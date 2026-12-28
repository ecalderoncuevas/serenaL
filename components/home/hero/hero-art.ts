import type { ComponentProps } from "react"

type ImgProps = ComponentProps<"img">

/**
 * Media queries de los dos recortes de las imágenes del hero. Las usan el
 * <picture> (HeroMedia.tsx), la precarga (HeroScene.tsx) y .hero-img en
 * globals.css: tienen que coincidir.
 */
export const HERO_DESKTOP = "(min-width: 640px)"
export const HERO_MOBILE = "(max-width: 639.98px)"

/** Una imagen con sus dos recortes: escritorio/tablet y móvil. */
export type HeroArt = { desktop: ImgProps; mobile: ImgProps }

/** Un modo de la escena: la foto completa (cielo) y su cresta recortada. */
export type HeroLayer = { photo: HeroArt; crest: HeroArt }
