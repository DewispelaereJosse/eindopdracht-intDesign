import { CircleExclamationPoint } from 'lucide-react'
import { SendIcon } from '../nav/icons/SendIcon'
import { useId, useRef, useState, type SubmitEvent } from 'react'
import { useStudy } from '~/context/StudyContext'
import { useToast } from '~/context/ToastContext'
import { messageRecipients } from '~/data'
import type { Person } from '~/data/types'
import { Button } from '../ui/Button'
import { Dialog } from '../ui/Dialog'
import '../ui/form.css'

/** "Milan Peeters · Verpleegkunde" → { name, role, initials } */
export function personFromLabel(label: string): Person {
  const [name, role = ''] = label.split(' · ')
  const initials = name
    .split(' ')
    .map(part => part.charAt(0))
    .join('')
  return { name, role, initials }
}

interface NewMessageDialogProps {
  id: string
  /** Extra ontvangers bovenop de standaardlijst (bv. docenten op Klas) */
  extraRecipients?: string[]
  defaultRecipient?: string
}

/**
 * Figma: 'Nieuw bericht'. Openen met een knop met command="show-modal" en
 * commandfor={id}. Twee knoppen in één form: de knop die je kiest, staat in
 * event.submitter.
 */
export function NewMessageDialog({
  id,
  extraRecipients = [],
  defaultRecipient,
}: NewMessageDialogProps) {
  const { sendMessage, saveDraft } = useStudy()
  const { showToast } = useToast()
  const dialogRef = useRef<HTMLDialogElement>(null)
  const [error, setError] = useState('')
  const toId = useId()
  const textId = useId()
  const errorId = useId()

  const recipients = [...new Set([...extraRecipients, ...messageRecipients])]

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const data = new FormData(form)
    const to = personFromLabel(String(data.get('aan')))
    const text = String(data.get('bericht')).trim()
    const isDraft = event.submitter?.getAttribute('value') === 'concept'

    if (!text) {
      setError('Schrijf eerst een bericht.')
      return
    }

    if (isDraft) {
      saveDraft(to, text)
      showToast('Opgeslagen bij concepten')
    } else {
      sendMessage(to, text)
      showToast(`Bericht verstuurd naar ${to.name}`)
    }
    form.reset()
    setError('')
    dialogRef.current?.close()
  }

  return (
    <Dialog
      id={id}
      ref={dialogRef}
      title="Nieuw bericht"
      onClose={() => setError('')}
    >
      <form className="c-form-stack" noValidate onSubmit={handleSubmit}>
        <div className="c-field">
          <label htmlFor={toId} className="c-field__label">
            Aan
          </label>
          {/* key: verandert de standaardontvanger (bv. op Klas), dan maakt
              React alleen de select opnieuw, met de nieuwe defaultValue */}
          <select
            key={defaultRecipient}
            id={toId}
            name="aan"
            className="c-select"
            defaultValue={defaultRecipient ?? recipients[0]}
          >
            {recipients.map(recipient => (
              <option key={recipient} value={recipient}>
                {recipient}
              </option>
            ))}
          </select>
        </div>
        <div className="c-field">
          <label htmlFor={textId} className="c-field__label">
            Bericht
          </label>
          <textarea
            id={textId}
            name="bericht"
            className="c-textarea"
            rows={5}
            required
            aria-invalid={error ? true : undefined}
            aria-describedby={errorId}
            onChange={() => setError('')}
          />
          <p id={errorId} className="c-field__error">
            {error && (
              <>
                <CircleExclamationPoint aria-hidden="true" />
                {error}
              </>
            )}
          </p>
        </div>
        <div className="c-dialog__actions">
          <Button type="submit" name="actie" value="concept">
            Bewaren als concept
          </Button>
          <Button type="submit" name="actie" value="versturen" variant="primary" icon={SendIcon}>
            Versturen
          </Button>
        </div>
      </form>
    </Dialog>
  )
}
