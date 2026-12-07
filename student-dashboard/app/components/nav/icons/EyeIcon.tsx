import { NavIcon } from './NavIcon'
import './EyeIcon.css'

/**
 * Bekijken: het ooglid knippert, en de pupil wordt groter (Lucide 'eye').
 * Lucide tekent het oog als één pad. Hier is dat pad in twee gesplitst:
 * het onderste ooglid blijft staan, het bovenste klapt dicht en weer open.
 * Zelfde vorm als Lucide: samen zijn de twee stukken exact het oude pad.
 */
export function EyeIcon() {
  return (
    <NavIcon name="eye">
      <path d="M21.938 12.348a10.75 10.75 0 0 1-19.876 0" />
      <path
        className="c-nav-icon__eyelid"
        d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696"
      />
      <circle className="c-nav-icon__pupil" cx="12" cy="12" r="3" />
    </NavIcon>
  )
}
