// Aanpassen = een kaart versieren (kleur of afbeelding): een penseel. Het
// palet hoort bij Eigen kleur in Instellingen (één icoon = één betekenis)
import { LayoutGrid, Move, Paintbrush, Scaling, X } from 'lucide-react'
import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
  type PointerEvent,
} from 'react'
import './EditBar.css'

interface Offset {
  x: number
  y: number
}

interface EditBarProps {
  /** Zonder gekozen kaart is 'Aanpassen' uitgeschakeld */
  canCustomize: boolean
  selectedName?: string
  onCancel: () => void
}

/** Zoveel ruimte blijft er altijd tussen de balk en de rand van het scherm */
const EDGE = 8
/** Pijltjestoets = 16px, met Shift 64px (op het 8px-raster) */
const STEP = 16
const BIG_STEP = 64

/**
 * Hou de balk binnen het scherm. `rect` is waar de balk nu staat, met de
 * huidige verschuiving `current`; `next` is de gewenste verschuiving.
 */
function clampOffset(rect: DOMRect, current: Offset, next: Offset): Offset {
  // Waar de balk zou staan zonder verschuiving
  const baseLeft = rect.left - current.x
  const baseTop = rect.top - current.y
  const minX = EDGE - baseLeft
  const maxX = window.innerWidth - EDGE - rect.width - baseLeft
  const minY = EDGE - baseTop
  const maxY = window.innerHeight - EDGE - rect.height - baseTop
  return {
    x: Math.min(Math.max(next.x, minX), maxX),
    y: Math.min(Math.max(next.y, minY), maxY),
  }
}

/**
 * Figma: 'Aanpasbalk'. Vervangt de tabbalk tijdens het aanpassen (de tabbalk
 * verbergt zich via :has() in AppLayout.css).
 * - Aanpassen opent de dialoog 'Kaart aanpassen' (invoker command).
 * - Formaat opent het Formaatpaneel van de gekozen kaart (popover): breedte,
 *   hoogte en plaats zonder te slepen (WCAG 2.5.7).
 * - Indeling opent het Indelingspaneel (popover, Esc en klik ernaast sluiten).
 * - Met de greep sleep je de balk vrij over het scherm, zodat hij nooit een
 *   kaart bedekt. Toetsenbord: pijltjes verplaatsen, Home zet hem terug.
 *
 * Interactie 'Balk verplaatsen' (→ les Micro interactions):
 *   trigger  greep indrukken (muis, touch, pen) of pijltjestoets op de greep
 *   rules    de balk volgt de pointer 1-op-1, blijft altijd binnen het scherm
 *   feedback cursor grab → grabbing, de greep kleurt, de balk 'licht op'
 *   loops    de plek blijft staan zolang je aanpast
 */
export function EditBar({
  canCustomize,
  selectedName,
  onCancel,
}: EditBarProps) {
  const [offset, setOffset] = useState<Offset>({ x: 0, y: 0 })
  const [isDragging, setIsDragging] = useState(false)
  const panelRef = useRef<HTMLDivElement>(null)
  // Waar de pointer en de balk stonden bij het indrukken
  const dragStart = useRef<{ pointer: Offset; offset: Offset } | null>(null)

  /** Verschuif naar `next`, maar nooit buiten het scherm */
  function moveTo(next: Offset) {
    const panel = panelRef.current
    if (!panel) return
    setOffset(current =>
      clampOffset(panel.getBoundingClientRect(), current, next),
    )
  }

  // Wordt het venster kleiner, dan schuift de balk mee naar binnen.
  // Synchroniseren met iets buiten React (het venster) = een effect.
  useEffect(() => {
    function keepInside() {
      const panel = panelRef.current
      if (!panel) return
      setOffset(current =>
        clampOffset(panel.getBoundingClientRect(), current, current),
      )
    }
    window.addEventListener('resize', keepInside)
    return () => window.removeEventListener('resize', keepInside)
  }, [])

  function startDrag(event: PointerEvent<HTMLButtonElement>) {
    // Pointer capture: ook als de pointer de greep verlaat (snel slepen),
    // blijven de move- en up-events naar de greep komen
    event.currentTarget.setPointerCapture(event.pointerId)
    dragStart.current = {
      pointer: { x: event.clientX, y: event.clientY },
      offset,
    }
    setIsDragging(true)
  }

  function drag(event: PointerEvent<HTMLButtonElement>) {
    const start = dragStart.current
    if (!start) return
    moveTo({
      x: start.offset.x + event.clientX - start.pointer.x,
      y: start.offset.y + event.clientY - start.pointer.y,
    })
  }

  function endDrag() {
    dragStart.current = null
    setIsDragging(false)
  }

  function moveWithKeys(event: KeyboardEvent<HTMLButtonElement>) {
    const step = event.shiftKey ? BIG_STEP : STEP
    const moves: Record<string, Offset> = {
      ArrowLeft: { x: offset.x - step, y: offset.y },
      ArrowRight: { x: offset.x + step, y: offset.y },
      ArrowUp: { x: offset.x, y: offset.y - step },
      ArrowDown: { x: offset.x, y: offset.y + step },
      Home: { x: 0, y: 0 },
    }
    const next = moves[event.key]
    if (!next) return
    event.preventDefault() // anders scrollt de pagina mee
    moveTo(next)
  }

  return (
    // Binnenkomen en weggaan: de <ViewTransition> rond deze balk staat in
    // start.tsx, rechtstreeks in de voorwaarde {draft && …}
    <div className="c-edit-bar">
      <div
        ref={panelRef}
        className="c-edit-bar__panel"
        role="group"
        aria-label="Kaarten aanpassen"
        data-slepen={isDragging || undefined}
        style={
          {
            '--c-edit-bar-x': `${offset.x}px`,
            '--c-edit-bar-y': `${offset.y}px`,
          } as CSSProperties
        }
      >
        <button
          type="button"
          className="c-edit-bar__grip"
          aria-label="Verplaats de balk"
          aria-describedby="bewerkbalk-greep-hint"
          onPointerDown={startDrag}
          onPointerMove={drag}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
          onKeyDown={moveWithKeys}
        >
          <Move aria-hidden="true" />
        </button>
        <p id="bewerkbalk-greep-hint" className="visually-hidden">
          Sleep, of gebruik de pijltjestoetsen. Home zet de balk terug.
        </p>

        <button
          type="button"
          className="c-edit-bar__action"
          command="show-modal"
          commandfor="kaart-aanpassen"
          disabled={!canCustomize}
          aria-describedby="bewerkbalk-hint"
        >
          <Paintbrush aria-hidden="true" />
          Aanpassen
        </button>
        <button
          type="button"
          className="c-edit-bar__action"
          popoverTarget="formaat"
          disabled={!canCustomize}
          aria-describedby="bewerkbalk-hint"
        >
          <Scaling aria-hidden="true" />
          Formaat
        </button>
        <button
          type="button"
          className="c-edit-bar__action"
          popoverTarget="indeling"
        >
          <LayoutGrid aria-hidden="true" />
          Indeling
        </button>
        <button type="button" className="c-edit-bar__action" onClick={onCancel}>
          <X aria-hidden="true" />
          Annuleren
        </button>

        <p id="bewerkbalk-hint" className="visually-hidden">
          {selectedName ? `Past ${selectedName} aan.` : 'Kies eerst een kaart.'}
        </p>
      </div>
    </div>
  )
}
