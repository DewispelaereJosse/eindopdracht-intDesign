import { Check, CircleExclamationPoint, Plus } from 'lucide-react'
import { useId, useRef, useState, type SubmitEvent } from 'react'
import { useStudy } from '~/context/StudyContext'
import { useToast } from '~/context/ToastContext'
import type { CalendarEvent } from '~/data/types'
import { dayOf, formatShortDate, timeOf, TODAY } from '~/lib/dates'
import { Button } from '../ui/Button'
import { Dialog } from '../ui/Dialog'
import '../ui/form.css'
import './NewEventDialog.css'

/** Elk kwartier van 08:00 tot 20:00 (dezelfde grenzen als vroeger min, max
    en step op het tijdveld) */
const TIMES = Array.from({ length: 49 }, (_, index) => {
  const minutes = 8 * 60 + index * 15
  const hour = String(Math.floor(minutes / 60)).padStart(2, '0')
  return `${hour}:${String(minutes % 60).padStart(2, '0')}`
})

/** De keuzes, met het uur van een bestaande afspraak erbij als dat
    tussen twee kwartieren valt (anders zou de select het niet tonen) */
function timeOptions(current: string) {
  return TIMES.includes(current) ? TIMES : [...TIMES, current].sort()
}

interface Errors {
  titel?: string
  datum?: string
  tot?: string
}

/** Controleert de velden en geeft per veld een foutboodschap terug */
function validate(data: FormData, allDay: boolean): Errors {
  const errors: Errors = {}
  const from = String(data.get('van') ?? '')
  const to = String(data.get('tot') ?? '')

  if (!String(data.get('titel')).trim()) errors.titel = 'Geef de afspraak een titel.'
  if (!data.get('datum')) errors.datum = 'Kies een datum.'
  // Hele dag: Van en Tot zijn uitgeschakeld en tellen niet mee.
  // "09:30" < "10:00" werkt als tekst, omdat beide altijd hh:mm zijn.
  if (!allDay && (!from || !to || to <= from)) {
    errors.tot = 'Het einde moet na het begin liggen.'
  }
  return errors
}

interface NewEventDialogProps {
  id: string
  /** Meegeven = aanpassen (velden ingevuld). Zonder = een nieuwe afspraak. */
  event?: CalendarEvent
  /** Na sluiten, bv. de focus terug naar het item in de agenda */
  onClose?: () => void
}

/**
 * Figma: 'Afspraak toevoegen'. Openen met command="show-modal" commandfor={id}.
 * Dezelfde dialoog dient om een eigen afspraak aan te passen (prop event):
 * één formulier, dus nieuw en aanpassen werken en ogen hetzelfde.
 *
 * Velden (→ les Focus on Forms):
 * - Datum, Van en Tot op één rij: ze horen samen (wanneer?), en elk veld is
 *   zo breed als zijn invoer.
 * - 'Hele dag' = een checkbox: één ja/nee in een formulier dat je pas met
 *   de knop bewaart (geen switch, die werkt meteen). Aangevinkt = Van en Tot
 *   uitgeschakeld (gedempt), niet verborgen: zo verspringt er niets.
 */
export function NewEventDialog({ id, event, onClose }: NewEventDialogProps) {
  const { addEvent, updateEvent } = useStudy()
  const { showToast } = useToast()
  const dialogRef = useRef<HTMLDialogElement>(null)
  const [errors, setErrors] = useState<Errors>({})
  const [allDay, setAllDay] = useState(event?.allDay ?? false)
  // Na sluiten (ook Annuleren of Esc) een vers formulier: halve wijzigingen
  // blijven niet hangen tot de volgende keer
  const [version, setVersion] = useState(0)
  const isEdit = event !== undefined
  const ids = {
    titel: useId(),
    datum: useId(),
    van: useId(),
    tot: useId(),
    locatie: useId(),
  }

  function handleSubmit(submitEvent: SubmitEvent<HTMLFormElement>) {
    submitEvent.preventDefault()
    const form = submitEvent.currentTarget
    const data = new FormData(form)
    const newErrors = validate(data, allDay)
    setErrors(newErrors)
    if (Object.keys(newErrors).length > 0) return

    const day = String(data.get('datum'))
    const changes = {
      title: String(data.get('titel')).trim(),
      start: `${day}T${allDay ? '00:00' : data.get('van')}:00+01:00`,
      end: `${day}T${allDay ? '23:59' : data.get('tot')}:00+01:00`,
      location: String(data.get('locatie')).trim() || 'Geen locatie',
      allDay,
    }
    if (isEdit) {
      updateEvent(event.id, changes)
      showToast(`Afspraak aangepast`)
    } else {
      addEvent(changes)
      showToast(`Afspraak toegevoegd op ${formatShortDate(day)}`)
    }
    dialogRef.current?.close()
  }

  /** Fout van één veld wissen zodra de student het aanpast */
  function clearError(field: keyof Errors) {
    if (errors[field]) setErrors(previous => ({ ...previous, [field]: undefined }))
  }

  return (
    <Dialog
      id={id}
      ref={dialogRef}
      title={isEdit ? 'Afspraak aanpassen' : 'Nieuwe afspraak'}
      onClose={() => {
        setErrors({})
        setAllDay(event?.allDay ?? false)
        setVersion(current => current + 1)
        onClose?.()
      }}
    >
      <form
        key={version}
        className="c-form-stack"
        noValidate
        onSubmit={handleSubmit}
      >
        <div className="c-field">
          <label htmlFor={ids.titel} className="c-field__label">
            Titel <span className="text-subtle">(verplicht)</span>
          </label>
          {/* Placeholder = voorbeeld, geen label (→ les Accessibility) */}
          <input
            id={ids.titel}
            name="titel"
            className="c-input"
            placeholder="Bv. studeren voor IDV"
            defaultValue={event?.title}
            required
            aria-invalid={errors.titel ? true : undefined}
            aria-describedby={`${ids.titel}-fout`}
            onChange={() => clearError('titel')}
          />
          <FieldError id={`${ids.titel}-fout`} message={errors.titel} />
        </div>

        {/* Wanneer? Datum en uren op één rij (gestalt: ze horen samen).
            De legend is enkel voor een screen reader. */}
        <fieldset className="c-fieldset c-event-form__when">
          <legend className="visually-hidden">Wanneer</legend>

          <label className="c-choice">
            <input
              type="checkbox"
              name="hele-dag"
              checked={allDay}
              onChange={changeEvent => {
                setAllDay(changeEvent.target.checked)
                clearError('tot')
              }}
            />
            Hele dag
          </label>

          <div className="c-event-form__times">
            <div className="c-field">
              <label htmlFor={ids.datum} className="c-field__label">
                Datum
              </label>
              <input
                id={ids.datum}
                name="datum"
                type="date"
                className="c-input c-input--datum"
                defaultValue={event ? dayOf(event.start) : TODAY}
                required
                aria-invalid={errors.datum ? true : undefined}
                aria-describedby={`${ids.datum}-fout`}
                onChange={() => clearError('datum')}
              />
            </div>
            <div className="c-field">
              <label htmlFor={ids.van} className="c-field__label">
                Van
              </label>
              {/* Een select in plaats van type="time": het menu van een tijdveld
                  tekent het systeem zelf (los van het design, en met uren
                  buiten 08–20). Dit menu volgt de tokens (form.css). */}
              <select
                id={ids.van}
                name="van"
                className="c-select c-input--uur"
                defaultValue={event && !event.allDay ? timeOf(event.start) : '18:00'}
                disabled={allDay}
                required
                onChange={() => clearError('tot')}
              >
                {timeOptions(
                  event && !event.allDay ? timeOf(event.start) : '18:00',
                ).map(time => (
                  <option key={time}>{time}</option>
                ))}
              </select>
            </div>
            <div className="c-field">
              <label htmlFor={ids.tot} className="c-field__label">
                Tot
              </label>
              <select
                id={ids.tot}
                name="tot"
                className="c-select c-input--uur"
                defaultValue={event && !event.allDay ? timeOf(event.end) : '20:00'}
                disabled={allDay}
                required
                aria-invalid={errors.tot ? true : undefined}
                aria-describedby={`${ids.tot}-fout`}
                onChange={() => clearError('tot')}
              >
                {timeOptions(
                  event && !event.allDay ? timeOf(event.end) : '20:00',
                ).map(time => (
                  <option key={time}>{time}</option>
                ))}
              </select>
            </div>
          </div>
          <FieldError id={`${ids.datum}-fout`} message={errors.datum} />
          <FieldError id={`${ids.tot}-fout`} message={errors.tot} />
        </fieldset>

        <div className="c-field">
          <label htmlFor={ids.locatie} className="c-field__label">
            Locatie <span className="text-subtle">(optioneel)</span>
          </label>
          <input
            id={ids.locatie}
            name="locatie"
            className="c-input c-input--zoek"
            placeholder="Bv. bibliotheek"
            defaultValue={
              event && event.location !== 'Geen locatie' ? event.location : ''
            }
          />
        </div>

        {/* Knop links, op één lijn met de velden en zo breed als zijn tekst
            (→ les Focus on Forms). Annuleren = het kruisje of Esc */}
        <div className="c-dialog__actions c-dialog__actions--start">
          <Button type="submit" variant="primary" icon={isEdit ? Check : Plus}>
            {isEdit ? 'Wijzigingen bewaren' : 'Afspraak toevoegen'}
          </Button>
        </div>
      </form>
    </Dialog>
  )
}

/** Staat altijd in de DOM (leeg = verborgen), zodat aria-describedby klopt */
function FieldError({ id, message }: { id: string; message?: string }) {
  return (
    <p id={id} className="c-field__error">
      {message && (
        <>
          <CircleExclamationPoint aria-hidden="true" />
          {message}
        </>
      )}
    </p>
  )
}
