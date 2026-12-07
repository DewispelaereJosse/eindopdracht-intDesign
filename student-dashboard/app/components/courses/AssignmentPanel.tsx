import { FileText } from 'lucide-react'
import { attemptRules } from '~/data'
import type { Assignment, Attempt } from '~/data/types'
import { dayOf, formatDeadline, formatShortDate, timeOf } from '~/lib/dates'
import { formatGradeOutOf20 } from '~/lib/study'
import { AssignmentStatusBadge } from './AssignmentStatusBadge'
import { DetailPanel } from './DetailPanel'
import { SubmitForm } from './SubmitForm'
import './AssignmentPanel.css'

/** Figma: 'Opdrachtpaneel' (te doen, ingediend met pogingen en feedback) */
export function AssignmentPanel({ assignment }: { assignment: Assignment }) {
  // Nieuwste poging eerst
  const attempts = [...assignment.attempts].reverse()
  const latestNr = assignment.attempts.length

  return (
    <DetailPanel
      name={`opdracht-${assignment.id}`}
      badge={
        <AssignmentStatusBadge
          key={assignment.status}
          status={assignment.status}
        />
      }
      title={assignment.title}
      closeTo=".."
    >
      <div className="c-detail-panel__columns">
        <div className="c-detail-panel__column">
          <dl className="c-detail-panel__facts">
            <div>
              <dt>Inleverdatum</dt>
              <dd>{formatDeadline(assignment.deadline)}</dd>
            </div>
            <div>
              <dt>Gewicht</dt>
              <dd>{assignment.weight}%</dd>
            </div>
            <div>
              <dt>Cijfer</dt>
              <dd>{formatGradeOutOf20(assignment.grade)}</dd>
            </div>
          </dl>

          <section className="c-detail-panel__section">
            <h3 className="text-heading-16">Wat moet je doen?</h3>
            <p className="text-body-14">{assignment.description}</p>
          </section>

          <section className="c-detail-panel__section">
            <h3 className="text-heading-16">Opgave</h3>
            {/* Een bestand openen = een link (→ les Accessibility).
                download: de browser bewaart het met deze naam */}
            <p className="c-detail-panel__file">
              <FileText aria-hidden="true" />
              <a href="/documenten/opdrachtfiche.pdf" download="Opdrachtfiche.pdf">
                Opdrachtfiche.pdf
              </a>
              <span className="text-label-12 text-subtle">PDF · 1 kB</span>
            </p>
          </section>

          <section className="c-detail-panel__section">
            <h3 className="text-heading-16">Inzending</h3>
            <SubmitForm assignment={assignment} />
          </section>
        </div>

        <div className="c-detail-panel__column">
          <section className="c-detail-panel__section">
            {/* Titel + uitleg horen samen: dichter bij elkaar dan bij de lijst */}
            <div className="c-detail-panel__heading">
              <h3 className="text-heading-16">Pogingen</h3>
              <p className="text-body-14 text-subtle">
                {latestNr === 0
                  ? `Nog geen pogingen · je kan tot ${attemptRules.max} keer indienen`
                  : `${latestNr} van ${attemptRules.max} pogingen gebruikt · de laatste telt`}
              </p>
            </div>
            {attempts.length > 0 && (
              <ol className="c-attempts">
                {attempts.map(attempt => (
                  <AttemptItem
                    key={attempt.nr}
                    attempt={attempt}
                    isLatest={attempt.nr === latestNr}
                    latestNr={latestNr}
                    grade={assignment.grade}
                  />
                ))}
              </ol>
            )}
          </section>

          {assignment.feedback && (
            <section className="c-detail-panel__feedback">
              <p>Feedback van je docent</p>
              <p className="text-body-14">{assignment.feedback}</p>
            </section>
          )}
        </div>
      </div>
    </DetailPanel>
  )
}

interface AttemptItemProps {
  attempt: Attempt
  isLatest: boolean
  latestNr: number
  grade: number | null
}

function AttemptItem({ attempt, isLatest, latestNr, grade }: AttemptItemProps) {
  let result: string
  if (!isLatest) result = `Vervangen door poging ${latestNr}`
  else if (grade !== null) result = `Beoordeeld · ${formatGradeOutOf20(grade)}`
  else result = attempt.tests ?? 'Ingediend · wacht op beoordeling'

  return (
    <li className="c-attempts__item" data-laatste={isLatest || undefined}>
      <p className="text-label-14">
        Poging {attempt.nr}
        {isLatest && ' · telt'}
      </p>
      <p className="text-label-12 text-subtle">
        {formatShortDate(dayOf(attempt.submittedAt))} ·{' '}
        {timeOf(attempt.submittedAt)} · {attempt.file}
      </p>
      <p className="text-body-14">{result}</p>
    </li>
  )
}
