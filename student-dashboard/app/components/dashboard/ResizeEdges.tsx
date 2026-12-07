import {
  startTransition,
  useRef,
  type PointerEvent,
  type RefObject,
} from 'react'
import {
  HEIGHT_LABELS,
  HEIGHT_SPAN,
  WIDTH_LABELS,
  WIDTH_SPAN,
  type CardHeight,
  type CardSize,
  type CardWidth,
} from '~/lib/dashboard'
import './ResizeEdges.css'

/** Aan welke rand je trekt: links/rechts = breedte, onder = hoogte,
    een hoek = beide */
type Edge = 'links' | 'rechts' | 'onder' | 'hoek-links' | 'hoek-rechts'

const EDGES: Edge[] = ['links', 'rechts', 'onder', 'hoek-links', 'hoek-rechts']

/** Links trekken = breder naar links: daar staat de pointer na het loslaten */
const isLeft = (edge: Edge) => edge === 'links' || edge === 'hoek-links'
/** Enkel de breedte (geen hoogte) */
const isSide = (edge: Edge) => edge === 'links' || edge === 'rechts'

/** Wat je bij het indrukken meet: het vak nu, en de maat van één kolom/rij */
interface DragStart {
  edge: Edge
  x: number
  y: number
  width: number
  height: number
  column: number
  row: number
  gap: number
}

/** De maat van de kaart tijdens het trekken (px), en het formaat dat ze
    krijgt als je loslaat */
export interface LiveSize {
  width: number
  height: number
  /** De hoogte bij het indrukken: zoveel telt de kaart mee in het raster */
  startHeight: number
  size: CardSize
  /** Links trekken: de kaart groeit vanaf de rechterkant */
  fromRight: boolean
}

/** Breedte of hoogte in px van `span` kolommen of rijen, met de gaten ertussen */
function spanSize(cell: number, span: number, gap: number) {
  return span * cell + (span - 1) * gap
}

/** De optie waarvan de maat het dichtst bij `value` ligt */
function nearest<T extends string>(
  spans: Record<T, number>,
  cell: number,
  gap: number,
  value: number,
): T {
  const options = Object.keys(spans) as T[]
  return options.reduce((best, option) =>
    Math.abs(spanSize(cell, spans[option], gap) - value) <
    Math.abs(spanSize(cell, spans[best], gap) - value)
      ? option
      : best,
  )
}

const clamp = (value: number, min: number, max: number) =>
  Math.min(Math.max(value, min), max)

interface ResizeEdgesProps {
  size: CardSize
  /** Het vak van de kaart: om te meten bij het indrukken */
  slotRef: RefObject<HTMLDivElement | null>
  /** De maat tijdens het trekken (CardSlot geeft ze aan de kaart zelf) */
  live: LiveSize | null
  onLive: (live: LiveSize | null) => void
  onResize: (size: CardSize) => void
}

/**
 * Schalen met hoekpunten, zoals in Figma of Canva (enkel op een groot
 * scherm, CSS): ze verschijnen pas als je een kaart kiest. Een bekend
 * patroon = pattern affordance (→ les Affordances). Links én rechts: een
 * kaart tegen de rechterrand van het scherm kan zo ook breder worden (naar
 * links). Geen hoekpunten boven: een kaart groeit naar onder, en een
 * hoekpunt dat niets doet zou een false affordance zijn.
 * Enkel voor de muis/pen/vinger en dus aria-hidden: wie niet kan slepen,
 * gebruikt 'Formaat' in de bewerkbalk (WCAG 2.5.7, → les Accessibility).
 *
 * Interactie 'Formaat kiezen' (→ les Micro interactions):
 *   trigger  een rand of de hoek indrukken en trekken
 *   rules    breedte ⅓, ½, ⅔ of alles; hoogte 1, 2 of 3 rijen; het
 *            dichtstbijzijnde formaat wint. Links of rechts = enkel de
 *            breedte, onder = enkel de hoogte, een hoek = allebei.
 *   feedback hoekpunten verschijnen bij kiezen; het hoekpunt onder de muis
 *            wordt groter en vol; de cursor van een vensterrand; de kaart
 *            zelf volgt de pointer (zoals een venster), met het formaat
 *            erin; na loslaten glijdt ze naar dat formaat (view transition
 *            vanaf de maat waar je losliet: geen sprong terug)
 *   loops    het formaat blijft bewaard na 'Klaar'
 */
export function ResizeEdges({
  size,
  slotRef,
  live,
  onLive,
  onResize,
}: ResizeEdgesProps) {
  const dragStart = useRef<DragStart | null>(null)

  function startResize(edge: Edge, event: PointerEvent<HTMLDivElement>) {
    if (event.button !== 0) return
    const slot = slotRef.current
    // Het grid (de ouder van het vak) kent de ruimte tussen de kaarten
    const grid = slot?.parentElement
    if (!slot || !grid) return
    event.preventDefault() // geen tekst selecteren tijdens het trekken
    const rect = slot.getBoundingClientRect()
    const gap = parseFloat(getComputedStyle(grid).columnGap) || 0
    const columns = WIDTH_SPAN[size.width]
    const rows = HEIGHT_SPAN[size.height]
    event.currentTarget.setPointerCapture(event.pointerId)
    dragStart.current = {
      edge,
      x: event.clientX,
      y: event.clientY,
      width: rect.width,
      height: rect.height,
      column: (rect.width - (columns - 1) * gap) / columns,
      row: (rect.height - (rows - 1) * gap) / rows,
      gap,
    }
  }

  function resize(event: PointerEvent<HTMLDivElement>) {
    const start = dragStart.current
    if (!start) return
    const { edge, column, row, gap } = start
    // Links/rechts verandert enkel de breedte, onder enkel de hoogte.
    // Naar links trekken maakt de kaart breder: het verschil omdraaien.
    const moved = event.clientX - start.x
    const dx = edge === 'onder' ? 0 : isLeft(edge) ? -moved : moved
    const dy = isSide(edge) ? 0 : event.clientY - start.y
    // Het kader volgt de pointer, maar nooit kleiner of groter dan kan
    const width = clamp(
      start.width + dx,
      spanSize(column, WIDTH_SPAN.smal, gap),
      spanSize(column, WIDTH_SPAN.vol, gap),
    )
    const height = clamp(
      start.height + dy,
      spanSize(row, HEIGHT_SPAN.klein, gap),
      spanSize(row, HEIGHT_SPAN.groot, gap),
    )
    onLive({
      width,
      height,
      startHeight: start.height,
      fromRight: isLeft(edge),
      size: {
        width:
          edge === 'onder'
            ? size.width
            : nearest<CardWidth>(WIDTH_SPAN, column, gap, width),
        height: isSide(edge)
          ? size.height
          : nearest<CardHeight>(HEIGHT_SPAN, row, gap, height),
      },
    })
  }

  function endResize() {
    dragStart.current = null
    if (!live) return
    // Het nieuwe formaat én het loslaten van de maat in dezelfde transition:
    // dan is de 'oude' foto van de view transition de kaart zoals je ze
    // losliet, en glijdt ze van daar naar het formaat. Een gewone setState
    // zou de kaart eerst terug laten springen (→ les View transitions).
    onResize(live.size)
    startTransition(() => onLive(null))
  }

  function cancelResize() {
    dragStart.current = null
    onLive(null)
  }

  return (
    <div className="c-resize-edges" aria-hidden="true">
      {EDGES.map(edge => (
        <div
          key={edge}
          className="c-resize-edges__edge"
          data-rand={edge}
          onPointerDown={event => startResize(edge, event)}
          onPointerMove={resize}
          onPointerUp={endResize}
          onPointerCancel={cancelResize}
        >
          <span className="c-resize-edges__handle" />
        </div>
      ))}

      {live && (
        <div className="c-resize-edges__preview">
          <span className="c-resize-edges__label">
            {WIDTH_LABELS[live.size.width]} · {HEIGHT_LABELS[live.size.height]}
          </span>
        </div>
      )}
    </div>
  )
}
