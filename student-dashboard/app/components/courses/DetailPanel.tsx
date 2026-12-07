import { X } from 'lucide-react'
import { useEffect, useId, ViewTransition, type ReactNode } from 'react'
import { Link, useNavigate } from 'react-router'
import { FocusHeading } from '../ui/FocusHeading'
import '../ui/IconButton.css'
import './DetailPanel.css'

interface DetailPanelProps {
  /** Zelfde naam als de rij die het paneel opende (shared element) */
  name: string
  badge: ReactNode
  title: string
  /** Waar 'Sluiten' naartoe gaat: de vakpagina */
  closeTo: string
  children: ReactNode
}

/**
 * Figma: 'Opdrachtpaneel' en 'Toetspaneel'. Het paneel heeft een eigen URL,
 * dus sluiten = terug navigeren: een link, geen knop. Esc sluit ook.
 */
export function DetailPanel({
  name,
  badge,
  title,
  closeTo,
  children,
}: DetailPanelProps) {
  const navigate = useNavigate()
  const titleId = useId()
  const returnState = { terugNaar: name }

  // Esc = een event listener op document: iets buiten React, dus een effect
  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      const inDialog = (event.target as Element | null)?.closest?.('dialog')
      if (event.key === 'Escape' && !inDialog) {
        navigate(closeTo, { state: { terugNaar: name } })
      }
    }
    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [navigate, closeTo, name])

  return (
    <ViewTransition name={name} share="uitklappen" default="none">
      <article className="c-detail-panel" aria-labelledby={titleId}>
        <div className="c-detail-panel__header">
          <div className="c-detail-panel__titles">
            {/* De badge krijgt de status als key: wisselt ze, dan 'popt' hij */}
            <div className="c-detail-panel__badge">{badge}</div>
            <FocusHeading level={2} id={titleId} className="text-heading-24">
              {title}
            </FocusHeading>
          </div>
          <Link
            to={closeTo}
            state={returnState}
            className="c-icon-button"
            aria-label="Sluiten"
          >
            <X aria-hidden="true" />
          </Link>
        </div>
        {children}
      </article>
    </ViewTransition>
  )
}
