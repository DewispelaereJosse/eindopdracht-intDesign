import { useId, type ReactNode } from 'react'
import { Link } from 'react-router'
import type { Decoration } from '~/lib/dashboard'
import { useSettings } from '~/lib/settings'
import { CardDecoration } from './CardDecoration'
import { ReadAloudButton } from './ReadAloudButton'
import './Card.css'

interface CardProps {
  title: string
  subtitle?: ReactNode
  actions?: ReactNode
  children: ReactNode
  className?: string
  /** De hele kaart linkt naar deze pagina (bv. Lesrooster → /agenda) */
  to?: string
  /** Verborgen extra uitleg bij de link, bv. "naar de agenda" */
  linkHint?: string
  decoration?: Decoration
}

/**
 * Een kaart is een <section> met een titel. Dankzij aria-labelledby wordt ze
 * een landmark met een naam (→ les Accessibility).
 *
 * Met `to` is de titel een link waarvan ::after over de hele kaart ligt
 * (stretched link). Zo is de hele kaart klikbaar zonder een link rond alles
 * te zetten: knoppen en links in de kaart blijven gewone, aparte controls
 * (nooit een button in een link, → les Accessibility).
 */
export function Card({
  title,
  subtitle,
  actions,
  children,
  className,
  to,
  linkHint,
  decoration,
}: CardProps) {
  const titleId = useId()
  const { readAloud } = useSettings()

  return (
    <section
      className={['c-card', className].filter(Boolean).join(' ')}
      aria-labelledby={titleId}
      data-link={to ? true : undefined}
    >
      {decoration && <CardDecoration decoration={decoration} />}
      <div className="c-card__header">
        <div className="c-card__titles">
          <h2 id={titleId} className="text-heading-20">
            {to ? (
              <Link to={to} className="c-card__link">
                {title}
                {linkHint && (
                  <span className="visually-hidden">, {linkHint}</span>
                )}
              </Link>
            ) : (
              title
            )}
          </h2>
          {subtitle && <p className="text-body-14 text-subtle">{subtitle}</p>}
        </div>
        {(actions || readAloud) && (
          <div className="c-card__actions">
            {actions}
            {readAloud && (
              <ReadAloudButton scope="section" label={`Lees ${title} voor`} />
            )}
          </div>
        )}
      </div>
      {children}
    </section>
  )
}
