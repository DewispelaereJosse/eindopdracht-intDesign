import { findResult, gradeScale } from '~/data'
import type { Assignment, CourseId, Test } from '~/data/types'
import { GradeBar } from '../charts/GradeBar'
import { Card } from '../ui/Card'

interface GradesCardProps {
  courseId: CourseId
  assignments: Assignment[]
  tests: Test[]
}

/** Figma: kaart 'Cijfers': gemiddelde tot nu, met 'geslaagd' en de klas */
export function GradesCard({ courseId, assignments, tests }: GradesCardProps) {
  const result = findResult(courseId)
  const parts = [...assignments, ...tests]
  const graded = parts.filter(part => part.grade !== null)
  const gradedWeight = graded.reduce((sum, part) => sum + part.weight, 0)

  return (
    <Card
      title="Cijfers"
      subtitle={`Gemiddelde tot nu, op ${gradeScale.max} · geslaagd vanaf ${gradeScale.pass}`}
    >
      {result ? (
        <GradeBar
          value={result.average}
          classAverage={result.classAverage}
          max={gradeScale.max}
          pass={gradeScale.pass}
        />
      ) : (
        <p className="text-subtle">Nog geen cijfers.</p>
      )}
      <p className="text-body-14 text-subtle">
        {graded.length} van {parts.length} onderdelen gekend · samen{' '}
        {gradedWeight}% van je eindcijfer
      </p>
    </Card>
  )
}
