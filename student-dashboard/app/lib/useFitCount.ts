import { useEffect, useLayoutEffect, useState, type RefObject } from 'react'

/**
 * Hoeveel items van een lijst passen in een vak met een vaste hoogte?
 *
 * Werkwijze: begin met alles. Loopt de inhoud over (scrollHeight groter dan
 * clientHeight), dan één item minder, en opnieuw meten, tot het past.
 * Dat gebeurt in useLayoutEffect: na de render, maar vóór de browser
 * tekent. Je ziet dus nooit de lijst die niet past.
 *
 * Verandert het vak van maat (ander formaat, venster, lettergrootte) of
 * laadt het lettertype, dan opnieuw vanaf alles. De maat volgen = synchroniseren met iets buiten
 * React, dus een effect met een ResizeObserver (→ les React intro).
 *
 * Het vak moet een hoogte hebben die niet van de inhoud afhangt (bv.
 * `contain: size`). Heeft het die niet, dan loopt het nooit over en blijft
 * alles staan (zoals op gsm).
 */
export function useFitCount(
  ref: RefObject<HTMLElement | null>,
  total: number,
  /** Minstens zoveel items, ook als ze niet passen */
  minimum = 1,
) {
  // round telt elke nieuwe maat: zo start het meten ook opnieuw als count
  // al gelijk was aan total (dezelfde state = geen nieuwe render)
  const [fit, setFit] = useState({ round: 0, count: total })

  useEffect(() => {
    const element = ref.current
    if (!element) return
    const restart = () =>
      setFit(previous => ({ round: previous.round + 1, count: total }))
    const observer = new ResizeObserver(restart)
    observer.observe(element)
    // Het lettertype (Adobe Fonts) laadt soms na de eerste meting. Met
    // andere letters is elke regel anders breed of hoog: opnieuw meten.
    document.fonts.addEventListener('loadingdone', restart)
    return () => {
      observer.disconnect()
      document.fonts.removeEventListener('loadingdone', restart)
    }
  }, [ref, total])

  useLayoutEffect(() => {
    const element = ref.current
    if (!element) return
    const overflows = element.scrollHeight > element.clientHeight + 1
    if (overflows && fit.count > minimum) {
      setFit(previous => ({ ...previous, count: previous.count - 1 }))
    }
  }, [ref, fit, minimum])

  return Math.min(fit.count, total)
}
