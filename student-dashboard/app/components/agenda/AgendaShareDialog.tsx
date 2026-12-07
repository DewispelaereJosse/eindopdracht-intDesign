import { UserPlus } from 'lucide-react'
import type { Ref } from 'react'
import type { AgendaShare } from '~/data/types'
import { Button } from '../ui/Button'
import { Dialog } from '../ui/Dialog'
import { ShareRow } from './ShareRow'
import './ShareDialogs.css'

interface AgendaShareDialogProps {
  ref: Ref<HTMLDialogElement>
  shares: AgendaShare[]
  /** Welke rij krijgt de focus terug na 'Terug' (de laatst aangepaste) */
  lastEditedId: string | null
  lastEditedRef: Ref<HTMLButtonElement>
  shareButtonRef: Ref<HTMLButtonElement>
  onEdit: (id: string) => void
  onShareNew: () => void
}

/** Figma: 'Agenda delen'. Geopend met command="show-modal" commandfor="agenda-delen". */
export function AgendaShareDialog({
  ref,
  shares,
  lastEditedId,
  lastEditedRef,
  shareButtonRef,
  onEdit,
  onShareNew,
}: AgendaShareDialogProps) {
  return (
    <Dialog
      id="agenda-delen"
      ref={ref}
      title="Agenda delen"
      description="Deze mensen zien je agenda in Mijn studie. Ze kunnen niets aanpassen."
      size="small"
    >
      <section className="c-share-dialog__group" aria-labelledby="gedeeld-met">
        <h3 id="gedeeld-met" className="text-label-14">
          Gedeeld met
        </h3>
        {shares.length > 0 ? (
          <ul className="c-share-dialog__list">
            {shares.map(share => (
              <ShareRow
                key={share.id}
                share={share}
                onEdit={() => onEdit(share.id)}
                buttonRef={share.id === lastEditedId ? lastEditedRef : undefined}
              />
            ))}
          </ul>
        ) : (
          <p className="text-body-14 text-subtle">
            Je deelt je agenda nog met niemand.
          </p>
        )}
      </section>

      {shares.length > 0 && (
        <p className="text-body-14 text-subtle c-share-dialog__hint">
          Tik op een persoon om aan te passen of in te trekken.
        </p>
      )}

      <div className="c-dialog__actions c-dialog__actions--stack">
        <Button
          ref={shareButtonRef}
          variant="primary"
          icon={UserPlus}
          onClick={onShareNew}
        >
          Delen met iemand
        </Button>
      </div>
    </Dialog>
  )
}
