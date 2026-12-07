import { ArrowRightIcon } from '../nav/icons/ArrowRightIcon'
import { PencilIcon } from '../nav/icons/PencilIcon'
import { TrashIcon } from '../nav/icons/TrashIcon'
import type { Ref } from 'react'
import { findCourse } from '~/data'
import type { CalendarEvent, Lesson } from '~/data/types'
import { capitalize, dayOf, formatLongDate, timeOf } from '~/lib/dates'
import { LESSON_TYPE_LABEL } from '~/lib/study'
import { Button, ButtonLink } from '../ui/Button'
import { DetailList } from '../ui/DetailList'
import { Dialog } from '../ui/Dialog'

/** Wat je in de agenda kan openen: een les (of examen) of een eigen afspraak */
export type AgendaItem =
  | { kind: 'les'; lesson: Lesson }
  | { kind: 'eigen'; event: CalendarEvent }

interface EventDetailDialogProps {
  id: string
  ref: Ref<HTMLDialogElement>
  item: AgendaItem | null
  /** Id van de dialoog 'Afspraak aanpassen' (invoker command) */
  editDialogId: string
  /** Id van de dialoog 'Afspraak verwijderen?' (invoker command) */
  deleteDialogId: string
  /** 'Aanpassen' en 'Verwijderen' sluiten deze dialoog voor de andere opent */
  onLeave: () => void
}

/** "Donderdag 19 november · 08:30–10:30", of "· hele dag" */
function when(start: string, end: string, allDay = false) {
  const day = capitalize(formatLongDate(dayOf(start)))
  return allDay ? `${day} · hele dag` : `${day} · ${timeOf(start)}–${timeOf(end)}`
}

/**
 * Details van een item in de agenda. Handig als het item in het rooster te
 * klein is om alles te tonen (kort, of naast een ander item).
 * - Les of examen: lokaal, docent en een link naar het vak (navigeren = link).
 * - Eigen afspraak: 'Aanpassen' opent het formulier, ingevuld. 'Verwijderen'
 *   vraagt eerst een bevestiging (je kan het niet ongedaan maken). Rood
 *   omlijnd: destructief, maar minder nadruk dan Aanpassen (→ les
 *   Affordances: een knop die iets verwijdert, ziet er ook zo uit).
 */
export function EventDetailDialog({
  id,
  ref,
  item,
  editDialogId,
  deleteDialogId,
  onLeave,
}: EventDetailDialogProps) {
  if (item?.kind === 'les') {
    const { lesson } = item
    const course = findCourse(lesson.courseId)
    const rows = [
      { label: 'Wanneer', value: when(lesson.start, lesson.end) },
      { label: 'Lokaal', value: lesson.room },
      { label: 'Docent', value: course?.teacher ?? 'Onbekend' },
      ...(lesson.note ? [{ label: 'Opmerking', value: lesson.note }] : []),
    ]
    return (
      <Dialog
        id={id}
        ref={ref}
        title={course?.name ?? 'Les'}
        description={LESSON_TYPE_LABEL[lesson.type]}
        size="small"
      >
        <DetailList rows={rows} />
        <div className="c-dialog__actions c-dialog__actions--start">
          <ButtonLink to={`/vakken/${lesson.courseId}`} icon={ArrowRightIcon}>
            Naar het vak
          </ButtonLink>
        </div>
      </Dialog>
    )
  }

  // Eigen afspraak, of nog niets gekozen (de dialoog staat al in de DOM)
  const event = item?.kind === 'eigen' ? item.event : null
  return (
    <Dialog
      id={id}
      ref={ref}
      title={event?.title ?? 'Afspraak'}
      description="Eigen afspraak"
      size="small"
    >
      {event && (
        <>
          <DetailList
            rows={[
              { label: 'Wanneer', value: when(event.start, event.end, event.allDay) },
              { label: 'Locatie', value: event.location },
            ]}
          />
          <div className="c-dialog__actions c-dialog__actions--start">
            <Button
              variant="primary"
              icon={PencilIcon}
              command="show-modal"
              commandfor={editDialogId}
              onClick={onLeave}
            >
              Aanpassen
            </Button>
            <Button
              variant="danger-outline"
              icon={TrashIcon}
              command="show-modal"
              commandfor={deleteDialogId}
              onClick={onLeave}
            >
              Verwijderen
            </Button>
          </div>
        </>
      )}
    </Dialog>
  )
}
