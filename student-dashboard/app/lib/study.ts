// Afgeleide gegevens: alles wat je uit de mock data kan berekenen, bereken je
// tijdens het renderen in plaats van het in extra state te bewaren
// (bron: react.dev, "You Might Not Need an Effect").
import { schedule } from '~/data'
import type { Assignment, CourseId, Lesson, Test } from '~/data/types'
import {
  addDays,
  dayOf,
  formatMoment,
  formatShortDate,
  isBefore,
  isNowBetween,
  NOW,
  relativeDay,
  timeOf,
  TODAY,
} from './dates'

export const LESSON_TYPE_LABEL = {
  les: 'Les',
  labo: 'Labo',
  examen: 'Examen',
} as const

/** Lessen van één dag, gesorteerd op beginuur. Het rooster herhaalt elke week. */
export function lessonsOn(day: string): Lesson[] {
  return schedule
    .map(lesson => moveToWeekOf(lesson, day))
    .filter(lesson => dayOf(lesson.start) === day)
    .sort((a, b) => a.start.localeCompare(b.start))
}

// Het rooster in de mock data is één week (16–20 nov). Voor andere weken
// verschuiven we dezelfde lessen met een veelvoud van 7 dagen, behalve examens.
function moveToWeekOf(lesson: Lesson, day: string): Lesson {
  if (lesson.type === 'examen') return lesson
  const lessonDay = dayOf(lesson.start)
  const weeks = Math.round(
    (Date.parse(day) - Date.parse(lessonDay)) / (7 * 24 * 3600 * 1000),
  )
  if (weeks === 0) return lesson
  const newDay = addDays(lessonDay, weeks * 7)
  return {
    ...lesson,
    id: `${lesson.id}-${newDay}`,
    start: newDay + lesson.start.slice(10),
    end: newDay + lesson.end.slice(10),
  }
}

/** Volgende (of lopende) les van een vak, voor de vakkaart */
export function nextLessonLabel(courseId: CourseId) {
  for (let offset = 0; offset < 14; offset++) {
    const day = addDays(TODAY, offset)
    const lesson = lessonsOn(day).find(
      item =>
        item.courseId === courseId &&
        item.type !== 'examen' &&
        isBefore(NOW, item.end),
    )
    if (!lesson) continue
    const room = lesson.room === 'Online' ? 'online' : lesson.room
    if (isNowBetween(lesson.start, lesson.end)) return `Nu bezig · ${room}`
    return `${formatMoment(lesson.start)} · ${room}`
  }
  return 'Geen les gepland'
}

export function isOpen(assignment: Assignment) {
  return assignment.status !== 'ingediend'
}

/** Open opdrachten eerst (op deadline), daarna ingediende (nieuwste eerst) */
export function sortForCourse(assignments: Assignment[]) {
  const open = assignments
    .filter(isOpen)
    .sort((a, b) => a.deadline.localeCompare(b.deadline))
  const done = assignments
    .filter(assignment => !isOpen(assignment))
    .sort((a, b) => b.deadline.localeCompare(a.deadline))
  return [...open, ...done]
}

export function formatGradeOutOf20(grade: number | null) {
  return grade === null ? 'Nog geen cijfer' : `${String(grade).replace('.', ',')} / 20`
}

export function isTestDone(test: Test) {
  return dayOf(test.date) < TODAY
}

/** Uitleg over het indienen van een toets (zelfde tekst als in Figma) */
export function testSubmissionText(test: Test) {
  const submission = test.submission
  const day = (iso: string) =>
    relativeDay(dayOf(iso))?.toLowerCase() ?? formatShortDate(dayOf(iso))

  if (isTestDone(test)) {
    return `Afgelegd op ${formatShortDate(dayOf(test.date))}. Je antwoorden en de verbetering staan klaar.`
  }
  if (!submission) {
    return 'Geen inzending: je legt dit examen schriftelijk af op de campus.'
  }
  const opens = `${day(submission.opensAt)} · ${timeOf(submission.opensAt)}`
  const closes = `${day(submission.closesAt)} · ${timeOf(submission.closesAt)}`
  if (submission.type === 'quiz') {
    return `De quiz opent ${day(submission.opensAt)} om ${timeOf(submission.opensAt)} en sluit om ${timeOf(submission.closesAt)}.`
  }
  if (submission.type === 'form') {
    return `Het formulier is open van ${opens} tot ${closes}.`
  }
  if (dayOf(submission.opensAt) === dayOf(submission.closesAt)) {
    return `Je dient ${submission.text} in tijdens de toets: ${opens}–${timeOf(submission.closesAt)}.`
  }
  return `Indienen kan van ${opens} tot ${closes}: ${submission.text}.`
}

/** Label van de uitgeschakelde knop, of null als er niets in te dienen is */
export function testAvailableFrom(test: Test) {
  if (isTestDone(test) || !test.submission) return null
  const day = dayOf(test.submission.opensAt)
  const label = relativeDay(day)?.toLowerCase() ?? formatShortDate(day)
  return `Beschikbaar vanaf ${label} · ${timeOf(test.submission.opensAt)}`
}
