import { UserMinus, X } from 'lucide-react'
import type { Ref } from 'react'
import type { AgendaShare } from '~/data/types'
import { Button } from '../ui/Button'
import { Dialog } from '../ui/Dialog'

interface ShareRevokeDialogProps {
  ref: Ref<HTMLDialogElement>
  share: AgendaShare | undefined
  onConfirm: () => void
  onCancel: () => void
}

/**
 * Figma: 'Delen intrekken'. Zelfde opbouw als Uitloggen: de destructieve
 * actie bovenaan in rood, Annuleren eronder.
 */
export function ShareRevokeDialog({
  ref,
  share,
  onConfirm,
  onCancel,
}: ShareRevokeDialogProps) {
  return (
    <Dialog
      closeButton={false}
      id="delen-intrekken"
      ref={ref}
      title="Delen intrekken?"
      description={
        share
          ? `${share.person.name} kan je agenda dan niet meer zien. Je kan later altijd opnieuw delen.`
          : undefined
      }
      size="small"
    >
      <div className="c-dialog__actions c-dialog__actions--stack">
        <Button variant="danger" icon={UserMinus} onClick={onConfirm}>
          Ja, intrekken
        </Button>
        <Button icon={X} onClick={onCancel}>
          Annuleren
        </Button>
      </div>
    </Dialog>
  )
}
