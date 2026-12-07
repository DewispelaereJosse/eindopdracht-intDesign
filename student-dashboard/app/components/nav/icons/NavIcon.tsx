import type { ReactNode, SVGProps } from 'react'
import './NavIcon.css'

interface NavIconProps extends SVGProps<SVGSVGElement> {
  /** Welk icoon (class-modifier), bv. 'home' → .c-nav-icon--home */
  name: string
  children: ReactNode
}

/**
 * De basis van elk geanimeerd icoon in de navigatie (Figma: icon/… met de
 * variant Hover). De paden komen uit Lucide (dezelfde set als de rest van
 * de app, ISC-licentie), aangevuld met de stukken die bewegen: een deur, een
 * kalenderblad, een extra bericht …
 * Altijd decoratief: de link of knop heeft al een naam, dus aria-hidden
 * (→ les Accessibility). Geen fill- of stroke-attributen: CSS zet ze, met
 * currentColor, zodat dark mode en de actieve kleur vanzelf werken
 * (→ les SVG).
 *
 * Interactie 'Icoon speelt' (→ les Micro interactions):
 *   trigger  hover (muis), focus met het toetsenbord of een vinger die
 *            de link indrukt
 *   rules    elk icoon doet één ding dat bij de pagina past (de deur van
 *            Start gaat open, het tandwiel draait één tand …)
 *   feedback de beweging zelf, 250ms ease-out; bij loslaten terug
 *   loops    geen: één keer per hover. Reduced motion = stilstaan.
 */
export function NavIcon({ name, children, ...rest }: NavIconProps) {
  // ...rest: een icoon kan zelf iets extra meegeven, bv. een
  // data-attribuut en events (RotateCcwIcon)
  return (
    <svg
      {...rest}
      className={`c-nav-icon c-nav-icon--${name}`}
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      {children}
    </svg>
  )
}
