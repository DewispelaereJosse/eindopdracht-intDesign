// Concepten: notitieblok met pen, niet het potlood van 'Kaarten aanpassen'
// en niet het document met pen van 'Ondertekenen' (Contracten). Eén icoon =
// één betekenis (→ les Affordances)
import { ChevronLeft, Inbox, NotebookPen } from 'lucide-react'
import { SendIcon } from '~/components/nav/icons/SendIcon'
import {
  addTransitionType,
  startTransition,
  useState,
  ViewTransition,
} from 'react'
import { Outlet, useParams } from 'react-router'
import { MessageRow } from '~/components/messages/MessageRow'
import { NewMessageDialog } from '~/components/messages/NewMessageDialog'
import { Button } from '~/components/ui/Button'
import { IconButtonLink } from '~/components/ui/IconButton'
import { Card } from '~/components/ui/Card'
import { PageHeader } from '~/components/ui/PageHeader'
import { ToggleGroup, type ToggleOption } from '~/components/ui/ToggleGroup'
import { useStudy } from '~/context/StudyContext'
import type { Draft, Message, SentMessage } from '~/data/types'
import { formatMessageTime } from '~/lib/dates'
import { useMediaQuery } from '~/lib/useIsPhone'
import './berichten.css'
import './bericht.css'

type Folder = 'ontvangen' | 'verzonden' | 'concepten'
type Filter = 'alles' | 'aankondiging' | 'gesprek'

const FILTERS = [
  { value: 'alles' as const, label: 'Alles' },
  { value: 'aankondiging' as const, label: 'Aankondigingen' },
  { value: 'gesprek' as const, label: 'Gesprekken' },
]

/** Hoort dit bericht bij de gekozen soort? */
function matchesFilter(message: Message, filter: Filter) {
  return filter === 'alles' || message.type === filter
}

/**
 * Berichten (Figma: 'Berichten'): lijst links, het geopende bericht rechts.
 * Het bericht heeft een eigen URL (/berichten/m1), dus de <Outlet /> toont
 * het. Op gsm staat de lijst óf het bericht op het scherm.
 */
export default function MessagesPage() {
  const { messageId } = useParams()
  // Smal (zoals berichten.css): met een open bericht is de lijst weg
  const isNarrow = useMediaQuery('(width < 64rem)')
  const { messages, sent, drafts, unreadCount } = useStudy()
  const [folder, setFolder] = useState<Folder>('ontvangen')
  const [filter, setFilter] = useState<Filter>('alles')

  const received = [...messages]
    .sort((a, b) => b.sentAt.localeCompare(a.sentAt))
    .filter(message => matchesFilter(message, filter))

  /** Een andere map: een andere lijst. Type 'lijst-wissel': de hele lijst
      wisselt (fade through: de oude vervaagt, daarna de nieuwe).
      'in-kaart': de pagina en het geopende bericht animeren niet mee
      (zie AppLayout). */
  function changeFolder(next: Folder) {
    startTransition(() => {
      addTransitionType('in-kaart')
      addTransitionType('lijst-wissel')
      setFolder(next)
    })
  }

  /** Een ander filter: dezelfde lijst, met meer of minder berichten.
      Type 'filter-wissel': elk bericht beweegt apart (zie de lijst).
      Twee gevallen slaan een stap over (global.css), anders wacht je op
      niets:
      - geen enkel bericht valt weg (Gesprekken → Alles): 'filter-niets-weg'
      - geen enkel bericht blijft (Aankondigingen → Gesprekken):
        'filter-niets-blijft'
      - geen enkel bericht schuift op (wat erbij komt, komt onderaan):
        'filter-niets-schuift', de nieuwe hoeven niet te wachten */
  function changeFilter(next: Filter) {
    const before = received.filter(m => matchesFilter(m, filter))
    const after = received.filter(m => matchesFilter(m, next))
    const somethingLeaves = before.some(m => !after.includes(m))
    const somethingStays = after.some(m => before.includes(m))
    // Een bericht dat blijft, schuift op als zijn plek in de lijst verandert
    const somethingMoves = after.some(
      (m, index) => before.includes(m) && before.indexOf(m) !== index,
    )
    startTransition(() => {
      addTransitionType('in-kaart')
      addTransitionType('filter-wissel')
      if (!somethingLeaves) addTransitionType('filter-niets-weg')
      if (!somethingStays) addTransitionType('filter-niets-blijft')
      if (!somethingMoves) addTransitionType('filter-niets-schuift')
      setFilter(next)
    })
  }

  // Figma 'Maptab': Ontvangen toont de ongelezen (brand, vraagt aandacht),
  // Concepten het aantal concepten (grijs, enkel info)
  const folders: ToggleOption<Folder>[] = [
    {
      value: 'ontvangen',
      label: 'Ontvangen',
      icon: Inbox,
      count: unreadCount,
      countLabel: 'ongelezen',
      countTone: 'brand',
    },
    { value: 'verzonden', label: 'Verzonden', icon: SendIcon },
    {
      value: 'concepten',
      label: 'Concepten',
      icon: NotebookPen,
      count: drafts.length,
      countLabel: drafts.length === 1 ? 'concept' : 'concepten',
    },
  ]

  const shownCount =
    folder === 'ontvangen'
      ? received.length
      : folder === 'verzonden'
        ? sent.length
        : drafts.length

  return (
    <>
      {/* Met een open bericht zet de kindroute de titel */}
      {!messageId && <title>Berichten · Mijn studie</title>}
      <PageHeader
        eyebrow="Aankondigingen van docenten en gesprekken met medestudenten"
        title="Berichten"
        back={
          // Gsm en tablet: met een open bericht is de lijst weg. Dit brengt
          // je terug (een link: navigeren, → les Routing). Breed scherm:
          // lijst en bericht staan naast elkaar, dan is hij niet nodig.
          messageId && isNarrow ? (
            <IconButtonLink
              to="/berichten"
              icon={ChevronLeft}
              label="Terug naar alle berichten"
            />
          ) : undefined
        }
      />

      {/* Eigen boundaries rond lijst en bericht: een ander bericht openen
          animeert enkel het bericht, niet de hele pagina (geen haperen).
          React activeert de dichtstbijzijnde <ViewTransition> rond een wijziging. */}
      <div className="p-berichten" data-open={messageId ? true : undefined}>
        {/* Wordt de kaart hoger of lager (gsm: de lijst bepaalt de hoogte),
            dan schuift haar onderrand mee in plaats van te verspringen */}
        <ViewTransition
          default="none"
          update={{
            'lijst-wissel': 'kaart-groei',
            'filter-wissel': 'kaart-groei',
            default: 'none',
          }}
        >
          <Card
            className="p-berichten__list"
            title="Overzicht"
            subtitle={`${unreadCount} ongelezen · nieuwste eerst`}
            actions={
              <Button
                variant="primary"
                icon={SendIcon}
                command="show-modal"
                commandfor="nieuw-bericht"
              >
                Nieuw bericht
              </Button>
            }
          >
            <div className="p-berichten__controls">
              <ToggleGroup
                label="Map"
                options={folders}
                value={folder}
                onChange={changeFolder}
                variant="tabs"
              />
              {/* Enkel bij Ontvangen: vervaagt in en uit */}
              {folder === 'ontvangen' && (
                <ViewTransition
                  default="none"
                  enter={{ 'lijst-wissel': 'vervaag-in', default: 'none' }}
                  exit={{ 'lijst-wissel': 'vervaag-uit', default: 'none' }}
                >
                  <ToggleGroup
                    label="Soort bericht"
                    options={FILTERS}
                    value={filter}
                    onChange={changeFilter}
                  />
                </ViewTransition>
              )}
            </div>

            <p className="visually-hidden" aria-live="polite">
              {shownCount} {shownCount === 1 ? 'bericht' : 'berichten'}
            </p>

            {/* Een key per map: een andere map = een nieuwe lijst. De oude
                vervaagt uit, de nieuwe vervaagt in.
                Een ander filter = dezelfde lijst (geen nieuwe key). Dan wordt
                de lijst een venster ('lijst-venster') dat de berichten
                afknipt: tijdens de animatie zijn de berichten een laag
                bovenop de pagina, en zonder venster zou een bericht dat
                weggescrold is even over de rand van de kaart te zien zijn. */}
            <ViewTransition
              key={folder}
              default="none"
              enter={{ 'lijst-wissel': 'vervaag-in', default: 'none' }}
              exit={{ 'lijst-wissel': 'vervaag-uit', default: 'none' }}
              update={{ 'filter-wissel': 'lijst-venster', default: 'none' }}
            >
              {folder === 'ontvangen' ? (
                <ul className="p-berichten__items c-card__scroll">
                  {/* Elk bericht apart (key = het id), enkel bij een filter:
                      wat wegvalt vervaagt, wat blijft schuift naar zijn
                      nieuwe plek, wat erbij komt vervaagt in zodra er plaats
                      is. De volgorde staat in global.css. */}
                  {received.map(message => (
                    <ViewTransition
                      key={message.id}
                      default="none"
                      enter={{ 'filter-wissel': 'filter-in', default: 'none' }}
                      exit={{ 'filter-wissel': 'filter-uit', default: 'none' }}
                      update={{
                        'filter-wissel': 'filter-schuif',
                        default: 'none',
                      }}
                    >
                      <li>
                        <MessageRow message={message} showPreview />
                      </li>
                    </ViewTransition>
                  ))}
                </ul>
              ) : (
                <OutgoingList items={folder === 'verzonden' ? sent : drafts} />
              )}
            </ViewTransition>
          </Card>
        </ViewTransition>

        {/* 'in-kaart' (bv. een melding die verdwijnt): geen paginawissel */}
        <ViewTransition
          default="none"
          update={{ 'in-kaart': 'none', default: 'pagina' }}
        >
          <div className="p-berichten__detail">
            <Outlet />
          </div>
        </ViewTransition>
      </div>

      <NewMessageDialog id="nieuw-bericht" />
    </>
  )
}

/** Verzonden berichten en concepten: aan wie, wanneer, de tekst */
function OutgoingList({ items }: { items: (SentMessage | Draft)[] }) {
  if (items.length === 0) {
    return <p className="text-body-14 text-subtle">Hier staat nog niets.</p>
  }

  return (
    <ul className="p-berichten__items c-card__scroll">
      {items.map(item => {
        const date = 'sentAt' in item ? item.sentAt : item.savedAt
        return (
          <li key={item.id} className="p-berichten__outgoing">
            <p className="p-berichten__outgoing-top">
              <span className="text-label-14">Aan {item.to.name}</span>
              <time className="text-label-12 text-subtle" dateTime={date}>
                {formatMessageTime(date)}
              </time>
            </p>
            <p className="text-body-14">{item.text}</p>
          </li>
        )
      })}
    </ul>
  )
}
