import { useEffect, useRef, useState, type TransitionEvent } from 'react'
import { NavIcon } from './NavIcon'
import './RotateCcwIcon.css'

/**
 * Terugzetten (Lucide 'rotate-ccw'): bij hover of focus draait de pijl één
 * keer rond, tegen de klok in, als een zweepslag. De staart loopt even
 * voor, zodat de boog onderweg korter wordt (RotateCcwIcon.css).
 * Extra ten opzichte van Lucide: pathLength="1" op de boog. Dan is de boog
 * 1 lang, hoe lang hij echt is, en kan de CSS in delen van de boog rekenen
 * (→ les SVG: lijn tekenen met stroke-dasharray en stroke-dashoffset).
 *
 * Loslaten (→ les Micro interactions: state → attribuut → CSS):
 * - nog bezig: de pijl draait vloeiend terug
 * - al rond: hij blijft staan. Na een volle draai ziet hij er hetzelfde
 *   uit als in rust, dus terugzetten zie je niet.
 * Of de draai klaar is, weet CSS niet. Daarom deze state: 'klaar' als de
 * draai eindigt (transitionend), niet meer klaar zodra een nieuwe begint
 * (transitionrun). Op het attribuut data-klaar kiest de CSS de duur.
 */
const HEAD = '--c-rotate-ccw-head'

export function RotateCcwIcon() {
  const [isDone, setIsDone] = useState(false)
  const svgRef = useRef<SVGSVGElement>(null)

  // Een nieuwe draai begint: niet meer klaar. React kent geen
  // onTransitionRun, dus een native listener: iets buiten React, dus een
  // effect met opruimfunctie (→ les React intro).
  useEffect(() => {
    const svg = svgRef.current
    if (!svg) return
    function handleRun(event: globalThis.TransitionEvent) {
      if (event.target === svg && event.propertyName === HEAD) {
        setIsDone(false)
      }
    }
    svg.addEventListener('transitionrun', handleRun)
    return () => svg.removeEventListener('transitionrun', handleRun)
  }, [])

  // De draai is gedaan: op het einde van de heenweg staat de teller op 1
  // (na het terugdraaien op 0). Enkel de teller van de punt op het icoon
  // zelf (events bubbelen).
  function handleEnd(event: TransitionEvent<SVGSVGElement>) {
    const svg = event.currentTarget
    if (event.target !== svg || event.propertyName !== HEAD) return
    if (Number(getComputedStyle(svg).getPropertyValue(HEAD)) === 1) {
      setIsDone(true)
    }
  }

  return (
    <NavIcon
      name="rotate-ccw"
      ref={svgRef}
      data-klaar={isDone || undefined}
      onTransitionEnd={handleEnd}
    >
      <g className="c-nav-icon__spin">
        <path
          className="c-nav-icon__tail"
          pathLength={1}
          d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"
        />
        <path d="M3 3v5h5" />
      </g>
    </NavIcon>
  )
}
