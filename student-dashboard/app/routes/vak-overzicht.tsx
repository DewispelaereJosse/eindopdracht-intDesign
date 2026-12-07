import { AssignmentsList } from '~/components/courses/AssignmentsList'
import { GradesCard } from '~/components/courses/GradesCard'
import { ModuleList } from '~/components/courses/ModuleList'
import { TestsList } from '~/components/courses/TestsList'
import { useStudy } from '~/context/StudyContext'
import { useCourse } from './vak'

/** Overzicht van een vak: opdrachten en cursus links, cijfers en toetsen rechts */
export default function CourseOverview() {
  const { course, content } = useCourse()
  const { assignments } = useStudy()
  const own = assignments.filter(a => a.courseId === course.id)

  return (
    <div className="p-vak__overview">
      <title>{`${course.name} · Mijn studie`}</title>
      <div className="p-vak__column">
        <AssignmentsList assignments={own} />
        <ModuleList courseId={course.id} modules={content.modules} />
      </div>
      <div className="p-vak__column">
        <GradesCard
          courseId={course.id}
          assignments={own}
          tests={content.tests}
        />
        <TestsList tests={content.tests} />
      </div>
    </div>
  )
}
