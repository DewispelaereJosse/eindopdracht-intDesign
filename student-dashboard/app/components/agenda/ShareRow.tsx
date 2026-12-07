import { Check, ChevronRight, MapPin, MapPinOff } from 'lucide-react'
import type { Ref } from 'react'
import type { AgendaShare } from '~/data/types'
import { initialsOf, personMeta, SHARE_CHOICES } from '~/lib/sharing'
import { Avatar } from '../ui/Avatar'
import './ShareRow.css'

interface ShareRowProps {
  share: AgendaShare
  onEdit: () => void
  /** De knop krijgt de focus terug na 'Terug' uit Delen aanpassen */
  buttonRef?: Ref<HTMLButtonElement>
}

/**
 * Figma: 'Deelrij'. Wat je deelt staat als labels met een vinkje (niet enkel
 * kleur). De hele rij is klikbaar ("Tik op een persoon …"): de knop
 * 'Aanpassen' rekt met ::after uit over de rij. Zo blijft het één knop in
 * de focusvolgorde, met een duidelijke naam.
 */
export function ShareRow({ share, onEdit, buttonRef }: ShareRowProps) {
  const shared = SHARE_CHOICES.filter(choice => share.shares[choice.key])

  return (
    <li className="c-share-row">
      <div className="c-share-row__head">
        <Avatar initials={initialsOf(share.person.name)} />
        <div className="c-share-row__person">
          <p className="text-heading-16">{share.person.name}</p>
          <p className="text-body-14 text-subtle">{personMeta(share)}</p>
        </div>
        <button
          ref={buttonRef}
          type="button"
          className="c-share-row__edit"
          onClick={onEdit}
        >
          Aanpassen
          <span className="visually-hidden"> voor {share.person.name}</span>
          <ChevronRight aria-hidden="true" />
        </button>
      </div>

      {shared.length > 0 ? (
        <ul className="c-share-row__chips" aria-label="Deelt">
          {shared.map(choice => (
            <li key={choice.key} className="c-share-row__chip">
              <Check aria-hidden="true" />
              {choice.label}
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-body-14 text-subtle">Deelt nog niets</p>
      )}

      <p className="c-share-row__detail">
        {share.shares.location ? (
          <>
            <MapPin aria-hidden="true" />
            Met lokaal en locatie
          </>
        ) : (
          <>
            <MapPinOff aria-hidden="true" />
            Enkel vak of titel
          </>
        )}
      </p>
    </li>
  )
}
