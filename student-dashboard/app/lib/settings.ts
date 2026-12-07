// Instellingen van de student (Figma: 'Instellingen' en 'Kleurenschema').
// Ze komen als data-attributen op <html> (zie root.tsx), zodat tokens.css
// enkel de design tokens hoeft te wisselen.
//
// Waar staan ze?
// - In React-state, gedeeld via context (app-brede data zoals thema en taal,
//   → les React intro). State, en geen externe store: dan kan een wijziging
//   in startTransition, en animeert <ViewTransition> ze (bv. een ander
//   lettertype: eerst maakt de dialoog plaats). Een update van een
//   externe store (useSyncExternalStore) kan React niet in een transition
//   doen: die gebeurt altijd meteen (bron: react.dev).
// - In localStorage, zodat ze een herlaadbeurt overleven (createStore).
import { createContext, useContext, useLayoutEffect, useState } from 'react'
import { createStore } from './store'
import { typeText } from './typeText'

export type Theme = 'licht' | 'donker' | 'systeem'
export type BrandColor = 'paars' | 'blauw' | 'turquoise' | 'roze' | 'eigen'
export type TextSize = 'normaal' | 'groot' | 'extra-groot'
export const FONT_CHOICES = [
  'sama',
  'atkinson',
  'seismic',
  'digibop',
  'coral-pixels',
] as const
export type FontChoice = (typeof FONT_CHOICES)[number]
export type Language = 'nl' | 'en'

export interface Settings {
  theme: Theme
  brand: BrandColor
  /** Kleurcode uit 'Kleurenschema', enkel gebruikt als brand = 'eigen' */
  customColor: string
  neutralGrays: boolean
  highContrast: boolean
  compact: boolean
  /** Figma-variabele agenda/dagen: 1 tot 7 dagen in de agenda */
  agendaDays: number
  font: FontChoice
  textSize: TextSize
  /** Voorleesmodus: bij elke kaart een knop om voor te lezen */
  readAloud: boolean
  language: Language
}

export const DEFAULT_SETTINGS: Settings = {
  theme: 'systeem',
  brand: 'paars',
  customColor: '#736BED',
  neutralGrays: false,
  highContrast: false,
  compact: false,
  agendaDays: 5,
  font: 'sama',
  textSize: 'normaal',
  readAloud: false,
  language: 'nl',
}

/** Enkel de opslag in localStorage (lezen en bewaren) */
const storage = createStore('mijn-studie-instellingen', DEFAULT_SETTINGS)

/**
 * De bewaarde instellingen. Een lettertype dat niet meer bestaat (bv.
 * OpenDyslexic, eerder een keuze) wordt weer het standaardlettertype.
 */
function readSettings(): Settings {
  const saved = storage.read()
  const fontExists = (FONT_CHOICES as readonly string[]).includes(saved.font)
  return fontExists ? saved : { ...saved, font: DEFAULT_SETTINGS.font }
}

interface SettingsValue {
  settings: Settings
  updateSettings: (change: Partial<Settings>) => void
}

export const SettingsContext = createContext<SettingsValue | null>(null)

/**
 * De state zelf, één keer in root.tsx (die zet ze op <html> en geeft ze via
 * SettingsContext door aan de rest van de app).
 */
export function useSettingsState(): SettingsValue {
  // Eerst de standaardwaarden: die staan ook in de HTML uit de build, en
  // bij hydration moeten de eerste render en die HTML gelijk zijn.
  const [settings, setSettings] = useState(DEFAULT_SETTINGS)

  // Daarna de bewaarde instellingen lezen. localStorage is iets buiten
  // React, dus een effect. Een layout effect: dat loopt vóór de browser
  // tekent, zo zie je nooit eerst de standaardwaarden.
  useLayoutEffect(() => {
    setSettings(readSettings())
  }, [])

  // Een ander lettertype: alle tekst verschijnt letter per letter
  // (typeText.ts). Een teller, geen true/false: kies je snel nóg een
  // lettertype, dan begint het typen opnieuw.
  const [typingRun, setTypingRun] = useState(0)

  // Het typen werkt met de tekst in de DOM, iets buiten React, dus een
  // effect. Een layout effect: de letters zijn al verborgen vóór de
  // browser tekent, ook in het beeld dat de view transition vastlegt.
  // De opruimfunctie stopt het typen (nieuwe beurt, of de app sluit).
  useLayoutEffect(() => {
    if (typingRun === 0) return
    return typeText()
  }, [typingRun])

  // Bewaren en tonen. Roep je dit in startTransition op, dan is de nieuwe
  // state deel van die transition (en van de view transition).
  function updateSettings(change: Partial<Settings>) {
    storage.update(change)
    setSettings(readSettings())
    if (change.font && change.font !== settings.font) {
      setTypingRun(run => run + 1)
    }
  }

  return { settings, updateSettings }
}

function useSettingsContext() {
  const value = useContext(SettingsContext)
  if (!value) throw new Error('Instellingen werken enkel binnen root.tsx')
  return value
}

/** De huidige instellingen (lezen) */
export function useSettings() {
  return useSettingsContext().settings
}

/** Een functie om instellingen te wijzigen en te bewaren */
export function useUpdateSettings() {
  return useSettingsContext().updateSettings
}
