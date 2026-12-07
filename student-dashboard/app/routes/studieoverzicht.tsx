import { FileText } from 'lucide-react'
import { GraduationCapIcon } from '~/components/nav/icons/GraduationCapIcon'
import { ViewTransition } from 'react'
import { NavLink, Outlet } from 'react-router'
import { PageHeader } from '~/components/ui/PageHeader'
import { useStudy } from '~/context/StudyContext'
import { progress } from '~/data'
import './studieoverzicht.css'

/**
 * Studieoverzicht (Figma: 'Studieoverzicht'), met twee subpagina's.
 * Navigeren = een link (→ les Accessibility): elke tab heeft een eigen URL,
 * dus dit is een <nav> met NavLinks en geen role="tab".
 *
 * Eigen boundaries rond de tabs en de inhoud: een andere tab kiezen laat
 * enkel de inhoud wisselen, de kop van de pagina blijft stilstaan.
 */
export default function StudyOverviewPage() {
  const { program } = progress.student
  const { toSignCount } = useStudy()

  return (
    <>
      {/* De <title> staat in de kindroutes */}
      <PageHeader
        eyebrow={`${program} · ${progress.credits.programTotal} studiepunten`}
        title="Studieoverzicht"
      />
      <ViewTransition default="none">
        <nav className="p-studieoverzicht__tabs" aria-label="Studieoverzicht">
          <NavLink to="/studieoverzicht" end className="p-studieoverzicht__tab">
            <GraduationCapIcon />
            Voortgang
          </NavLink>
          <NavLink
            to="/studieoverzicht/contracten"
            className="p-studieoverzicht__tab"
          >
            <FileText aria-hidden="true" />
            Contracten
            {toSignCount > 0 && (
              <span className="p-studieoverzicht__badge">
                {toSignCount}
                <span className="visually-hidden"> te ondertekenen</span>
              </span>
            )}
          </NavLink>
        </nav>
      </ViewTransition>
      {/* 'in-kaart' (bv. een melding die verdwijnt): geen paginawissel */}
      <ViewTransition
        default="none"
        update={{ 'in-kaart': 'none', default: 'pagina' }}
      >
        <div className="p-studieoverzicht__content">
          <Outlet />
        </div>
      </ViewTransition>
    </>
  )
}
