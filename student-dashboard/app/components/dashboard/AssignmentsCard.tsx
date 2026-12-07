import { useId } from 'react'
import { Link } from 'react-router'
import { useStudy } from '~/context/StudyContext'
import { findCourse } from '~/data'
import type { Decoration } from '~/lib/dashboard'
import { formatDeadline } from '~/lib/dates'
import { isOpen } from '~/lib/study'
import { AssignmentStatusBadge } from '../courses/AssignmentStatusBadge'
import { Card } from '../ui/Card'
import { ShowAllButton } from './ShowAllButton'
import './AssignmentsCard.css'

/**
 * Figma: kaart 'Opdrachten' op Start: wat staat er nog open, op inleverdatum.
 * Elke opdracht linkt naar haar pagina; de rest van de kaart naar Vakken.
 */
export function AssignmentsCard({ decoration }: { decoration?: Decoration }) {
  const { assignments } = useStudy()
  const listId = useId()

  const open = assignments
    .filter(isOpen)
    .sort((a, b) => a.deadline.localeCompare(b.deadline))
  const todo = open.filter(a => a.status === 'te-doen').length
  const late = open.filter(a => a.status === 'te-laat').length

  const subtitle = [
    'Op inleverdatum',
    `${todo} te doen`,
    late > 0 ? `${late} te laat` : null,
  ]
    .filter(Boolean)
    .join(' · ')

  return (
    <Card
      title="Opdrachten"
      subtitle={subtitle}
      to="/vakken"
      linkHint="naar je vakken"
      decoration={decoration}
    >
      {open.length > 0 ? (
        // Groot scherm: scrollt binnen de kaart. tabIndex zodat je ook met
        // het toetsenbord kan scrollen. Gsm en tablet: nooit een scrollvak,
        // op Klein dicht (accordeon) met 'Toon alle' (ShowAllButton).
        <div
          className="c-assignments-card__scroller c-card__scroll"
          tabIndex={0}
          role="region"
          aria-label="Open opdrachten"
        >
          <ul id={listId} className="c-assignments-card__list">
            {open.map(assignment => (
              <li key={assignment.id}>
                <Link
                  to={`/vakken/${assignment.courseId}/opdrachten/${assignment.id}`}
                  className="c-assignments-card__item"
                >
                  <span className="text-label-12 text-subtle">
                    {formatDeadline(assignment.deadline)}
                  </span>
                  <span className="c-assignments-card__title text-heading-16">
                    {assignment.title}
                  </span>
                  <span className="text-body-14 text-subtle">
                    {findCourse(assignment.courseId)?.name}
                  </span>
                  <span className="c-assignments-card__status">
                    <AssignmentStatusBadge status={assignment.status} />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          {/* Gsm en tablet, kaart op Klein: de lijst is dicht, deze knop
              klapt ze ter plekke open (start.css) */}
          {open.length > 0 && (
            <ShowAllButton
              total={open.length}
              noun="opdrachten"
              controls={listId}
            />
          )}
        </div>
      ) : (
        <p className="text-subtle">Alles is ingediend. Goed bezig!</p>
      )}
    </Card>
  )
}
