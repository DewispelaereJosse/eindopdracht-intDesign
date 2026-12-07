import { ChevronLeft, ChevronRight } from 'lucide-react'
import {
  addTransitionType,
  startTransition,
  useState,
  ViewTransition,
} from 'react'
import type { Decoration } from '~/lib/dashboard'
import {
  addDays,
  capitalize,
  formatShortDate,
  mondayOf,
  relativeDay,
  TODAY,
} from '~/lib/dates'
import { lessonsOn } from '~/lib/study'
import { useIsPhone } from '~/lib/useIsPhone'
import { Card } from '../ui/Card'
import { IconButton } from '../ui/IconButton'
import { ToggleGroup } from '../ui/ToggleGroup'
import { LessonItem } from './LessonItem'
import { LessonWeek } from './LessonWeek'
import './ScheduleCard.css'

type View = 'dag' | 'week'

const VIEWS = [
  { value: 'dag' as const, label: 'Dag' },
  { value: 'week' as const, label: 'Week' },
]

/**
 * Figma: kaart 'Lesrooster' met datumnavigatie en Dag/Week.
 * Klik je naast de knoppen (op een les, de witruimte …), dan open je de
 * agenda: de titel is een stretched link (zie Card).
 *
 * De wissel staat in startTransition: alleen dan animeert <ViewTransition>
 * (een gewone setState animeert niet, → les View transitions).
 * addTransitionType geeft de richting mee: volgende dag schuift van rechts in.
 */
export function ScheduleCard({ decoration }: { decoration?: Decoration }) {
  const [view, setView] = useState<View>('dag')
  const isPhone = useIsPhone()
  // Gsm: enkel de dag (een week van 5 kolommen is daar niet leesbaar; de
  // agenda toont de week). Berekend tijdens het renderen, geen state.
  const shown: View = isPhone ? 'dag' : view
  const [day, setDay] = useState(TODAY)

  const step = shown === 'week' ? 7 : 1
  const lessons = lessonsOn(day)
  const monday = mondayOf(day)

  function goTo(direction: 'vorige' | 'volgende') {
    startTransition(() => {
      addTransitionType('in-kaart')
      addTransitionType('rooster-wissel')
      addTransitionType(`naar-${direction}`)
      setDay(current =>
        addDays(current, direction === 'volgende' ? step : -step),
      )
    })
  }

  function changeView(newView: View) {
    startTransition(() => {
      addTransitionType('in-kaart')
      addTransitionType('rooster-wissel')
      setView(newView)
    })
  }

  const dayLabel = relativeDay(day) ?? capitalize(formatShortDate(day))
  const isThisWeek = monday === mondayOf(TODAY)
  const label =
    shown === 'dag'
      ? dayLabel
      : isThisWeek
        ? 'Deze week'
        : `Week van ${formatShortDate(monday)}`
  const subtitle =
    shown === 'dag'
      ? `${dayLabel} · ${lessons.length} ${lessons.length === 1 ? 'lesmoment' : 'lesmomenten'}`
      : 'Maandag tot vrijdag'

  return (
    <Card
      title="Lesrooster"
      subtitle={subtitle}
      to="/agenda"
      linkHint="open de agenda"
      decoration={decoration}
      actions={
        <>
          <div className="c-schedule-card__nav">
            <IconButton
              icon={ChevronLeft}
              label={shown === 'dag' ? 'Vorige dag' : 'Vorige week'}
              onClick={() => goTo('vorige')}
            />
            <p className="text-label-14" aria-live="polite">
              {label}
            </p>
            <IconButton
              icon={ChevronRight}
              label={shown === 'dag' ? 'Volgende dag' : 'Volgende week'}
              onClick={() => goTo('volgende')}
            />
          </div>
          {/* Op gsm valt er niets te kiezen: geen knoppen die niets doen */}
          {!isPhone && (
            <ToggleGroup
              label="Weergave"
              options={VIEWS}
              value={view}
              onChange={changeView}
            />
          )}
        </>
      }
    >
      {/* Groot scherm: scrollt binnen de kaart (zoals Opdrachten); gsm en
          tablet: nooit (start.css). tabIndex: ook met het
          toetsenbord te scrollen, want lessen zelf zijn geen links. En een
          [tabindex] ligt boven de link-laag van de kaart (Card.css), zodat
          het muiswiel de lijst scrolt in plaats van op de link te vallen. */}
      {/* Het scrollvak is zelf een view-transition-groep, enkel bij Dag/Week
          en vorige/volgende (eigen type 'rooster-wissel'). De lessen erin
          worden er een kind van (view-transition-group: nearest in de css)
          en de groep knipt ze af: zo steken ze tijdens de animatie niet
          onder de kaart uit.
          Niet op 'in-kaart': dat type zet Start ook bij het verplaatsen van
          kaarten. Dan zou dit vak een aparte laag worden die blijft staan
          terwijl de kaart verhuist, en op het einde terugspringen. Nu doet
          het vak dan niets ('none') en schuift het mee met de kaart. */}
      <ViewTransition
        default="none"
        update={{ 'rooster-wissel': 'rooster-venster', default: 'none' }}
      >
        <div
          className="c-schedule-card__body c-card__scroll"
          tabIndex={0}
          role="region"
          aria-label={shown === 'week' ? 'Lessen deze week' : 'Lessen'}
        >
          {/* update="none": verhuist of schaalt de kaart, dan beweegt de inhoud
            mee met de kaart, niet als een aparte laag (anders loopt ze achter) */}
          <ViewTransition
            key={`${shown}-${day}`}
            update="none"
            enter={{
              'naar-volgende': 'schuif-in-rechts',
              'naar-vorige': 'schuif-in-links',
              default: 'vervaag-in',
            }}
            exit={{
              'naar-volgende': 'schuif-uit-links',
              'naar-vorige': 'schuif-uit-rechts',
              default: 'vervaag-uit',
            }}
          >
            {shown === 'week' ? (
              <LessonWeek monday={monday} />
            ) : lessons.length > 0 ? (
              <ol className="c-schedule-card__list">
                {lessons.map(lesson => (
                  <LessonItem key={lesson.id} lesson={lesson} />
                ))}
              </ol>
            ) : (
              <p className="c-schedule-card__empty">Geen lessen op deze dag.</p>
            )}
          </ViewTransition>
        </div>
      </ViewTransition>
    </Card>
  )
}
