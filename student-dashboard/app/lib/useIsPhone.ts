// Schermbreedte in JavaScript, voor keuzes die JS moet maken (welke
// weergave, hoeveel dagen, toon ik een terug-knop); al de rest regelt CSS
// met dezelfde grenzen.
import { useSyncExternalStore } from 'react'

/** Gsm: smaller dan de tablet-breakpoint (zoals in de CSS) */
const PHONE = '(width < 48rem)'

/** Per media query één vaste subscribe-functie: krijgt useSyncExternalStore
    elke render een nieuwe, dan meldt hij zich telkens opnieuw aan */
const subscribers = new Map<string, (onChange: () => void) => () => void>()

function subscribeTo(query: string) {
  let subscribe = subscribers.get(query)
  if (!subscribe) {
    // Opnieuw renderen als het scherm de grens over gaat (bv. draaien)
    subscribe = onChange => {
      const list = matchMedia(query)
      list.addEventListener('change', onChange)
      return () => list.removeEventListener('change', onChange)
    }
    subscribers.set(query, subscribe)
  }
  return subscribe
}

/**
 * Klopt deze media query nu? De schermbreedte is iets buiten React:
 * useSyncExternalStore leest ze en luistert naar wijzigingen (bron:
 * react.dev, "Subscribing to a browser API"). De derde functie geldt voor
 * de HTML uit de build: daar is er geen scherm, dus 'nee'.
 */
export function useMediaQuery(query: string) {
  return useSyncExternalStore(
    subscribeTo(query),
    () => matchMedia(query).matches,
    () => false,
  )
}

/** Is het scherm een gsm? */
export function useIsPhone() {
  return useMediaQuery(PHONE)
}
