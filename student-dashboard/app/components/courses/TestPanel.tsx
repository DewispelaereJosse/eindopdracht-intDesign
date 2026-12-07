import { Lock } from 'lucide-react'
import type { Test } from '~/data/types'
import { formatDeadline } from '~/lib/dates'
import {
  formatGradeOutOf20,
  testAvailableFrom,
  testSubmissionText,
} from '~/lib/study'
import { Button } from '../ui/Button'
import { DetailPanel } from './DetailPanel'
import { TestStatusBadge } from './TestStatusBadge'

/** Figma: 'Toetspaneel' (afgelegd of gepland, met praktische info) */
export function TestPanel({ test }: { test: Test }) {
  const availableFrom = testAvailableFrom(test)

  return (
    <DetailPanel
      name={`toets-${test.id}`}
      badge={<TestStatusBadge test={test} />}
      title={test.title}
      closeTo=".."
    >
      <div className="c-detail-panel__columns">
        <div className="c-detail-panel__column">
          <dl className="c-detail-panel__facts">
            <div>
              <dt>Datum</dt>
              <dd>{formatDeadline(test.date)}</dd>
            </div>
            <div>
              <dt>Gewicht</dt>
              <dd>{test.weight}%</dd>
            </div>
            <div>
              <dt>Cijfer</dt>
              <dd>{formatGradeOutOf20(test.grade)}</dd>
            </div>
          </dl>

          <section className="c-detail-panel__section">
            <h3 className="text-heading-16">Wat moet je kennen?</h3>
            <p className="text-body-14">{test.description}</p>
          </section>

          <section className="c-detail-panel__section">
            <div className="c-detail-panel__heading">
              <h3 className="text-heading-16">Inzending</h3>
              <p className="text-body-14 text-subtle">
                {testSubmissionText(test)}
              </p>
            </div>
            {/* Negative affordance: gedempt + slot-icoon + uitleg in de tekst */}
            {availableFrom && (
              <Button icon={Lock} disabled>
                {availableFrom}
              </Button>
            )}
          </section>
        </div>

        <section className="c-detail-panel__column">
          <h3 className="text-heading-16">Praktisch</h3>
          <dl className="c-detail-panel__facts c-detail-panel__facts--stacked">
            <div>
              <dt>Vorm</dt>
              <dd>{test.details.form}</dd>
            </div>
            <div>
              <dt>Waar</dt>
              <dd>{test.details.location}</dd>
            </div>
            <div>
              <dt>Duur</dt>
              <dd>{test.details.duration}</dd>
            </div>
            <div>
              <dt>Meebrengen</dt>
              <dd>{test.details.bring}</dd>
            </div>
          </dl>
        </section>
      </div>
    </DetailPanel>
  )
}
