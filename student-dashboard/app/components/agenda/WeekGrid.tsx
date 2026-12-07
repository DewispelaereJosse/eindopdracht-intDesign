import { CircleExclamationPoint, ClipboardList } from 'lucide-react'
import type { CSSProperties } from 'react'
import { Link } from 'react-router'
import { findCourse } from '~/data'
import type { Assignment, CalendarEvent, Lesson } from '~/data/types'
import {
  dayOf,
  dayOfMonth,
  formatWeekdayShort,
  isNowBetween,
  minutesOf,
  NOW,
  timeOf,
  TODAY,
} from '~/lib/dates'
import { placeSideBySide, type Placement } from '~/lib/overlap'
import { LESSON_TYPE_LABEL } from '~/lib/study'
import { AssignmentStatusBadge } from '../courses/AssignmentStatusBadge'
import type { AgendaItem } from './EventDetailDialog'
import { LayerTransition } from './LayerTransition'
import './WeekGrid.css'

// Het rooster loopt van 08:00 tot 20:00, in vakjes van een kwartier
const START = 8 * 60
const END = 20 * 60
const SLOT = 15
const HOURS = Array.from({ length: (END - START) / 60 }, (_, i) => 8 + i)

/** Klik op een item: welk item je opende */
export type OpenItem = (item: AgendaItem) => void
/** Ref-callback per knop, met een sleutel als 'les-l12' of 'eigen-e3' */
export type ItemRef = (
  key: string,
) => (button: HTMLButtonElement | null) => void

export interface AgendaDay {
  day: string
  lessons: Lesson[]
  deadlines: Assignment[]
  events: CalendarEvent[]
}

/** Rij-lijnen in het grid voor een begin- en einduur (geklemd tussen 8 en 20u) */
function rowsFor(start: string, end: string): CSSProperties {
  const clamp = (minutes: number) => Math.min(Math.max(minutes, START), END)
  const from = (clamp(minutesOf(start)) - START) / SLOT + 1
  const to = (clamp(minutesOf(end)) - START) / SLOT + 1
  return { gridRow: `${from} / ${Math.max(to, from + 1)}` }
}

/** true als het item een kolom deelt met een ander (voor data-naast) */
function isBesideOther(placement: Placement | undefined) {
  return placement && placement.columns > 1 ? true : undefined
}

/** Rijen + kolom: wat tegelijk valt, staat naast elkaar (zie lib/overlap) */
function placeItem(
  start: string,
  end: string,
  placement: Placement | undefined,
): CSSProperties {
  return {
    ...rowsFor(start, end),
    '--kolom': placement?.column ?? 0,
    '--kolommen': placement?.columns ?? 1,
  } as CSSProperties
}

/**
 * Weekrooster (Figma: 'Agenda (desktop)' en 'Agenda (gsm)').
 * Subgrid: de dagen zijn een echte lijst (<ol> met per dag een <h2> en een
 * <ul>), maar ze delen de rijen en kolommen van één groot grid. Zo staan alle
 * uren op dezelfde lijn zonder de HTML-structuur op te geven.
 */
export function WeekGrid({
  days,
  onOpen,
  itemRef,
}: {
  days: AgendaDay[]
  onOpen: OpenItem
  itemRef: ItemRef
}) {
  return (
    <div className="c-week-scroller">
      <div
        className="c-week"
        style={{ '--dagen': days.length } as CSSProperties}
      >
        <div className="c-week__times" aria-hidden="true">
          {/* Ook het raster zelf (urenkolom, deadlines-rij, uurlijnen per
              dag) glijdt bij het aan- of uitvinken, in plaats van te
              verspringen als de deadlines-rij hoger of lager wordt */}
          <LayerTransition>
            <span className="c-week__deadline-label">
              {/* Eigen groep: het icoon glijdt naar het nieuwe midden van
                  de rij, in plaats van op twee plekken tegelijk te staan */}
              <LayerTransition>
                <ClipboardList />
              </LayerTransition>
            </span>
          </LayerTransition>
          <LayerTransition>
            <div className="c-week__hours">
              {HOURS.map(hour => (
                <span
                  key={hour}
                  className="c-week__hour"
                  style={{ gridRow: `${(hour - 8) * 4 + 1} / span 4` }}
                >
                  {String(hour).padStart(2, '0')}:00
                </span>
              ))}
            </div>
          </LayerTransition>
        </div>

        <ol className="c-week__days">
          {days.map(agendaDay => (
            <WeekDay
              key={agendaDay.day}
              agendaDay={agendaDay}
              onOpen={onOpen}
              itemRef={itemRef}
            />
          ))}
        </ol>
      </div>
    </div>
  )
}

function WeekDay({
  agendaDay,
  onOpen,
  itemRef,
}: {
  agendaDay: AgendaDay
  onOpen: OpenItem
  itemRef: ItemRef
}) {
  const { day, lessons, deadlines } = agendaDay
  // Hele dag = bovenaan bij de deadlines (zoals op een iPhone), de rest in
  // het rooster op hun uur
  const allDayEvents = agendaDay.events.filter(event => event.allDay)
  const events = agendaDay.events.filter(event => !event.allDay)

  const isToday = day === TODAY
  const nowRatio = (minutesOf(NOW) - START) / (END - START)
  // Lessen en eigen afspraken samen: ook een les en een afspraak kunnen
  // overlappen. Een voorvoegsel houdt de id's uniek.
  const placements = placeSideBySide([
    ...lessons.map(lesson => ({ ...lesson, id: `les-${lesson.id}` })),
    ...events.map(event => ({ ...event, id: `eigen-${event.id}` })),
  ])

  return (
    <li className="c-week__day" data-vandaag={isToday || undefined}>
      <h2 className="c-week__day-head">
        <span className="text-subtle">{formatWeekdayShort(day)}</span>{' '}
        <span className="c-week__date">{dayOfMonth(day)}</span>
        {isToday && <span className="c-week__today">Vandaag</span>}
      </h2>

      <LayerTransition>
        <ul className="c-week__deadlines" aria-label="Hele dag en deadlines">
          {allDayEvents.map(event => (
            <LayerTransition key={event.id}>
              <li className="c-week__allday">
                <button
                  type="button"
                  className="c-week__open text-label-14"
                  aria-haspopup="dialog"
                  ref={itemRef(`eigen-${event.id}`)}
                  onClick={() => onOpen({ kind: 'eigen', event })}
                >
                  {event.title}
                </button>
                <span className="text-label-12 text-subtle">Hele dag</span>
              </li>
            </LayerTransition>
          ))}
          {deadlines.map(assignment => (
            <LayerTransition key={assignment.id}>
              <li>
                <Link
                  to={`/vakken/${assignment.courseId}/opdrachten/${assignment.id}`}
                  className="c-week__deadline"
                >
                  <span className="c-week__deadline-top">
                    <span className="text-label-12 text-subtle">
                      {timeOf(assignment.deadline)}
                    </span>
                    <AssignmentStatusBadge status={assignment.status} />
                  </span>
                  <span className="text-label-14">{assignment.title}</span>
                </Link>
              </li>
            </LayerTransition>
          ))}
        </ul>
      </LayerTransition>

      <LayerTransition>
        <ul className="c-week__items" aria-label="Lessen en afspraken">
          {lessons.map(lesson => {
            const isNow = isNowBetween(lesson.start, lesson.end)
            const room = lesson.room === 'Online' ? 'online' : lesson.room
            return (
              <LayerTransition key={lesson.id}>
                <li
                  className="c-week__item"
                  data-soort={lesson.type === 'examen' ? 'examen' : 'les'}
                  data-nu={isNow || undefined}
                  data-naast={isBesideOther(placements.get(`les-${lesson.id}`))}
                  style={placeItem(
                    lesson.start,
                    lesson.end,
                    placements.get(`les-${lesson.id}`),
                  )}
                >
                  {/* De knop draagt de naam; zijn ::after bedekt het hele blok,
                  zodat je overal in het blok kan klikken (→ les Affordances) */}
                  <button
                    type="button"
                    className="c-week__open text-label-14"
                    aria-haspopup="dialog"
                    ref={itemRef(`les-${lesson.id}`)}
                    onClick={() => onOpen({ kind: 'les', lesson })}
                  >
                    {findCourse(lesson.courseId)?.name}
                  </button>
                  {/* Figma toont het uur niet (het staat in de urenkolom). Die
                  kolom is aria-hidden, dus voor een screen reader wel. */}
                  <span className="c-week__meta">
                    <span className="visually-hidden">
                      {timeOf(lesson.start)} tot {timeOf(lesson.end)},{' '}
                    </span>
                    {LESSON_TYPE_LABEL[lesson.type]} · {room}
                    {lesson.note && ` · ${lesson.note}`}
                    {isNow && ' · nu bezig'}
                  </span>
                  {lesson.type === 'examen' && (
                    <CircleExclamationPoint
                      className="c-week__icon"
                      aria-hidden="true"
                    />
                  )}
                </li>
              </LayerTransition>
            )
          })}
          {events.map(event => (
            <LayerTransition key={event.id}>
              <li
                className="c-week__item"
                data-soort="eigen"
                data-naast={isBesideOther(placements.get(`eigen-${event.id}`))}
                style={placeItem(
                  event.start,
                  event.end,
                  placements.get(`eigen-${event.id}`),
                )}
              >
                <button
                  type="button"
                  className="c-week__open text-label-14"
                  aria-haspopup="dialog"
                  ref={itemRef(`eigen-${event.id}`)}
                  onClick={() => onOpen({ kind: 'eigen', event })}
                >
                  {event.title}
                </button>
                <span className="c-week__meta">
                  {timeOf(event.start)}–{timeOf(event.end)} · {event.location}
                </span>
              </li>
            </LayerTransition>
          ))}
          {isToday && dayOf(NOW) === day && (
            <li
              className="c-week__now"
              aria-hidden="true"
              style={{ '--nu': nowRatio } as CSSProperties}
            />
          )}
        </ul>
      </LayerTransition>
    </li>
  )
}
