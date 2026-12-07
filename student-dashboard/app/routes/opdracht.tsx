import { useParams } from 'react-router'
import { AssignmentPanel } from '~/components/courses/AssignmentPanel'
import { ButtonLink } from '~/components/ui/Button'
import { useStudy } from '~/context/StudyContext'
import { useCourse } from './vak'

/** /vakken/:courseId/opdrachten/:assignmentId */
export default function AssignmentPage() {
  const { assignmentId } = useParams()
  const { course } = useCourse()
  const { assignments } = useStudy()
  const assignment = assignments.find(
    a => a.id === assignmentId && a.courseId === course.id,
  )

  if (!assignment) {
    return (
      <>
        <title>{`Opdracht niet gevonden · ${course.name} · Mijn studie`}</title>
        <p>Deze opdracht bestaat niet bij {course.name}.</p>
        <p>
          <ButtonLink to="..">Naar het vak</ButtonLink>
        </p>
      </>
    )
  }

  return (
    <>
      <title>{`${assignment.title} · ${course.name} · Mijn studie`}</title>
      <AssignmentPanel assignment={assignment} />
    </>
  )
}
