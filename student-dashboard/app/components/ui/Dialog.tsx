import { X } from 'lucide-react'
import { useId, type ReactNode, type Ref } from 'react'
import { IconButton } from './IconButton'
import './Dialog.css'

interface DialogProps {
  /** Een knop elders opent hem met command="show-modal" commandfor={id} */
  id: string
  title: string
  description?: string
  size?: 'small' | 'medium' | 'large'
  ref?: Ref<HTMLDialogElement>
  onClose?: () => void
  /** Optionele knop links van de titel, bv. terug naar Instellingen */
  back?: ReactNode
  /** Het kruisje rechtsboven. Uit bij een bevestiging die al een knop
      'Annuleren' heeft: twee knoppen die hetzelfde doen is er een te veel.
      Esc en een klik ernaast sluiten hem nog altijd. */
  closeButton?: boolean
  children: ReactNode
}

/**
 * Native <dialog> (→ les Accessibility): de browser regelt de focus, Esc,
 * de backdrop en zet de rest van de pagina inert. closedby="any" sluit hem
 * ook bij een klik ernaast (light dismiss). In React 19 is ref een gewone prop.
 */
export function Dialog({
  id,
  title,
  description,
  size = 'medium',
  ref,
  onClose,
  back,
  closeButton = true,
  children,
}: DialogProps) {
  const titleId = useId()
  const descriptionId = useId()

  return (
    <dialog
      id={id}
      ref={ref}
      className={`c-dialog c-dialog--${size}`}
      aria-labelledby={titleId}
      aria-describedby={description ? descriptionId : undefined}
      closedby="any"
      onClose={onClose}
    >
      <div className="c-dialog__header">
        {back}
        <div className="c-dialog__titles">
          <h2 id={titleId} className="text-heading-24">
            {title}
          </h2>
          {description && (
            <p id={descriptionId} className="text-body-14 text-subtle">
              {description}
            </p>
          )}
        </div>
        {closeButton && (
          <IconButton icon={X} label="Sluiten" command="close" commandfor={id} />
        )}
      </div>
      {children}
    </dialog>
  )
}
