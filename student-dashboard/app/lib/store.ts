// Een kleine 'store' bovenop localStorage, voor voorkeuren die moeten blijven
// na een herlaadbeurt. localStorage is "buiten React": React leest zo'n externe
// bron met useSyncExternalStore (bron: react.dev). Geen useEffect + setState
// nodig, en tijdens de build krijgt de pagina eerst de standaardwaarden.
import { useSyncExternalStore } from 'react'

export function createStore<T extends object>(key: string, defaults: T) {
  const listeners = new Set<() => void>()
  let current: T | null = null

  function read(): T {
    if (current) return current
    try {
      const saved = localStorage.getItem(key)
      current = { ...defaults, ...(saved ? JSON.parse(saved) : {}) }
    } catch {
      current = defaults
    }
    return current as T
  }

  function subscribe(listener: () => void) {
    listeners.add(listener)
    return () => {
      listeners.delete(listener)
    }
  }

  function update(change: Partial<T>) {
    current = { ...read(), ...change }
    try {
      localStorage.setItem(key, JSON.stringify(current))
    } catch {
      // Vol of geblokkeerd: de wijziging geldt dan enkel tot je herlaadt
    }
    listeners.forEach(listener => listener())
  }

  function useStore() {
    return useSyncExternalStore(subscribe, read, () => defaults)
  }

  return { read, update, useStore }
}
