import { X } from 'lucide-react'
import { TrashIcon } from '../nav/icons/TrashIcon'
import type { Ref } from 'react'
import type { CalendarEvent } from '~/data/types'
import { Button } from '../ui/Button'
import { Dialog } from '../ui/Dialog'

interface EventDeleteDialogProps {
  id: string
  ref: Ref<HTMLDialogElement>
  event: CalendarEvent | undefined
  onConfirm: () => void
  onCancel: () => void
  /** Na elk sluiten (ook Esc of het kruisje): de focus terugzetten */
  onClose: () => void
}

/**
 * Bevestiging voor je een eigen afspraak verwijdert. Zelfde opbouw als
 * 'Delen intrekken' en Uitloggen: de destructieve actie bovenaan in rood,
 * met een duidelijke knoptekst ('Ja, verwijderen', geen 'OK',
 * → les Focus on Forms), Annuleren eronder.
 */
export function EventDeleteDialog({
  id,
  ref,
  event,
  onConfirm,
  onCancel,
  onClose,
}: EventDeleteDialogProps) {
  return (
    <Dialog
      closeButton={false}
      id={id}
      ref={ref}
      title="Afspraak verwijderen?"
      description={
        event
          ? `‘${event.title}’ verdwijnt uit je agenda. Dit kan je niet ongedaan maken.`
          : undefined
      }
      size="small"
      onClose={onClose}
    >
      <div className="c-dialog__actions c-dialog__actions--stack">
        <Button variant="danger" icon={TrashIcon} onClick={onConfirm}>
          Ja, verwijderen
        </Button>
        <Button icon={X} onClick={onCancel}>
          Annuleren
        </Button>
      </div>
    </Dialog>
  )
}
