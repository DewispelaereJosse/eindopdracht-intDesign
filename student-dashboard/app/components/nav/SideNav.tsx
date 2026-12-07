import { Link, NavLink } from 'react-router'
import { useStudy } from '~/context/StudyContext'
import { progress } from '~/data'
import { Avatar } from '../ui/Avatar'
import { BookIcon } from './icons/BookIcon'
import { CalendarIcon } from './icons/CalendarIcon'
import { GraduationCapIcon } from './icons/GraduationCapIcon'
import { HomeIcon } from './icons/HomeIcon'
import { LogOutIcon } from './icons/LogOutIcon'
import { MessagesIcon } from './icons/MessagesIcon'
import { SettingsIcon } from './icons/SettingsIcon'
import { UsersIcon } from './icons/UsersIcon'
import { Logo } from './Logo'
import { UnreadBadge } from './UnreadBadge'
import './SideNav.css'

const LINKS = [
  { to: '/', label: 'Start', icon: HomeIcon },
  { to: '/agenda', label: 'Agenda', icon: CalendarIcon },
  { to: '/berichten', label: 'Berichten', icon: MessagesIcon },
  { to: '/vakken', label: 'Vakken', icon: BookIcon },
  { to: '/studieoverzicht', label: 'Studieoverzicht', icon: GraduationCapIcon },
  { to: '/klas', label: 'Klas', icon: UsersIcon },
]

/**
 * Navigatie op desktop (Figma: frame 'Navigatie').
 * Navigeren = NavLink: die zet zelf aria-current="page" op de actieve link.
 * Instellingen en Uitloggen dóen iets (een dialog openen), dus dat zijn knoppen.
 * De iconen bewegen bij hover en focus (zie icons/NavIcon).
 */
export function SideNav() {
  const { unreadCount } = useStudy()
  const { firstName } = progress.student

  return (
    <nav className="c-side-nav" aria-label="Hoofdmenu">
      <Link to="/" className="c-side-nav__logo">
        <Logo />
        <span className="text-heading-20">Mijn studie</span>
      </Link>

      <ul className="c-side-nav__menu">
        {LINKS.map(({ to, label, icon: Icon }) => (
          <li key={to}>
            <NavLink to={to} end={to === '/'} className="c-nav-item">
              <Icon />
              <span className="c-nav-item__label">{label}</span>
              {to === '/berichten' && <UnreadBadge count={unreadCount} />}
            </NavLink>
          </li>
        ))}
      </ul>

      <div className="c-side-nav__footer">
        <NavLink to="/profiel" className="c-nav-item c-nav-item--profiel">
          <Avatar initials={firstName.charAt(0)} size="small" />
          <span className="c-nav-item__label">
            {firstName}
            <span className="c-nav-item__meta">Mijn profiel</span>
          </span>
        </NavLink>
        <button
          type="button"
          className="c-nav-item"
          command="show-modal"
          commandfor="instellingen"
        >
          <SettingsIcon />
          <span className="c-nav-item__label">Instellingen</span>
        </button>
        <button
          type="button"
          className="c-nav-item c-nav-item--gevaar"
          command="show-modal"
          commandfor="uitloggen"
        >
          <LogOutIcon />
          <span className="c-nav-item__label">Uitloggen</span>
        </button>
      </div>
    </nav>
  )
}
