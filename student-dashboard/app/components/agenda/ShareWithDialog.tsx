import { ChevronLeft, CircleExclamationPoint, Search } from 'lucide-react'
import { ShareIcon } from '../nav/icons/ShareIcon'
import { useId, useState, type Ref, type SubmitEvent } from 'react'
import type { AgendaShare, ShareOptions } from '~/data/types'
import {
  firstNameOf,
  initialsOf,
  LOCATION_CHOICE,
  personMeta,
  SHARE_CHOICES,
} from '~/lib/sharing'
import { Avatar } from '../ui/Avatar'
import { Button } from '../ui/Button'
import { Dialog } from '../ui/Dialog'
import { IconButton } from '../ui/IconButton'
import { ShareCheckbox } from './ShareCheckbox'
import '../ui/form.css'
import './ShareDialogs.css'

const DEFAULT_OPTIONS: ShareOptions = {
  schedule: true,
  exams: true,
  ownEvents: false,
  location: false,
}

interface ShareWithDialogProps {
  ref: Ref<HTMLDialogElement>
  /** Mensen met wie je nog niet deelt */
  candidates: AgendaShare[]
  onBack: () => void
  onShare: (id: string, options: ShareOptions) => void
  onClose: () => void
}

/**
 * Figma: 'Delen met iemand'. Hier zijn het checkboxes (geen switches): je
 * kiest eerst alles en bevestigt dan met 'Agenda delen' (→ les Focus on
 * Forms: checkbox = bevestiging nodig). Eén persoon kiezen = radio's.
 *
 * Twee aparte forms: Enter in het zoekveld mag niet meteen delen.
 */
export function ShareWithDialog({
  ref,
  candidates,
  onBack,
  onShare,
  onClose,
}: ShareWithDialogProps) {
  const [query, setQuery] = useState('')
  const [personId, setPersonId] = useState(candidates[0]?.id ?? '')
  const [options, setOptions] = useState(DEFAULT_OPTIONS)
  const [error, setError] = useState('')
  const searchId = useId()
  const errorId = useId()

  // Berekend tijdens het renderen, geen extra state (→ les React intro)
  const search = query.trim().toLowerCase()
  const found = candidates.filter(
    share =>
      share.person.name.toLowerCase().includes(search) ||
      share.person.program.toLowerCase().includes(search),
  )
  // Enkel wie je ziet telt: een keuze die de zoekterm verbergt, deelt niet
  const person = found.find(share => share.id === personId)
  const name = person ? firstNameOf(person.person.name) : 'deze persoon'

  function toggle(key: keyof ShareOptions, checked: boolean) {
    setOptions(previous => ({ ...previous, [key]: checked }))
    setError('')
  }

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!person) {
      setError('Kies eerst een persoon.')
      return
    }
    if (!SHARE_CHOICES.some(choice => options[choice.key])) {
      setError('Kies minstens één ding om te delen.')
      return
    }
    onShare(person.id, options)
  }

  return (
    <Dialog
      id="delen-met-iemand"
      ref={ref}
      title="Delen met iemand"
      size="small"
      onClose={onClose}
      back={
        <IconButton
          icon={ChevronLeft}
          label="Terug naar Agenda delen"
          onClick={onBack}
        />
      }
    >
      <form
        role="search"
        className="c-field"
        onSubmit={event => event.preventDefault()}
      >
        <label htmlFor={searchId} className="c-field__label">
          Zoek iemand met Mijn studie
        </label>
        <div className="c-share-dialog__search">
          <Search aria-hidden="true" />
          <input
            id={searchId}
            name="zoek"
            type="search"
            className="c-input c-input--zoek"
            placeholder="Naam of klas"
            autoComplete="off"
            value={query}
            onChange={event => setQuery(event.target.value)}
          />
        </div>
      </form>

      <form
        className="c-form-stack c-share-dialog__form"
        onSubmit={handleSubmit}
      >
        <fieldset className="c-fieldset">
          <legend className="visually-hidden">Kies een persoon</legend>
          {/* Staat altijd in de DOM: het aantal wordt voorgelezen */}
          <p className="visually-hidden" aria-live="polite">
            {query &&
              `${found.length} ${found.length === 1 ? 'persoon' : 'personen'} gevonden`}
          </p>
          {found.map(share => (
            <label key={share.id} className="c-person-option">
              <Avatar initials={initialsOf(share.person.name)} />
              <span className="c-person-option__text">
                <span className="text-heading-16">{share.person.name}</span>
                <span className="text-body-14 text-subtle">
                  {personMeta(share)}
                </span>
              </span>
              <input
                type="radio"
                name="persoon"
                value={share.id}
                checked={personId === share.id}
                onChange={() => {
                  setPersonId(share.id)
                  setError('')
                }}
              />
            </label>
          ))}
          {found.length === 0 && (
            <p className="text-body-14 text-subtle">
              {candidates.length === 0
                ? 'Je deelt je agenda al met iedereen.'
                : `Niemand gevonden voor “${query}”.`}
            </p>
          )}
        </fieldset>

        <fieldset className="c-fieldset">
          <legend className="c-fieldset__legend">
            Wat wil je delen met {name}?
          </legend>
          {SHARE_CHOICES.map(choice => (
            <ShareCheckbox
              key={choice.key}
              choice={choice}
              checked={options[choice.key]}
              onChange={checked => toggle(choice.key, checked)}
            />
          ))}
        </fieldset>

        <fieldset className="c-fieldset">
          <legend className="c-fieldset__legend">Hoeveel detail?</legend>
          <ShareCheckbox
            choice={LOCATION_CHOICE}
            checked={options.location}
            onChange={checked => toggle('location', checked)}
          />
        </fieldset>

        <p id={errorId} className="c-field__error" aria-live="polite">
          {error && (
            <>
              <CircleExclamationPoint aria-hidden="true" />
              {error}
            </>
          )}
        </p>

        <div className="c-dialog__actions c-dialog__actions--start">
          <Button
            type="submit"
            variant="primary"
            icon={ShareIcon}
            aria-describedby={errorId}
          >
            Agenda delen
          </Button>
        </div>
      </form>
    </Dialog>
  )
}
