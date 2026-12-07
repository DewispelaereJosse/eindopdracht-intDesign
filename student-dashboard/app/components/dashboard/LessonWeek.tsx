import { CircleExclamationPoint } from 'lucide-react'
import { findCourse } from '~/data'
import { addDays, dayOfMonth, formatWeekdayShort, timeOf, TODAY } from '~/lib/dates'
import { lessonsOn } from '~/lib/study'
import './LessonWeek.css'

/**
 * Figma: component 'Lesweek' (Breed en Smal). Per dag de lessen als label.
 * Vandaag = achtergrond + balk + het woord "Vandaag" (niet enkel kleur).
 * Examen = icoon + woord + rand. Welke variant? Dat beslist een container
 * query op de breedte van de kaart, niet van het scherm.
 */
export function LessonWeek({ monday }: { monday: string }) {
  const days = [0, 1, 2, 3, 4].map(offset => addDays(monday, offset))

  return (
    <ol className="c-lesson-week">
      {days.map(day => {
        const lessons = lessonsOn(day)
        const isToday = day === TODAY
        return (
          <li
            key={day}
            className="c-lesson-week__day"
            data-vandaag={isToday || undefined}
          >
            <h3 className="c-lesson-week__heading">
              <span className="c-lesson-week__date">
                {formatWeekdayShort(day)} {dayOfMonth(day)}
              </span>{' '}
              <span className="c-lesson-week__meta">
                {isToday
                  ? 'Vandaag'
                  : `${lessons.length} ${lessons.length === 1 ? 'les' : 'lessen'}`}
              </span>
            </h3>

            {lessons.length > 0 ? (
              <ul className="c-lesson-week__lessons">
                {lessons.map(lesson => {
                  const course = findCourse(lesson.courseId)
                  const isAbbreviation =
                    course?.short === course?.short.toUpperCase()
                  return (
                    <li
                      key={lesson.id}
                      className="c-lesson-week__lesson"
                      data-type={lesson.type}
                    >
                      <time
                        className="c-lesson-week__time"
                        dateTime={lesson.start}
                      >
                        {timeOf(lesson.start)}
                      </time>
                      {lesson.type === 'examen' && (
                        <>
                          <CircleExclamationPoint
                            className="c-lesson-week__icon"
                            aria-hidden="true"
                          />
                          <span className="c-lesson-week__kind">Examen</span>
                        </>
                      )}{' '}
                      <span className="c-lesson-week__course">
                        {/* "IDV" is een afkorting: de volle naam in title */}
                        {isAbbreviation ? (
                          <abbr title={course?.name}>{course?.short}</abbr>
                        ) : (
                          course?.short
                        )}
                      </span>
                    </li>
                  )
                })}
              </ul>
            ) : (
              <p className="c-lesson-week__empty">Geen les</p>
            )}
          </li>
        )
      })}
    </ol>
  )
}
