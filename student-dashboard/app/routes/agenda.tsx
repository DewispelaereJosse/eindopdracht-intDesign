import { ChevronLeft, ChevronRight, Plus } from 'lucide-react'
import { ShareIcon } from '~/components/nav/icons/ShareIcon'
import {
  addTransitionType,
  startTransition,
  useRef,
  useState,
  ViewTransition,
} from 'react'
import { EventDeleteDialog } from '~/components/agenda/EventDeleteDialog'
import {
  EventDetailDialog,
  type AgendaItem,
} from '~/components/agenda/EventDetailDialog'
import { NewEventDialog } from '~/components/agenda/NewEventDialog'
import { ShareAgenda } from '~/components/agenda/ShareAgenda'
import { WeekGrid, type AgendaDay } from '~/components/agenda/WeekGrid'
import { Button } from '~/components/ui/Button'
import { IconButton } from '~/components/ui/IconButton'
import { PageHeader } from '~/components/ui/PageHeader'
import { useStudy } from '~/context/StudyContext'
import { useToast } from '~/context/ToastContext'
import {
  addDays,
  dayOf,
  dayOfMonth,
  formatMonth,
  formatMonthShort,
  formatWeekdayShort,
  isoWeek,
  mondayOf,
  TODAY,
} from '~/lib/dates'
import { useAgendaDays } from '~/lib/agendaDays'
import { lessonsOn } from '~/lib/study'
import { useIsPhone } from '~/lib/useIsPhone'
import '~/components/ui/form.css'
import './agenda.css'

type Layer = 'lessen' | 'opdrachten' | 'eigen'

// Figma: 'Toon: Lessen, Opdrachten, Eigen afspraken'
const LAYERS: { value: Layer; label: string }[] = [
  { value: 'lessen', label: 'Lessen' },
  { value: 'opdrachten', label: 'Opdrachten' },
  { value: 'eigen', label: 'Eigen afspraken' },
]

/** "16 – 20 november 2026" of "30 november – 4 december 2026" */
function formatRange(first: string, last: string) {
  const year = last.slice(0, 4)
  if (first === last)
    return `${dayOfMonth(first)} ${formatMonth(first)} ${year}`
  const sameMonth = formatMonth(first) === formatMonth(last)
  const from = sameMonth
    ? dayOfMonth(first)
    : `${dayOfMonth(first)} ${formatMonth(first)}`
  return `${from} – ${dayOfMonth(last)} ${formatMonth(last)} ${year}`
}

/** Figma: "Ma 16 – Vr 20 november" (of "Do 19 november" bij één dag) */
function formatDayRange(first: string, last: string, shortMonth = false) {
  // Gsm: 'nov' in plaats van 'november', zodat de datum naast de pijlen,
  // 'Vandaag' en 'Afspraak toevoegen' past
  const month = shortMonth ? formatMonthShort : formatMonth
  const end = `${formatWeekdayShort(last)} ${dayOfMonth(last)} ${month(last)}`
  if (first === last) return end
  const sameMonth = month(first) === month(last)
  const start = `${formatWeekdayShort(first)} ${dayOfMonth(first)}`
  return `${sameMonth ? start : `${start} ${month(first)}`} – ${end}`
}

/**
 * Agenda (Figma: 'Agenda'): lessen, deadlines en eigen afspraken.
 * Hoeveel dagen? De instelling 'Dagen in de agenda' (niet gekozen: 1 op
 * gsm, 5 op een groter scherm, zie useAgendaDays): 1–4 dagen starten
 * vandaag (wat komt eraan?), 5–7 dagen starten op maandag (de hele week).
 * Checkboxes = meerdere opties tegelijk aan of uit (→ les Focus on Forms).
 */
export default function AgendaPage() {
  const { assignments, events, removeEvent } = useStudy()
  const { showToast } = useToast()
  const agendaDays = useAgendaDays()
  const isPhone = useIsPhone()
  const [offset, setOffset] = useState(0)
  const [shown, setShown] = useState<Layer[]>(['lessen', 'opdrachten', 'eigen'])
  // Het item waarop je klikte, voor de detail-dialoog
  const [selected, setSelected] = useState<AgendaItem | null>(null)
  // Telt elke keer dat je een item opent: een nieuwe key = een vers
  // aanpas-formulier met de waarden van dat moment
  const [openCount, setOpenCount] = useState(0)
  const detailRef = useRef<HTMLDialogElement>(null)
  const deleteRef = useRef<HTMLDialogElement>(null)
  // Na verwijderen bestaat de afspraak niet meer: dan gaat de focus naar
  // 'Afspraak toevoegen', de knop die het dichtst bij die actie ligt
  const addButtonRef = useRef<HTMLButtonElement>(null)
  // De knoppen in de agenda, per item. Na het aanpassen kan een afspraak
  // verhuizen (ander uur, andere dag, of naar 'hele dag'): dan is het een
  // nieuwe knop, en die vinden we hier terug op zijn sleutel.
  const itemButtons = useRef(new Map<string, HTMLButtonElement>())

  /** Ref-callback: knop bijhouden zolang hij in de DOM staat */
  const itemRef = (key: string) => (button: HTMLButtonElement | null) => {
    if (button) itemButtons.current.set(key, button)
    return () => {
      itemButtons.current.delete(key)
    }
  }

  // Een week tonen = per week verspringen, anders per blok van x dagen
  const isWeek = agendaDays >= 5
  const step = isWeek ? 7 : agendaDays
  const first = addDays(isWeek ? mondayOf(TODAY) : TODAY, offset * step)
  const last = addDays(first, agendaDays - 1)
  const range = formatRange(first, last)
  const isCurrent = offset === 0
  const unit = isWeek
    ? 'week'
    : agendaDays === 1
      ? 'dag'
      : `${agendaDays} dagen`

  // Alles wat je kan berekenen, bereken je tijdens het renderen (→ les React intro)
  const days: AgendaDay[] = Array.from({ length: agendaDays }, (_, index) => {
    const day = addDays(first, index)
    return {
      day,
      lessons: shown.includes('lessen') ? lessonsOn(day) : [],
      deadlines: shown.includes('opdrachten')
        ? assignments.filter(a => dayOf(a.deadline) === day)
        : [],
      events: shown.includes('eigen')
        ? events.filter(e => dayOf(e.start) === day)
        : [],
    }
  })
  const itemCount = days.reduce(
    (total, d) =>
      total + d.lessons.length + d.deadlines.length + d.events.length,
    0,
  )

  function goTo(direction: 'vorige' | 'volgende') {
    startTransition(() => {
      addTransitionType('in-kaart')
      addTransitionType(`naar-${direction}`)
      setOffset(current => current + (direction === 'volgende' ? 1 : -1))
    })
  }

  /** Klik op een les of afspraak: details tonen in een dialoog.
      Sluit je die dialoog, dan zet de browser de focus zelf terug. */
  function openItem(item: AgendaItem) {
    setSelected(item)
    setOpenCount(count => count + 1)
    detailRef.current?.showModal()
  }

  /** De knop van de gekozen eigen afspraak in de agenda (voor de focus) */
  function focusSelectedEvent() {
    if (selected?.kind !== 'eigen') return
    itemButtons.current.get(`eigen-${selected.event.id}`)?.focus()
  }

  function confirmDelete() {
    if (selected?.kind !== 'eigen') return
    removeEvent(selected.event.id)
    deleteRef.current?.close()
    showToast(`Afspraak ‘${selected.event.title}’ verwijderd`)
    setSelected(null)
    addButtonRef.current?.focus()
  }

  /** Aan- of uitvinken: in een transition, zodat de items vervagen in
      plaats van te verspringen (zie LayerTransition). 'in-kaart': de
      pagina zelf animeert dan niet mee. */
  function toggleLayer(layer: Layer) {
    startTransition(() => {
      addTransitionType('in-kaart')
      addTransitionType('laag-wissel')
      setShown(current =>
        current.includes(layer)
          ? current.filter(l => l !== layer)
          : [...current, layer],
      )
    })
  }

  return (
    <>
      <title>Agenda · Mijn studie</title>
      <PageHeader
        eyebrow={`Week ${isoWeek(first)} · ${range}`}
        title="Agenda"
        // Gsm: enkel het icoon, links van Voorlezen op de rij van de titel
        // (geen extra rij). aria-label geeft dezelfde naam als de tekst op
        // een groot scherm (→ les Accessibility: elke control heeft een naam).
        actionsBesideTitle
        actions={
          isPhone ? (
            <IconButton
              icon={ShareIcon}
              label="Agenda delen"
              command="show-modal"
              commandfor="agenda-delen"
            />
          ) : (
            <Button
              icon={ShareIcon}
              command="show-modal"
              commandfor="agenda-delen"
            >
              Agenda delen
            </Button>
          )
        }
      />

      <div className="p-agenda__controls">
        <div className="p-agenda__toolbar">
          <form onSubmit={event => event.preventDefault()}>
            <fieldset className="c-fieldset p-agenda__layers">
              <legend className="p-agenda__legend-label">Toon:</legend>
              {/* Eigen container naast 'Toon:': past het niet op één regel
                  (gsm), dan begint de volgende regel onder 'Lessen', niet
                  onder 'Toon:' */}
              <div className="p-agenda__layer-options">
                {LAYERS.map(layer => (
                  <label key={layer.value} className="c-choice">
                    <input
                      type="checkbox"
                      name="toon"
                      value={layer.value}
                      checked={shown.includes(layer.value)}
                      onChange={() => toggleLayer(layer.value)}
                    />
                    {layer.label}
                  </label>
                ))}
              </div>
            </fieldset>
          </form>

          {!isPhone && (
            <Button
              ref={addButtonRef}
              variant="primary"
              icon={Plus}
              command="show-modal"
              commandfor="nieuwe-afspraak"
            >
              Afspraak toevoegen
            </Button>
          )}
        </div>

        <div className="p-agenda__period">
          <IconButton
            icon={ChevronLeft}
            label={`Vorige ${unit}`}
            onClick={() => goTo('vorige')}
          />
          <IconButton
            icon={ChevronRight}
            label={`Volgende ${unit}`}
            onClick={() => goTo('volgende')}
          />
          <p className="text-label-14">
            {formatDayRange(first, last, isPhone)}
          </p>
          {!isCurrent && (
            <Button onClick={() => startTransition(() => setOffset(0))}>
              Vandaag
            </Button>
          )}
          {/* Gsm: enkel het icoon, rechts op de rij van de pijlen (geen
              eigen rij). Paars = de hoofdactie, ook zonder tekst; de naam
              staat in aria-label. Na het bewaren komt de focus hier terug
              (addButtonRef). */}
          {isPhone && (
            <IconButton
              ref={addButtonRef}
              variant="primary"
              icon={Plus}
              label="Afspraak toevoegen"
              className="p-agenda__add"
              command="show-modal"
              commandfor="nieuwe-afspraak"
            />
          )}
        </div>
      </div>

      {/* Staat altijd in de DOM, zodat een screen reader de wissel meldt */}
      <p className="visually-hidden" aria-live="polite">
        {range}: {itemCount} {itemCount === 1 ? 'item' : 'items'}
      </p>

      <ViewTransition
        key={first}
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
        default="none"
      >
        <WeekGrid days={days} onOpen={openItem} itemRef={itemRef} />
      </ViewTransition>

      <ul className="p-agenda__legend" aria-label="Legende">
        <li>
          <span className="p-agenda__swatch" data-soort="les" />
          Les of labo
        </li>
        <li>
          <span className="p-agenda__swatch" data-soort="examen" />
          Examen
        </li>
        <li>
          <span className="p-agenda__swatch" data-soort="eigen" />
          Eigen afspraak
        </li>
      </ul>

      <NewEventDialog id="nieuwe-afspraak" />
      <EventDetailDialog
        id="agenda-item"
        ref={detailRef}
        item={selected}
        editDialogId="afspraak-aanpassen"
        deleteDialogId="afspraak-verwijderen"
        onLeave={() => detailRef.current?.close()}
      />
      <EventDeleteDialog
        id="afspraak-verwijderen"
        ref={deleteRef}
        event={selected?.kind === 'eigen' ? selected.event : undefined}
        onConfirm={confirmDelete}
        onCancel={() => deleteRef.current?.close()}
        // Annuleren, Esc of het kruisje: terug naar de afspraak. Na
        // verwijderen is selected leeg en staat de focus al op 'toevoegen'.
        onClose={focusSelectedEvent}
      />
      {/* Aanpassen = hetzelfde formulier, ingevuld. Na sluiten gaat de focus
          naar de afspraak in de agenda: de knop 'Aanpassen' is dan weg, en
          zonder dit belandt de focus nergens (→ les Accessibility). */}
      <NewEventDialog
        key={openCount}
        id="afspraak-aanpassen"
        event={selected?.kind === 'eigen' ? selected.event : undefined}
        onClose={focusSelectedEvent}
      />
      <ShareAgenda />
    </>
  )
}
