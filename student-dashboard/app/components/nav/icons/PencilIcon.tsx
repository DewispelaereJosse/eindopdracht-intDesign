import { NavIcon } from './NavIcon'
import './PencilIcon.css'

/**
 * Kaarten aanpassen: het potlood trekt een lijn van links naar rechts en
 * staat daarna gespiegeld, met de punt naar rechts (Lucide 'pencil').
 * Bij het weggaan van de muis gaat het terug en veegt de lijn weer uit.
 */
export function PencilIcon() {
  return (
    <NavIcon name="pencil">
      {/* Eerst getekend: de lijn ligt ónder het potlood.
          pathLength 1: de lengte is 1, makkelijk om mee te rekenen
          (→ les SVG, lijn tekenen) */}
      <path className="c-nav-icon__drawing" pathLength={1} d="M2.2 21.8h19.6" />
      <g className="c-nav-icon__pencil">
        <path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z" />
        <path d="m15 5 4 4" />
      </g>
    </NavIcon>
  )
}
