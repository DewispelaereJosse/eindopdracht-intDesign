import { useEffect, useRef } from 'react'
import type { ToastMessage } from '~/context/ToastContext'
import { ToastItem } from './ToastItem'

interface ToastRegionProps {
  toasts: ToastMessage[]
  onHide: (id: number) => void
}

/**
 * De stapel zelf: een popover="manual" in de top layer, dus altijd boven de
 * pagina en boven een dialoog die al open stond. 'manual': geen light
 * dismiss, hij sluit nooit vanzelf.
 *
 * Live region (→ les Accessibility): de stapel staat open en in de DOM,
 * ook leeg. Zo leest een screenreader elke nieuwe melding voor.
 */
export function ToastRegion({ toasts, onHide }: ToastRegionProps) {
  const regionRef = useRef<HTMLDivElement>(null)

  // De top layer is iets van de browser, buiten React: openen in een effect.
  // Leeg zie je niets (pointer-events: none, geen achtergrond).
  useEffect(() => {
    const region = regionRef.current
    region?.showPopover()
    return () => {
      if (region?.matches(':popover-open')) region.hidePopover()
    }
  }, [])

  return (
    <div
      ref={regionRef}
      popover="manual"
      className="c-toast-region"
      role="status"
      aria-live="polite"
    >
      {toasts.map((toast, index) => (
        <ToastItem
          key={toast.id}
          toast={toast}
          isNewest={index === toasts.length - 1}
          onHide={onHide}
        />
      ))}
    </div>
  )
}
