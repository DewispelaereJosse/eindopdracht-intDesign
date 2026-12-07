import { useEffect, useRef, ViewTransition, type ReactNode } from 'react'
import { Link, useLocation } from 'react-router'
import './PanelLink.css'

interface PanelLinkProps {
  to: string
  /** Unieke naam: dezelfde naam staat op het paneel dat opengaat */
  name: string
  children: ReactNode
}

/**
 * Rij die een detailpaneel opent (opdracht of toets).
 * - Shared element: rij en paneel hebben dezelfde <ViewTransition name>.
 *   React morpht de rij dan naar het paneel (container transform).
 * - Sluit je het paneel, dan geeft het paneel 'terugNaar' mee in de state
 *   van de navigatie en krijgt deze rij de focus terug (→ les Accessibility).
 */
export function PanelLink({ to, name, children }: PanelLinkProps) {
  const ref = useRef<HTMLAnchorElement>(null)
  const { state } = useLocation()
  const returnTo = (state as { terugNaar?: string } | null)?.terugNaar

  useEffect(() => {
    if (returnTo === name) ref.current?.focus()
  }, [returnTo, name])

  return (
    <ViewTransition name={name} share="uitklappen" default="none">
      <Link ref={ref} to={to} className="c-panel-link">
        {children}
      </Link>
    </ViewTransition>
  )
}
