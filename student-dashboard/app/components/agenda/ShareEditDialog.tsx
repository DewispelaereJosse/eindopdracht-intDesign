import { ChevronLeft, UserMinus } from 'lucide-react'
import type { Ref } from 'react'
import type { AgendaShare, ShareOptions } from '~/data/types'
import {
  firstNameOf,
  LOCATION_CHOICE,
  personMeta,
  SHARE_CHOICES,
} from '~/lib/sharing'
import { Button } from '../ui/Button'
import { Dialog } from '../ui/Dialog'
import { IconButton } from '../ui/IconButton'
import { Switch } from '../ui/Switch'
import './ShareDialogs.css'

interface ShareEditDialogProps {
  ref: Ref<HTMLDialogElement>
  share: AgendaShare | undefined
  revokeButtonRef: Ref<HTMLButtonElement>
  onBack: () => void
  onChange: (key: keyof ShareOptions, value: boolean) => void
  onRevoke: () => void
}

/**
 * Figma: 'Delen aanpassen'. Hier zijn het switches: elke wijziging geldt
 * meteen, zonder knop om te bevestigen (→ les Focus on Forms).
 * Intrekken vraagt wel een bevestiging (aparte dialog).
 */
export function ShareEditDialog({
  ref,
  share,
  revokeButtonRef,
  onBack,
  onChange,
  onRevoke,
}: ShareEditDialogProps) {
  const name = share ? firstNameOf(share.person.name) : ''

  return (
    <Dialog
      id="delen-aanpassen"
      ref={ref}
      title={share?.person.name ?? 'Delen aanpassen'}
      description={
        share ? `${personMeta(share)} · aanpassingen gelden meteen` : undefined
      }
      size="small"
      back={
        <IconButton
          icon={ChevronLeft}
          label="Terug naar Agenda delen"
          onClick={onBack}
        />
      }
    >
      {share && (
        <form
          className="c-form-stack"
          onSubmit={event => event.preventDefault()}
        >
          <fieldset className="c-fieldset c-share-dialog__switches">
            <legend className="c-fieldset__legend">Wat ziet {name}?</legend>
            {SHARE_CHOICES.map(choice => (
              <Switch
                key={choice.key}
                label={choice.label}
                hint={choice.hint}
                checked={share.shares[choice.key]}
                onChange={checked => onChange(choice.key, checked)}
              />
            ))}
          </fieldset>

          <fieldset className="c-fieldset">
            <legend className="c-fieldset__legend">Hoeveel detail?</legend>
            <Switch
              label={LOCATION_CHOICE.label}
              hint={LOCATION_CHOICE.hint}
              checked={share.shares.location}
              onChange={checked => onChange('location', checked)}
            />
          </fieldset>

          <div className="c-dialog__actions c-dialog__actions--stack">
            <Button
              ref={revokeButtonRef}
              variant="danger-outline"
              icon={UserMinus}
              onClick={onRevoke}
            >
              Delen intrekken
            </Button>
          </div>
        </form>
      )}
    </Dialog>
  )
}
