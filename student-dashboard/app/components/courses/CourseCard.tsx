import { ChevronRight, CircleExclamationPoint } from 'lucide-react'
import { Link } from 'react-router'
import { useStudy } from '~/context/StudyContext'
import { findResult, gradeScale } from '~/data'
import type { Course } from '~/data/types'
import { formatNumber } from '~/lib/dates'
import { nextLessonLabel } from '~/lib/study'
import { StatusBadge } from '../ui/StatusBadge'
import { CourseIcon } from './CourseIcon'
import { YearBadge } from './YearBadge'
import './CourseCard.css'

/**
 * Figma: component 'Vakkaart'. De hele kaart is klikbaar, maar de link zelf
 * staat enkel op de vaknaam (een korte, duidelijke naam voor screenreaders).
 * Een ::after van de link legt het klikvlak over de hele kaart.
 */
export function CourseCard({ course }: { course: Course }) {
  const { assignments } = useStudy()
  const result = findResult(course.id)

  const own = assignments.filter(a => a.courseId === course.id)
  const late = own.filter(a => a.status === 'te-laat').length
  const todo = own.filter(a => a.status === 'te-doen').length
  const isBelowPass = result ? result.average < gradeScale.pass : false

  return (
    <article className="c-course-card">
      <div className="c-course-card__top">
        <YearBadge year={course.year} />
        <span className="text-label-12 text-subtle">
          {course.credits} studiepunten
        </span>
        <ChevronRight className="c-course-card__chevron" aria-hidden="true" />
      </div>

      <div className="c-course-card__title">
        <span className="c-course-card__icon">
          <CourseIcon name={course.icon} />
        </span>
        <div>
          <h2 className="text-heading-20">
            <Link to={`/vakken/${course.id}`} className="c-course-card__link">
              {course.name}
            </Link>
          </h2>
          <p className="text-body-14 text-subtle">{course.teacher}</p>
        </div>
      </div>

      <dl className="c-course-card__facts">
        <div>
          <dt>Volgende les</dt>
          <dd>{nextLessonLabel(course.id)}</dd>
        </div>
        <div>
          <dt>Opdrachten</dt>
          <dd>
            {late > 0 ? (
              <StatusBadge tone="danger" icon={CircleExclamationPoint}>
                {late} te laat
              </StatusBadge>
            ) : todo > 0 ? (
              `${todo} open`
            ) : (
              'Alles ingediend'
            )}
          </dd>
        </div>
        <div>
          <dt>Gemiddelde</dt>
          <dd data-onder={isBelowPass || undefined}>
            {isBelowPass && <CircleExclamationPoint aria-hidden="true" />}
            {result
              ? `${formatNumber(result.average)} / ${gradeScale.max}`
              : 'Nog geen cijfer'}
            {isBelowPass && (
              <span className="visually-hidden"> (onder {gradeScale.pass})</span>
            )}
          </dd>
        </div>
      </dl>
    </article>
  )
}
