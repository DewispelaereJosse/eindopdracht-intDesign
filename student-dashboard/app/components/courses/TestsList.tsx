import type { Test } from '~/data/types'
import { formatDeadline } from '~/lib/dates'
import { formatGradeOutOf20 } from '~/lib/study'
import { Card } from '../ui/Card'
import { PanelLink } from './PanelLink'
import { TestStatusBadge } from './TestStatusBadge'

/** Figma: kaart 'Toetsen' op de vakpagina */
export function TestsList({ tests }: { tests: Test[] }) {
  return (
    <Card
      title="Toetsen"
      subtitle="Examens en tussentijdse evaluaties · kies een toets voor details"
    >
      <ul className="c-panel-list">
        {tests.map(test => (
          <li key={test.id}>
            <PanelLink to={`toetsen/${test.id}`} name={`toets-${test.id}`}>
              <span className="c-panel-link__date">
                {formatDeadline(test.date)}
              </span>
              <span className="c-panel-link__title">{test.title}</span>
              <span className="c-panel-link__status">
                <TestStatusBadge test={test} />
              </span>
              <span className="c-panel-link__grade">
                {formatGradeOutOf20(test.grade)}
                <small>Weegt {test.weight}%</small>
              </span>
            </PanelLink>
          </li>
        ))}
      </ul>
    </Card>
  )
}
