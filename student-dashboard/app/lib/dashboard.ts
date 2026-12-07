// Hoe Start eruitziet (Figma: 'Kaarten aanpassen'): volgorde van de kaarten,
// indeling en per kaart een versiering. Bewaard in localStorage.
import { createStore } from './store'

export type CardId = 'lesrooster' | 'opdrachten' | 'resultaten' | 'berichten'
export type Layout = 'standaard' | 'gelijk' | 'drie-kolommen'
export type MobileLayout = 'volledig' | 'compact'

/** Breedte op een groot scherm: een deel van de 6 kolommen (⅓, ½, ⅔, alles) */
export type CardWidth = 'smal' | 'half' | 'breed' | 'vol'
/** Hoogte op een groot scherm: 1, 2 of 3 rijen */
export type CardHeight = 'klein' | 'middel' | 'groot'
/** Hoogte op gsm (de breedte is daar altijd het hele scherm) */
export type MobileHeight = 'klein' | 'groot'

export interface CardSize {
  width: CardWidth
  height: CardHeight
}

export type DecorKind = 'geen' | 'kleur' | 'afbeelding'
export type DecorColor =
  'paars' | 'blauw' | 'turquoise' | 'roze' | 'bruin' | 'grijs'
export type DecorImage = 'bergen' | 'golven' | 'stippen' | 'eigen'
export type DecorPosition = 'links' | 'rechts' | 'boven' | 'onder' | 'volledig'
export type Transparency = 0 | 20 | 40 | 60 | 80 | 90

export interface Decoration {
  kind: DecorKind
  color: DecorColor
  image: DecorImage
  /** Eigen foto als data-URL (verkleind), enkel als image = 'eigen' */
  customImage?: string
  position: DecorPosition
  transparency: Transparency
}

export interface DashboardState {
  order: CardId[]
  /** Voorinstelling (Indelingspaneel). Geldt zolang sizes leeg is. */
  layout: Layout
  mobileLayout: MobileLayout
  decorations: Partial<Record<CardId, Decoration>>
  /** Zelf gekozen formaten. Leeg = de formaten van de voorinstelling. */
  sizes: Partial<Record<CardId, CardSize>>
  /** Zelf gekozen hoogte op gsm, per kaart. Anders die van mobileLayout. */
  mobileHeights: Partial<Record<CardId, MobileHeight>>
}

export const CARD_NAMES: Record<CardId, string> = {
  lesrooster: 'Lesrooster',
  opdrachten: 'Opdrachten',
  resultaten: 'Resultaten per vak',
  berichten: 'Berichten',
}

export const NO_DECORATION: Decoration = {
  kind: 'geen',
  color: 'paars',
  image: 'bergen',
  position: 'links',
  transparency: 0,
}

export const DEFAULT_DASHBOARD: DashboardState = {
  order: ['lesrooster', 'opdrachten', 'resultaten', 'berichten'],
  layout: 'standaard',
  // Gsm: standaard Compact (elke kaart Klein = een voorproefje met
  // 'Toon alle'), anders is Start op gsm ±4 schermen lang
  mobileLayout: 'compact',
  decorations: {},
  sizes: {},
  mobileHeights: {},
}

/** Hoeveel van de 6 kolommen elke breedte inneemt (zie start.css) */
export const WIDTH_SPAN: Record<CardWidth, number> = {
  smal: 2,
  half: 3,
  breed: 4,
  vol: 6,
}

/** Hoeveel rijen elke hoogte inneemt */
export const HEIGHT_SPAN: Record<CardHeight, number> = {
  klein: 1,
  middel: 2,
  groot: 3,
}

export const WIDTH_LABELS: Record<CardWidth, string> = {
  smal: 'Smal',
  half: 'Half',
  breed: 'Breed',
  vol: 'Volledig',
}

export const HEIGHT_LABELS: Record<CardHeight, string> = {
  klein: 'Klein',
  middel: 'Middel',
  groot: 'Groot',
}

/** De indelingen van het Indelingspaneel = breedtes per plaats (1e … 4e) */
const PRESET_WIDTHS: Record<Layout, CardWidth[]> = {
  // links breed, rechts smal
  standaard: ['breed', 'smal', 'breed', 'smal'],
  gelijk: ['half', 'half', 'half', 'half'],
  // drie naast elkaar, de vierde over de volle breedte
  'drie-kolommen': ['smal', 'smal', 'smal', 'vol'],
}

/**
 * Het formaat van elke kaart. Zelf gekozen formaten gaan voor; anders volgt
 * de kaart de voorinstelling, volgens haar plaats in de volgorde.
 * Berekend tijdens het renderen, niet bewaard (→ les React intro).
 */
export function sizesOf(state: DashboardState): Record<CardId, CardSize> {
  const widths = PRESET_WIDTHS[state.layout]
  return Object.fromEntries(
    state.order.map((id, index) => [
      id,
      state.sizes[id] ?? { width: widths[index], height: 'middel' },
    ]),
  ) as Record<CardId, CardSize>
}

/** true als de student zelf formaten koos (dan is geen voorinstelling actief) */
export function hasCustomSizes(state: DashboardState) {
  return Object.keys(state.sizes).length > 0
}

/** De hoogte van een kaart op gsm */
export function mobileHeightOf(
  state: DashboardState,
  id: CardId,
): MobileHeight {
  return (
    state.mobileHeights[id] ??
    (state.mobileLayout === 'compact' ? 'klein' : 'groot')
  )
}

export const TRANSPARENCIES: Transparency[] = [0, 20, 40, 60, 80, 90]

/**
 * Over de volledige kaart moet de laag doorzichtig genoeg zijn, anders haalt
 * de tekst geen AA (Figma: 'Stijlkiezers'): kleur vanaf 80%, afbeelding 90%.
 */
export function minTransparency(decoration: Decoration): Transparency {
  if (decoration.position !== 'volledig') return 0
  return decoration.kind === 'afbeelding' ? 90 : 80
}

/** Zet de transparantie op het minimum als ze te sterk is voor de positie */
export function clampDecoration(decoration: Decoration): Decoration {
  const min = minTransparency(decoration)
  return decoration.transparency < min
    ? { ...decoration, transparency: min }
    : decoration
}

const store = createStore('mijn-studie-start', DEFAULT_DASHBOARD)

export const updateDashboard = store.update
export const useDashboard = store.useStore
