import { CircleExclamationPoint } from 'lucide-react'
import { DownloadIcon } from '../nav/icons/DownloadIcon'
import { UploadIcon } from '../nav/icons/UploadIcon'
import {
  addTransitionType,
  startTransition,
  useId,
  useRef,
  useState,
  type ChangeEvent,
} from 'react'
import { useStudy } from '~/context/StudyContext'
import { useToast } from '~/context/ToastContext'
import { attemptRules, findCourse, progress } from '~/data'
import type { Assignment } from '~/data/types'
import { downloadSubmission } from '~/lib/submission'
import { Button } from '../ui/Button'
import '../ui/form.css'

/**
 * Figma: 'Opdrachtpaneel' → Inzending. Eén knop 'Opdracht indienen' opent de
 * bestandskiezer van het systeem; er staat geen kaal "Bestand kiezen"-veld.
 * Het native <input type="file"> bestaat nog (hidden), de knop klikt het aan
 * via een ref. Zo blijft alles native (toetsenbord, gsm-kiezer).
 *
 * Interactie 1, "opdracht indienen" (→ les Micro interactions):
 *   trigger  'Opdracht indienen' → een bestand kiezen
 *   rules    enkel het juiste bestandstype; max. 3 pogingen, de laatste telt
 *   feedback fout: inline onder de knop. Gelukt: de badge wisselt naar
 *            'Ingediend' met een pop, de nieuwe poging schuift in de lijst
 *            en een melding met vinkje verschijnt. Daarna valt er confetti
 *            over het scherm (Confetti.tsx): indienen is een mijlpaal.
 *   loops    na indienen: 'Inzending downloaden' (slaat een tekstversie op,
 *            zie lib/submission.ts). Nieuwe poging kan zolang er nog geen
 *            cijfer is en er pogingen over zijn.
 */
export function SubmitForm({ assignment }: { assignment: Assignment }) {
  const { submitAssignment } = useStudy()
  const { showToast } = useToast()
  const [error, setError] = useState('')
  const fileRef = useRef<HTMLInputElement>(null)
  const hintId = useId()
  const errorId = useId()

  const used = assignment.attempts.length
  const latest = assignment.attempts.at(-1)
  const { accept, maxSize, text } = assignment.submission
  const isSubmitted = assignment.status === 'ingediend' && latest
  const canTryAgain = used < attemptRules.max && assignment.grade === null

  function submitFile(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0]
    // Weer leeg maken: hetzelfde bestand opnieuw kiezen geeft weer een change
    event.target.value = ''
    if (!file) return
    if (!file.name.toLowerCase().endsWith(accept)) {
      setError(`Dit is geen ${accept}-bestand. Kies een ${accept}-bestand.`)
      return
    }
    setError('')
    startTransition(() => {
      addTransitionType('in-kaart')
      submitAssignment(assignment.id, file.name)
    })
    showToast(`“${assignment.title}” is ingediend`, { confetti: true })
  }

  function saveSubmission() {
    if (!latest) return
    const { firstName, lastName, group } = progress.student
    downloadSubmission({
      assignment,
      attempt: latest,
      courseName: findCourse(assignment.courseId)?.name ?? '',
      studentName: `${firstName} ${lastName}`,
      group,
    })
  }

  return (
    // Een <form> zodat het een formulier blijft voor hulpsoftware; indienen
    // gebeurt meteen na het kiezen, dus geen aparte verzendknop
    <form className="c-submit-form" onSubmit={event => event.preventDefault()}>
      <p id={hintId} className="c-field__hint">
        {text} · max. {maxSize}
        {used > 0 &&
          ` · poging ${used} van ${attemptRules.max}, de laatste telt`}
      </p>

      <input
        ref={fileRef}
        type="file"
        name="bestand"
        accept={accept}
        hidden
        onChange={submitFile}
      />

      <div className="c-submit-form__actions">
        {isSubmitted && (
          <Button
            variant="primary"
            icon={DownloadIcon}
            onClick={saveSubmission}
          >
            Inzending downloaden
          </Button>
        )}
        {(!isSubmitted || canTryAgain) && used < attemptRules.max && (
          <Button
            variant={isSubmitted ? 'secondary' : 'primary'}
            icon={UploadIcon}
            aria-describedby={`${hintId} ${errorId}`}
            onClick={() => fileRef.current?.click()}
          >
            {used === 0 ? 'Opdracht indienen' : 'Nieuwe poging indienen'}
          </Button>
        )}
      </div>

      {used >= attemptRules.max && assignment.grade === null && (
        <p className="text-body-14 text-subtle">
          Je hebt alle {attemptRules.max} pogingen gebruikt. De laatste telt.
        </p>
      )}

      {/* Staat altijd in de DOM: een fout wordt meteen voorgelezen */}
      <p id={errorId} className="c-field__error" aria-live="polite">
        {error && (
          <>
            <CircleExclamationPoint aria-hidden="true" />
            {error}
          </>
        )}
      </p>
    </form>
  )
}
