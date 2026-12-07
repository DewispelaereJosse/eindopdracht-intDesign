import { NavIcon } from './NavIcon'
import './ArrowLeftIcon.css'

/** Pijl naar links: schuift een stukje verder naar links (Lucide
    'arrow-left') */
export function ArrowLeftIcon() {
  return (
    <NavIcon name="arrow-left">
      <g className="c-nav-icon__arrow">
        <path d="m12 19-7-7 7-7" />
        <path d="M19 12H5" />
      </g>
    </NavIcon>
  )
}
