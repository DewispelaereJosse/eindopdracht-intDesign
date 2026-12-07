import {
  useRef,
  useState,
  type CSSProperties,
  type DragEvent,
  type ReactNode,
} from 'react'
import {
  CARD_NAMES,
  type CardId,
  type CardSize,
  type MobileHeight,
} from '~/lib/dashboard'
import { ResizeEdges, type LiveSize } from './ResizeEdges'
import './CardSlot.css'

interface CardSlotProps {
  id: CardId
  isEditing: boolean
  isSelected: boolean
  /** null = niets meer gekozen (nog eens klikken op de gekozen kaart) */
  onSelect: (id: CardId | null) => void
  onDropCard: (from: CardId, to: CardId) => void
  /** Formaat op een groot scherm en hoogte op gsm (start.css leest ze) */
  size: CardSize
  mobileHeight: MobileHeight
  onResize: (id: CardId, size: CardSize) => void
  /** Id van de uitleg bovenaan (klikken, slepen, trekken) */
  hintId: string
  children: ReactNode
}

/**
 * Een plaats in het raster van Start. Buiten de aanpasmodus enkel de kaart.
 * In de aanpasmodus (Figma 'Aanpaskader'), zonder extra knoppen op de kaart:
 * - de kaart zelf is inert: je kan er niets in aanklikken;
 * - kiezen: het hele vak is een toggle button (aria-pressed). Klik = kiezen,
 *   nog eens klikken = niet meer gekozen. Gekozen = volle rand +
 *   hoekpunten, anders gestippeld: vorm, niet enkel kleur;
 * - verplaatsen: de kaart zelf slepen en op een andere kaart neerzetten
 *   wisselt ze. Een klik kiest, slepen verplaatst: de browser start het
 *   slepen pas na een beweging, dus beide werken op hetzelfde vak;
 * - schalen: enkel de gekozen kaart krijgt hoekpunten (ResizeEdges), zoals
 *   in Figma of Canva: eerst kiezen, dan schalen. Tijdens het trekken volgt
 *   de kaart zelf de pointer (data-schalen), boven de andere kaarten.
 * Slepen mag niet de enige manier zijn (WCAG 2.5.7, → les Accessibility):
 * 'Formaat' in de bewerkbalk doet hetzelfde met radio's en knoppen.
 * De uitleg bovenaan de pagina is de signifier (→ les Affordances).
 */
export function CardSlot({
  id,
  isEditing,
  isSelected,
  onSelect,
  onDropCard,
  size,
  mobileHeight,
  onResize,
  hintId,
  children,
}: CardSlotProps) {
  const [isDropTarget, setIsDropTarget] = useState(false)
  const [isDragged, setIsDragged] = useState(false)
  // Schalen: de maat die de pointer bepaalt (px), zolang je trekt
  const [live, setLive] = useState<LiveSize | null>(null)
  const slotRef = useRef<HTMLDivElement>(null)
  const name = CARD_NAMES[id]

  function startDrag(event: DragEvent<HTMLButtonElement>) {
    event.dataTransfer.setData('text/plain', id)
    event.dataTransfer.effectAllowed = 'move'
    // Het sleepbeeld = de hele kaart, vastgehouden waar je ze vastnam:
    // geen sprong onder de cursor
    const slot = slotRef.current
    if (slot) {
      const rect = slot.getBoundingClientRect()
      event.dataTransfer.setDragImage(
        slot,
        event.clientX - rect.left,
        event.clientY - rect.top,
      )
    }
    setIsDragged(true)
  }

  function allowDrop(event: DragEvent<HTMLDivElement>) {
    // Op zichzelf neerzetten kan niet: geen neerzetzone tonen
    if (isDragged) return
    event.preventDefault()
    event.dataTransfer.dropEffect = 'move'
    setIsDropTarget(true)
  }

  function drop(event: DragEvent<HTMLDivElement>) {
    event.preventDefault()
    setIsDropTarget(false)
    const from = event.dataTransfer.getData('text/plain') as CardId
    if (from && from !== id) onDropCard(from, id)
  }

  return (
    <div
      ref={slotRef}
      className="c-card-slot"
      data-bewerken={isEditing || undefined}
      data-neerzetten={isDropTarget || undefined}
      data-gesleept={isDragged || undefined}
      data-breedte={size.width}
      data-hoogte={size.height}
      data-gsm-hoogte={mobileHeight}
      data-schalen={live ? (live.fromRight ? 'links' : 'rechts') : undefined}
      style={
        live
          ? ({
              '--c-card-slot-live-width': `${live.width}px`,
              '--c-card-slot-live-height': `${live.height}px`,
              '--c-card-slot-start-height': `${live.startHeight}px`,
            } as CSSProperties)
          : undefined
      }
      onDragOver={isEditing ? allowDrop : undefined}
      onDragLeave={event => {
        // dragleave volgt ook als je over een kind in het vak beweegt:
        // enkel echt het vak verlaten zet de zone uit
        if (!event.currentTarget.contains(event.relatedTarget as Node)) {
          setIsDropTarget(false)
        }
      }}
      onDrop={isEditing ? drop : undefined}
    >
      {/* inert: geen focus en geen klik in de kaart tijdens het aanpassen */}
      <div className="c-card-slot__card" inert={isEditing}>
        {children}
      </div>

      {isEditing && (
        <>
          <button
            type="button"
            className="c-card-slot__frame"
            aria-pressed={isSelected}
            aria-describedby={hintId}
            draggable
            onClick={() => onSelect(isSelected ? null : id)}
            onDragStart={startDrag}
            onDragEnd={() => setIsDragged(false)}
          >
            <span className="visually-hidden">Kies {name}</span>
          </button>
          {isSelected && (
            <ResizeEdges
              size={size}
              slotRef={slotRef}
              live={live}
              onLive={setLive}
              onResize={next => onResize(id, next)}
            />
          )}
        </>
      )}
    </div>
  )
}
