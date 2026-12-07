import { NavIcon } from './NavIcon'
import './HomeIcon.css'

/** Start: de deur van het huis gaat open (Lucide 'house') */
export function HomeIcon() {
  return (
    <NavIcon name="home">
      {/* Het donker achter de deur: wordt breder als ze opengaat */}
      <rect
        className="c-nav-icon__inside"
        x="9"
        y="12"
        width="6"
        height="9"
        rx="1"
      />
      {/* De deuropening (Lucide) */}
      <path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8" />
      {/* De deur zelf: draait open rond het scharnier links */}
      <path
        className="c-nav-icon__door"
        d="M9 21v-8a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v8"
      />
      {/* Het huis (Lucide) */}
      <path d="M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
    </NavIcon>
  )
}
