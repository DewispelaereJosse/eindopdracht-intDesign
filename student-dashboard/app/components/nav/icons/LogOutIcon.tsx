import { NavIcon } from './NavIcon'
import './LogOutIcon.css'

/** Uitloggen: de pijl gaat nog wat verder naar buiten (Lucide 'log-out') */
export function LogOutIcon() {
  return (
    <NavIcon name="logout">
      <g className="c-nav-icon__arrow">
        <path d="m16 17 5-5-5-5" />
        <path d="M21 12H9" />
      </g>
      <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
    </NavIcon>
  )
}
