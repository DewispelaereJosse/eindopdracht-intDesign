import { useRef } from 'react'
import type { Layout, MobileLayout } from '~/lib/dashboard'
import './LayoutPanel.css'

const DESKTOP: { value: Layout; label: string; tiles: number }[] = [
  { value: 'standaard', label: 'Standaard', tiles: 4 },
  { value: 'gelijk', label: 'Gelijk', tiles: 4 },
  { value: 'drie-kolommen', label: 'Drie kolommen', tiles: 4 },
]

const MOBILE: { value: MobileLayout; label: string; tiles: number }[] = [
  { value: 'volledig', label: 'Volledig', tiles: 2 },
  { value: 'compact', label: 'Compact', tiles: 3 },
]

interface LayoutPanelProps {
  /** null = zelf formaten gekozen: geen indeling aangevinkt */
  layout: Layout | null
  mobileLayout: MobileLayout | null
  onLayout: (layout: Layout) => void
  onMobileLayout: (layout: MobileLayout) => void
}

/**
 * Figma: 'Indelingspaneel', zoals de snap layouts van Windows.
 * Popover API (→ les Accessibility): Esc, klik ernaast en de focus terug naar
 * de knop 'Indeling' regelt de browser. Eén indeling kiezen = radio's.
 * Op gsm de gsm-indelingen, anders die voor een groot scherm (CSS).
 */
export function LayoutPanel({
  layout,
  mobileLayout,
  onLayout,
  onMobileLayout,
}: LayoutPanelProps) {
  const panelRef = useRef<HTMLDivElement>(null)

  // Kiezen = meteen toepassen en het paneel sluiten (zoals bij Windows)
  function choose(apply: () => void) {
    apply()
    panelRef.current?.hidePopover()
  }

  return (
    <div
      id="indeling"
      ref={panelRef}
      popover="auto"
      className="c-layout-panel"
    >
      <fieldset className="c-layout-panel__group c-layout-panel__group--desktop">
        <legend className="visually-hidden">Indeling op een groot scherm</legend>
        {DESKTOP.map(option => (
          <label key={option.value} className="c-layout-panel__tile">
            <input
              type="radio"
              name="indeling"
              value={option.value}
              className="visually-hidden"
              checked={layout === option.value}
              onChange={() => choose(() => onLayout(option.value))}
            />
            <span
              className="c-layout-panel__preview"
              data-indeling={option.value}
              aria-hidden="true"
            >
              {Array.from({ length: option.tiles }, (_, index) => (
                <span key={index} />
              ))}
            </span>
            {option.label}
          </label>
        ))}
      </fieldset>

      <fieldset className="c-layout-panel__group c-layout-panel__group--mobile">
        <legend className="visually-hidden">Indeling op gsm</legend>
        {MOBILE.map(option => (
          <label key={option.value} className="c-layout-panel__tile">
            <input
              type="radio"
              name="indeling-gsm"
              value={option.value}
              className="visually-hidden"
              checked={mobileLayout === option.value}
              onChange={() => choose(() => onMobileLayout(option.value))}
            />
            <span
              className="c-layout-panel__preview"
              data-indeling={option.value}
              aria-hidden="true"
            >
              {Array.from({ length: option.tiles }, (_, index) => (
                <span key={index} />
              ))}
            </span>
            {option.label}
          </label>
        ))}
      </fieldset>
    </div>
  )
}
