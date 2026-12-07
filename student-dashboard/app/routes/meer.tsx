import { ChevronRight, UserRound } from 'lucide-react'
import type { ComponentType, SVGProps } from 'react'
import { Link } from 'react-router'
import { GraduationCapIcon } from '~/components/nav/icons/GraduationCapIcon'
import { LogOutIcon } from '~/components/nav/icons/LogOutIcon'
import { SettingsIcon } from '~/components/nav/icons/SettingsIcon'
import { UsersIcon } from '~/components/nav/icons/UsersIcon'
import { PageHeader } from '~/components/ui/PageHeader'
import './meer.css'

// Studieoverzicht en Klas: dezelfde bewegende iconen als in het hoofdmenu
// (die zetten zelf aria-hidden). Mijn profiel: gewoon Lucide.
const LINKS: {
  to: string
  label: string
  icon: ComponentType<SVGProps<SVGSVGElement>>
}[] = [
  { to: '/studieoverzicht', label: 'Studieoverzicht', icon: GraduationCapIcon },
  { to: '/klas', label: 'Klas', icon: UsersIcon },
  { to: '/profiel', label: 'Mijn profiel', icon: UserRound },
]

/**
 * Meer (Figma: 'Meer (gsm)'): wat niet in de tabbalk past.
 * Navigeren = <Link>, iets doen (dialoog openen) = <button> (→ les Accessibility).
 */
export default function MorePage() {
  return (
    <>
      <title>Meer · Mijn studie</title>
      <PageHeader title="Meer" />

      <nav aria-label="Meer">
        <ul className="p-meer__list">
          {LINKS.map(({ to, label, icon: Icon }) => (
            <li key={to}>
              <Link to={to} className="p-meer__item">
                <Icon aria-hidden="true" />
                <span>{label}</span>
                <ChevronRight className="p-meer__chevron" aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <ul className="p-meer__list">
        <li>
          <button
            type="button"
            className="p-meer__item"
            command="show-modal"
            commandfor="instellingen"
          >
            <SettingsIcon />
            <span>Instellingen</span>
          </button>
        </li>
        <li>
          <button
            type="button"
            className="p-meer__item p-meer__item--danger"
            command="show-modal"
            commandfor="uitloggen"
          >
            <LogOutIcon />
            <span>Uitloggen</span>
          </button>
        </li>
      </ul>
    </>
  )
}
