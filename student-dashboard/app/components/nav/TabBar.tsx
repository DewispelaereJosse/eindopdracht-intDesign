import { Ellipsis } from 'lucide-react'
import { Link, NavLink, useLocation } from 'react-router'
import { useStudy } from '~/context/StudyContext'
import { BookIcon } from './icons/BookIcon'
import { CalendarIcon } from './icons/CalendarIcon'
import { HomeIcon } from './icons/HomeIcon'
import { MessagesIcon } from './icons/MessagesIcon'
import { UnreadBadge } from './UnreadBadge'
import './TabBar.css'

const LINKS = [
  { to: '/', label: 'Start', icon: HomeIcon },
  { to: '/agenda', label: 'Agenda', icon: CalendarIcon },
  { to: '/vakken', label: 'Vakken', icon: BookIcon },
  { to: '/berichten', label: 'Berichten', icon: MessagesIcon },
]

// Pagina's die op gsm onder "Meer" zitten
const MORE_PATHS = ['/meer', '/studieoverzicht', '/klas', '/profiel']

/**
 * Navigatie op gsm (Figma: component 'Tabbalk'): onderaan, binnen bereik van
 * je duim. "Meer" bundelt de minder gebruikte pagina's.
 */
export function TabBar() {
  const { unreadCount } = useStudy()
  const { pathname } = useLocation()
  const isMoreActive = MORE_PATHS.some(path => pathname.startsWith(path))

  return (
    <nav className="c-tab-bar" aria-label="Hoofdmenu">
      <ul className="c-tab-bar__list">
        {LINKS.map(({ to, label, icon: Icon }) => (
          <li key={to}>
            <NavLink to={to} end={to === '/'} className="c-tab-bar__item">
              <span className="c-tab-bar__icon">
                <Icon />
                {to === '/berichten' && <UnreadBadge count={unreadCount} />}
              </span>
              {label}
            </NavLink>
          </li>
        ))}
        <li>
          {/* aria-current="true": je zit in dit deel, niet op de pagina Meer zelf */}
          <Link
            to="/meer"
            className="c-tab-bar__item"
            aria-current={isMoreActive ? 'true' : undefined}
          >
            <span className="c-tab-bar__icon">
              <Ellipsis aria-hidden="true" />
            </span>
            Meer
          </Link>
        </li>
      </ul>
    </nav>
  )
}
