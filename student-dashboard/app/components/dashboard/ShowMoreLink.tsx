import type { ReactNode } from 'react'
import { ArrowRightIcon } from '../nav/icons/ArrowRightIcon'
import { ButtonLink } from '../ui/Button'
import './ShowMoreLink.css'

interface ShowMoreLinkProps {
  /** De pagina met alles, bv. /agenda */
  to: string
  /** Wat er nog is en waar je naartoe gaat: "Nog 1 les, open de agenda" */
  children: ReactNode
}

/**
 * Gsm en tablet, kaart op 'Klein': de kaart toont de eerste 3 items (een
 * voorproefje), deze link brengt je naar de pagina met alles. Geen
 * scrollvak in de kaart: daarin blijft je duim hangen in plaats van de
 * pagina te scrollen. Navigeren = een link (→ les Accessibility), in
 * dezelfde stijl als 'Alle berichten' (geen nieuwe stijl per kaart).
 * Wanneer de link verschijnt, beslist start.css.
 */
export function ShowMoreLink({ to, children }: ShowMoreLinkProps) {
  return (
    <p className="c-show-more">
      <ButtonLink to={to} icon={ArrowRightIcon}>
        {children}
      </ButtonLink>
    </p>
  )
}
