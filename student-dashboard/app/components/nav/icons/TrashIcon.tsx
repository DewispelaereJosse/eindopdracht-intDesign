import { NavIcon } from './NavIcon'
import './TrashIcon.css'

/**
 * Verwijderen: het deksel gaat open (Lucide 'trash-2').
 * Extra ten opzichte van Lucide: de rand van de bak (c-nav-icon__rim). In
 * rust ligt die onder het deksel en zie je hem niet. Gaat het deksel open,
 * dan blijft de bak dicht van vorm in plaats van mee te buigen.
 */
export function TrashIcon() {
  return (
    <NavIcon name="trash">
      <path d="M10 11v6" />
      <path d="M14 11v6" />
      <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" />
      <path className="c-nav-icon__rim" d="M5 6h14" />
      <g className="c-nav-icon__lid">
        <path d="M3 6h18" />
        <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
      </g>
    </NavIcon>
  )
}
