import { useParams } from 'react-router'
import { TestPanel } from '~/components/courses/TestPanel'
import { ButtonLink } from '~/components/ui/Button'
import { useCourse } from './vak'

/** /vakken/:courseId/toetsen/:testId */
export default function TestPage() {
  const { testId } = useParams()
  const { course, content } = useCourse()
  const test = content.tests.find(item => item.id === testId)

  if (!test) {
    return (
      <>
        <title>{`Toets niet gevonden · ${course.name} · Mijn studie`}</title>
        <p>Deze toets bestaat niet bij {course.name}.</p>
        <p>
          <ButtonLink to="..">Naar het vak</ButtonLink>
        </p>
      </>
    )
  }

  return (
    <>
      <title>{`${test.title} · ${course.name} · Mijn studie`}</title>
      <TestPanel test={test} />
    </>
  )
}
