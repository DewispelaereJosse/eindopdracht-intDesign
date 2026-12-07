import { ChevronDown } from 'lucide-react'
import { addTransitionType, startTransition, useState } from 'react'
import { Button } from '../ui/Button'
import './ShowAllButton.css'

interface ShowAllButtonProps {
  /** Hoeveel items de lijst in totaal heeft */
  total: number
  /** Wat er in de lijst staat, in het meervoud: "opdrachten", "lessen" */
  noun: string
  /** Id van de lijst die openklapt (aria-controls) */
  controls: string
}

/**
 * Gsm en tablet, kaart op 'Klein': een accordeon. Dicht toont de kaart
 * enkel haar kop, deze knop klapt de hele lijst ter plekke open. Geen
 * scrollvak in de kaart: daarin blijft je duim hangen in plaats van de
 * pagina te scrollen.
 *
 * Trigger: klik, Enter of Space. Rules: open ↔ dicht. Feedback: de kaart
 * groeit of krimpt vloeiend (view transition 'kaart-uitklappen', start.tsx),
 * het pijltje draait, de tekst wisselt (→ les Micro interactions).
 * De state staat in aria-expanded; CSS (start.css) verbergt de items en
 * toont de knop enkel waar hij zin heeft. Een screen reader hoort
 * "uitgevouwen" of "samengevouwen" (→ les Accessibility).
 */
export function ShowAllButton({ total, noun, controls }: ShowAllButtonProps) {
  const [expanded, setExpanded] = useState(false)

  function toggle() {
    // In een transition: anders springt de kaart (en alles eronder) in
    // één keer naar de nieuwe hoogte. 'in-kaart': de pagina zelf doet niets.
    startTransition(() => {
      addTransitionType('in-kaart')
      addTransitionType('kaart-uitklappen')
      // De richting: openen = een lade, dichtklappen = vervagen (global.css)
      addTransitionType(expanded ? 'kaart-dicht' : 'kaart-open')
      setExpanded(current => !current)
    })
  }

  return (
    // Zoals een accordeon: tekst links, pijltje rechts (het icoon staat
    // daarom niet in de icon-prop, die zet het vooraan)
    <Button
      className="c-show-all"
      aria-expanded={expanded}
      aria-controls={controls}
      onClick={toggle}
    >
      {expanded ? 'Toon minder' : `Toon alle ${total} ${noun}`}
      <ChevronDown aria-hidden="true" />
    </Button>
  )
}
