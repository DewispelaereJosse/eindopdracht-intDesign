import type { Ref } from 'react'
import type { ToastMessage } from '~/context/ToastContext'
import { ToastItem } from './ToastItem'

interface ToastRegionProps {
  toasts: ToastMessage[]
  onHide: (id: number) => void
  /** React 19: ref is een gewone prop. Toast.tsx opent de popover. */
  ref?: Ref<HTMLDivElement>
}

/**
 * De stapel zelf: een popover="manual" in de top layer, dus altijd boven de
 * pagina en boven een dialoog die al open stond. 'manual': geen light
 * dismiss, hij sluit nooit vanzelf. Openen doet Toast.tsx (ook opnieuw na
 * een verhuis naar een dialoog). Leeg zie je niets (pointer-events: none,
 * geen achtergrond).
 *
 * Live region (→ les Accessibility): de stapel staat open en in de DOM,
 * ook leeg. Zo leest een screenreader elke nieuwe melding voor.
 */
export function ToastRegion({ toasts, onHide, ref }: ToastRegionProps) {
  return (
    <div
      ref={ref}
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
