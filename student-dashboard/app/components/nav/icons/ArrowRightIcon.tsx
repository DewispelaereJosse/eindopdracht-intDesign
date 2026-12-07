import { NavIcon } from './NavIcon'
import './ArrowRightIcon.css'

/** Pijl naar rechts: schuift een stukje verder naar rechts (Lucide
    'arrow-right') */
export function ArrowRightIcon() {
  return (
    <NavIcon name="arrow-right">
      <g className="c-nav-icon__arrow">
        <path d="M5 12h14" />
        <path d="m12 5 7 7-7 7" />
      </g>
    </NavIcon>
  )
}
