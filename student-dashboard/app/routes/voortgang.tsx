import { CircleCheck, FilePenLine, RotateCcw } from 'lucide-react'
import { DonutChart } from '~/components/charts/DonutChart'
import {
  YearProgressChart,
  type YearRow,
} from '~/components/charts/YearProgressChart'
import { YearBadge } from '~/components/courses/YearBadge'
import { Card } from '~/components/ui/Card'
import { StatusBadge } from '~/components/ui/StatusBadge'
import { contractDocuments, courses, progress } from '~/data'
import type { Course } from '~/data/types'
import '~/components/ui/table.css'

/** Status van een vak in het contract: icoon + tekst + kleur */
function CourseStatus({ course }: { course: Course }) {
  const pendingChange = contractDocuments.find(
    document =>
      document.status === 'Te ondertekenen' &&
      document.name.includes(course.name),
  )
  if (pendingChange) {
    return (
      <StatusBadge tone="warning" icon={FilePenLine}>
        Wijziging te ondertekenen
      </StatusBadge>
    )
  }
  if (course.note) {
    return (
      <StatusBadge tone="neutral" icon={RotateCcw}>
        Opnieuw opgenomen
      </StatusBadge>
    )
  }
  return (
    <StatusBadge tone="brand" icon={CircleCheck}>
      Opgenomen
    </StatusBadge>
  )
}

/**
 * Voortgang (Figma: 'Studieoverzicht / Voortgang').
 * Vraag: hoe ver sta ik? Donut = één waarde tegenover een totaal,
 * gestapelde bar = deel van een geheel per jaar (→ les Data visualisatie).
 */
export default function ProgressPage() {
  const { earned, programTotal, modelPathAtThisPoint } = progress.credits
  const enrolledTotal = courses.reduce((sum, course) => sum + course.credits, 0)

  const rows: YearRow[] = progress.perYear.map(year => {
    const enrolled = courses
      .filter(course => course.year === year.year)
      .reduce((sum, course) => sum + course.credits, 0)
    return {
      ...year,
      enrolled,
      note:
        enrolled > 0 ? `${enrolled} opgenomen dit jaar` : 'nog niet opgenomen',
    }
  })

  return (
    <div className="p-studieoverzicht__grid">
      <title>Voortgang · Mijn studie</title>

      <Card title="Studiepunten" subtitle="Behaald over de hele opleiding">
        <div className="p-studieoverzicht__donut">
          <DonutChart value={earned} total={programTotal} />
          <p className="text-body-16">
            <strong className="text-heading-24">{earned}</strong> van{' '}
            {programTotal} studiepunten behaald.
            <br />
            <span className="text-body-14 text-subtle">
              Het modeltraject telt op dit moment {modelPathAtThisPoint}{' '}
              studiepunten.
            </span>
          </p>
        </div>
      </Card>

      <Card title="Per jaar" subtitle="Studiepunten op 60 per jaar">
        <YearProgressChart rows={rows} />
      </Card>

      <Card
        className="p-studieoverzicht__wide"
        title="Contract 2026–2027"
        subtitle={progress.student.trajectory}
      >
        <div className="c-table-wrapper">
          <table className="c-table">
            <caption className="visually-hidden">
              Vakken in je contract dit academiejaar
            </caption>
            <thead>
              <tr>
                <th scope="col">Vak</th>
                <th scope="col">Jaar</th>
                <th scope="col" className="c-table__number">
                  <abbr title="studiepunten">SP</abbr>
                </th>
                <th scope="col">Status</th>
              </tr>
            </thead>
            <tbody>
              {courses.map(course => (
                <tr key={course.id}>
                  <th scope="row">{course.name}</th>
                  <td>
                    <YearBadge year={course.year} />
                  </td>
                  <td className="c-table__number">{course.credits}</td>
                  <td>
                    <CourseStatus course={course} />
                  </td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr>
                <th scope="row" colSpan={2}>
                  Totaal
                </th>
                <td className="c-table__number">{enrolledTotal}</td>
                <td />
              </tr>
            </tfoot>
          </table>
        </div>
      </Card>
    </div>
  )
}
