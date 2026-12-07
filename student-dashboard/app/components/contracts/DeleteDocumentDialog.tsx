import { X } from 'lucide-react'
import { TrashIcon } from '../nav/icons/TrashIcon'
import { useRef } from 'react'
import type { ContractDocument } from '~/data/types'
import { Button } from '../ui/Button'
import { Dialog } from '../ui/Dialog'

interface DeleteDocumentDialogProps {
  contract: ContractDocument | null
  onConfirm: (contract: ContractDocument) => void
}

/**
 * Figma: 'Document verwijderen'. Verwijderen kan je niet ongedaan maken,
 * dus eerst bevestigen. Rood = gevaar, met icoon en duidelijke tekst
 * ("Ja, verwijderen" in plaats van "OK").
 */
export function DeleteDocumentDialog({
  contract,
  onConfirm,
}: DeleteDocumentDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)

  function confirm() {
    if (!contract) return
    dialogRef.current?.close()
    onConfirm(contract)
  }

  return (
    <Dialog
      closeButton={false}
      id="document-verwijderen"
      ref={dialogRef}
      title="Document verwijderen?"
      description={`${contract?.name ?? 'Het document'} verdwijnt uit je contracten. Goedgekeurde documenten kan je niet verwijderen.`}
      size="small"
    >
      <div className="c-dialog__actions c-dialog__actions--stack">
        <Button variant="danger" icon={TrashIcon} onClick={confirm}>
          Ja, verwijderen
        </Button>
        <Button icon={X} command="close" commandfor="document-verwijderen">
          Annuleren
        </Button>
      </div>
    </Dialog>
  )
}
