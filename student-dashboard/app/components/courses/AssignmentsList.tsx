import type { Assignment } from '~/data/types'
import { formatDeadline } from '~/lib/dates'
import { formatGradeOutOf20, sortForCourse } from '~/lib/study'
import { Card } from '../ui/Card'
import { AssignmentStatusBadge } from './AssignmentStatusBadge'
import { PanelLink } from './PanelLink'

/** Figma: kaart 'Opdrachten' op de vakpagina. Eerst wat nog open staat. */
export function AssignmentsList({ assignments }: { assignments: Assignment[] }) {
  return (
    <Card
      title="Opdrachten"
      subtitle="Eerst wat nog open staat · kies een opdracht voor details"
    >
      {assignments.length > 0 ? (
        <ul className="c-panel-list">
          {sortForCourse(assignments).map(assignment => (
            <li key={assignment.id}>
              <PanelLink
                to={`opdrachten/${assignment.id}`}
                name={`opdracht-${assignment.id}`}
              >
                <span className="c-panel-link__date">
                  {formatDeadline(assignment.deadline)}
                </span>
                <span className="c-panel-link__title">{assignment.title}</span>
                <span className="c-panel-link__status">
                  <AssignmentStatusBadge status={assignment.status} />
                </span>
                <span className="c-panel-link__grade">
                  {formatGradeOutOf20(assignment.grade)}
                  <small>Weegt {assignment.weight}%</small>
                </span>
              </PanelLink>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-subtle">Dit vak heeft geen opdrachten.</p>
      )}
    </Card>
  )
}
