import { NavIcon } from './NavIcon'
import './CalendarIcon.css'

/** Agenda: het bovenste blad wordt eraf gescheurd (Lucide 'calendar') */
export function CalendarIcon() {
  return (
    <NavIcon name="calendar">
      {/* De kalender (Lucide): blijft hangen, met het volgende blad */}
      <path d="M8 2v3" />
      <path d="M16 2v3" />
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <path d="M3 9h18" />
      {/* Het blad van vandaag: in rust ligt het precies op de kalender */}
      <path
        className="c-nav-icon__sheet"
        d="M3 9h18v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"
      />
    </NavIcon>
  )
}
