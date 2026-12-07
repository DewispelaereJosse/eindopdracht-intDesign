import { ViewTransition, type ReactNode } from 'react'
import { FocusHeading } from './FocusHeading'
import { ReadAloudButton } from './ReadAloudButton'
import './PageHeader.css'

interface PageHeaderProps {
  /** Kleine regel boven de titel, bv. "Goedemorgen, Noor" */
  eyebrow?: ReactNode
  title: string
  icon?: ReactNode
  actions?: ReactNode
}

/**
 * Figma: frame 'Header'. Rechts staat op elke pagina de knop Voorlezen
 * (de hele pagina), gevolgd door de eigen knoppen van de pagina.
 * Verandert de knop ernaast van breedte (Start: 'Kaarten aanpassen' wordt
 * 'Klaar', type 'aanpas-modus'), dan schuift Voorlezen mee in plaats van
 * te verspringen.
 */
export function PageHeader({ eyebrow, title, icon, actions }: PageHeaderProps) {
  return (
    <div className="c-page-header">
      <div className="c-page-header__titles">
        {eyebrow && <p className="text-body-16 text-subtle">{eyebrow}</p>}
        <div className="c-page-header__title">
          {icon}
          <FocusHeading className="c-page-header__h1">{title}</FocusHeading>
        </div>
      </div>
      <div className="c-page-header__actions">
        <ViewTransition
          default="none"
          update={{ 'aanpas-modus': 'knop-schuif', default: 'none' }}
        >
          <ReadAloudButton scope="main" label="Lees deze pagina voor" />
        </ViewTransition>
        {actions}
      </div>
    </div>
  )
}
