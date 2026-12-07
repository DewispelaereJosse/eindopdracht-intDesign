import { useId } from 'react'
import { NavIcon } from './NavIcon'
import './MailIcon.css'

// De V van de envelop (Lucide 'mail'): de voorkant, en dicht ook de klep
const FOLD = 'm22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7'

/**
 * Bericht sturen: de klep gaat open en er piekt een brief uit
 * (Lucide 'mail' + een klep en een brief).
 * Volgorde van tekenen = wat onder ligt (→ les SVG, geen z-index):
 * 1. de envelop (achterkant)
 * 2. de klep: dicht ligt ze precies op de V, open wijst ze naar boven
 * 3. de brief, enkel te zien boven de V (clipPath): wat nog in de envelop
 *    zit, verdwijnt achter de voorkant
 * 4. de V (voorkant), die altijd blijft staan
 * De id van de clipPath komt van useId(): uniek, ook als het icoon vaker
 * op de pagina staat (een envelop per docent).
 */
export function MailIcon() {
  const clipId = useId()

  return (
    <NavIcon name="mail">
      <defs>
        {/* Alles boven de V: de opening van de envelop en erboven */}
        <clipPath id={clipId}>
          <polygon points="0 -6 24 -6 24 7 22 7 12 13.4 2 7 0 7" />
        </clipPath>
      </defs>
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <path className="c-nav-icon__flap" d={FOLD} />
      <g clipPath={`url(#${clipId})`}>
        {/* Een leeg blad, even breed als de envelop (x 2–22), met dezelfde
            hoeken (rx 2) en dezelfde lijndikte (2, van NavIcon). In de
            envelop vallen de zijkanten dus samen met die van de envelop.
            Hoog genoeg (18) om open nog tot onder de V te reiken: anders
            zie je een gat tussen de brief en de voorkant. */}
        <rect
          className="c-nav-icon__letter"
          x="2"
          y="14"
          width="20"
          height="18"
          rx="2"
        />
      </g>
      <path d={FOLD} />
    </NavIcon>
  )
}
