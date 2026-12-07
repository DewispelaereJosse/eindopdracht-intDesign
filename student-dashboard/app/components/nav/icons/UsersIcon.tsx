import { NavIcon } from './NavIcon'
import './UsersIcon.css'

/** Klas: de twee personen gaan naast elkaar staan (Lucide 'users') */
export function UsersIcon() {
  return (
    <NavIcon name="users">
      {/* De persoon vooraan (Lucide) */}
      <g className="c-nav-icon__person-front">
        <circle cx="9" cy="7" r="4" />
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      </g>
      {/* De persoon erachter (Lucide) + wat achter de eerste verstopt zat */}
      <g className="c-nav-icon__person-back">
        <path d="M16 3.128a4 4 0 0 1 0 7.744" />
        <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
        <path
          className="c-nav-icon__person-hidden"
          d="M16 10.872a4 4 0 1 1 0-7.744"
        />
        <path
          className="c-nav-icon__person-hidden"
          d="M19 15.13 18 15h-6a4 4 0 0 0-4 4v2"
        />
      </g>
    </NavIcon>
  )
}
