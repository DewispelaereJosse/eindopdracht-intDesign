import { CircleExclamationPoint } from 'lucide-react'
import { findCourse } from '~/data'
import type { Lesson } from '~/data/types'
import { isNowBetween, timeOf } from '~/lib/dates'
import { LESSON_TYPE_LABEL } from '~/lib/study'
import { StatusBadge } from '../ui/StatusBadge'
import './LessonItem.css'

/** Figma: component 'Lesmoment' (default, nu bezig, examen) */
export function LessonItem({ lesson }: { lesson: Lesson }) {
  const course = findCourse(lesson.courseId)
  const isNow = isNowBetween(lesson.start, lesson.end)
  const room = lesson.room === 'Online' ? 'online' : `lokaal ${lesson.room}`
  const meta = [
    LESSON_TYPE_LABEL[lesson.type],
    room,
    course?.teacher,
    course?.year === 1 ? '1e jaar' : null,
  ]
    .filter(Boolean)
    .join(' · ')

  return (
    <li
      className="c-lesson-item"
      data-nu={isNow || undefined}
      data-type={lesson.type}
    >
      <p className="c-lesson-item__time">
        <time dateTime={lesson.start}>{timeOf(lesson.start)}</time>
        <span className="text-subtle"> – </span>
        <time dateTime={lesson.end} className="text-subtle">
          {timeOf(lesson.end)}
        </time>
      </p>
      <div className="c-lesson-item__info">
        <p className="text-heading-16">{course?.name}</p>
        <p className="text-body-14 text-subtle">{meta}</p>
      </div>
      {isNow && <StatusBadge tone="brand">Nu bezig</StatusBadge>}
      {lesson.type === 'examen' && (
        <StatusBadge tone="warning" icon={CircleExclamationPoint}>
          {lesson.note ?? 'Examen'}
        </StatusBadge>
      )}
    </li>
  )
}
