import { ViewTransition, type ReactNode } from 'react'

/**
 * Een item in de agenda dat vloeiend verschijnt of verdwijnt bij het aan-
 * of uitvinken van 'Toon: Lessen, Opdrachten, Eigen afspraken'.
 * Enkel bij het type 'laag-wissel' (zie toggleLayer in routes/agenda):
 * - komt erbij  → vervaagt in (laag-in)
 * - gaat weg    → vervaagt uit (laag-uit)
 * - blijft, maar wordt breder of schuift op (een les naast een afspraak
 *   die verdwijnt) → glijdt naar de nieuwe plek (laag-schuif)
 * Ook de delen van het raster zelf (urenkolom, deadlines-rij, uurlijnen)
 * staan erin: wordt de deadlines-rij lager, dan glijdt het raster omhoog
 * in plaats van te verspringen.
 * Bij elke andere wissel (week verspringen, pagina) doet het niets.
 * De animaties staan in global.css.
 */
export function LayerTransition({ children }: { children: ReactNode }) {
  return (
    <ViewTransition
      default="none"
      enter={{ 'laag-wissel': 'laag-in', default: 'none' }}
      exit={{ 'laag-wissel': 'laag-uit', default: 'none' }}
      update={{ 'laag-wissel': 'laag-schuif', default: 'none' }}
    >
      {children}
    </ViewTransition>
  )
}
