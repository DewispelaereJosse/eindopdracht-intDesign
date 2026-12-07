import { Check } from 'lucide-react'
import {
  addTransitionType,
  startTransition,
  useState,
  ViewTransition,
} from 'react'
import { AssignmentsCard } from '~/components/dashboard/AssignmentsCard'
import { CardDecorationDialog } from '~/components/dashboard/CardDecorationDialog'
import { CardSlot } from '~/components/dashboard/CardSlot'
import { EditBar } from '~/components/dashboard/EditBar'
import { LayoutPanel } from '~/components/dashboard/LayoutPanel'
import { MessagesCard } from '~/components/dashboard/MessagesCard'
import { ResultsCard } from '~/components/dashboard/ResultsCard'
import { ScheduleCard } from '~/components/dashboard/ScheduleCard'
import { SizePanel } from '~/components/dashboard/SizePanel'
import { PencilIcon } from '~/components/nav/icons/PencilIcon'
import { Button } from '~/components/ui/Button'
import { PageHeader } from '~/components/ui/PageHeader'
import { useToast } from '~/context/ToastContext'
import { progress } from '~/data'
import {
  CARD_NAMES,
  HEIGHT_LABELS,
  hasCustomSizes,
  mobileHeightOf,
  NO_DECORATION,
  sizesOf,
  updateDashboard,
  useDashboard,
  WIDTH_LABELS,
  type CardId,
  type CardSize,
  type DashboardState,
  type Decoration,
  type MobileHeight,
} from '~/lib/dashboard'
import { capitalize, formatLongDate, greeting, TODAY } from '~/lib/dates'
import './start.css'

/** Waarom 'Klein' op gsm niet kan voor deze kaart (Formaatpaneel).
    Klein = dicht, open met 'Toon alle' (ShowAllButton). */
const NO_SMALL_ON_MOBILE: Partial<Record<CardId, string>> = {
  resultaten: 'Een grafiek zie je altijd helemaal.',
  lesrooster: 'Toont altijd alle lessen van de dag.',
  berichten:
    'Toont enkel de ongelezen berichten, de rest via ‘Alle berichten’.',
}

/** De juiste kaart voor een id (een switch: geen component uit een object) */
function renderCard(id: CardId, decoration?: Decoration) {
  switch (id) {
    case 'lesrooster':
      return <ScheduleCard decoration={decoration} />
    case 'opdrachten':
      return <AssignmentsCard decoration={decoration} />
    case 'resultaten':
      return <ResultsCard decoration={decoration} />
    case 'berichten':
      return <MessagesCard decoration={decoration} />
  }
}

/** Wissel twee kaarten van plaats in de volgorde */
function swapCards(order: CardId[], a: CardId, b: CardId) {
  return order.map(id => (id === a ? b : id === b ? a : id))
}

/**
 * Start (Figma: 'Dashboard'). Beantwoordt in 5 seconden:
 * welke les heb ik nu, wat moet ik indienen, wat is er nieuw.
 * DOM-volgorde = visuele volgorde: de kaarten staan in de gekozen volgorde.
 *
 * Interactie 'Kaarten aanpassen':
 *   trigger  klik op 'Kaarten aanpassen'
 *   rules    je werkt op een kopie (draft); 'Klaar' bewaart, 'Annuleren'
 *            gooit weg. Eén kaart tegelijk kiezen om te versieren.
 *   feedback kaders rond de kaarten, de bewerkbalk vervangt de tabbalk,
 *            gewisselde of geschaalde kaarten schuiven en groeien naar hun
 *            nieuwe plek (named view transitions), een melding voor
 *            screenreaders
 *   loops    de keuzes blijven bewaard (localStorage)
 */
export default function StartPage() {
  const saved = useDashboard()
  const { showToast } = useToast()
  // null = niet aan het aanpassen. Anders de kopie waarop je werkt.
  const [draft, setDraft] = useState<DashboardState | null>(null)
  const [selected, setSelected] = useState<CardId | null>(null)
  const [announcement, setAnnouncement] = useState('')
  const [dialogVersion, setDialogVersion] = useState(0)
  // Enkel voor de view transition van de laatste wissel (global.css): de
  // kaart die je verplaatst of schaalt, ligt boven de andere
  const [moving, setMoving] = useState<CardId | null>(null)

  const isEditing = draft !== null
  const dashboard = draft ?? saved
  // Berekend, niet bewaard: zelf gekozen formaten of die van de indeling
  const sizes = sizesOf(dashboard)

  /** Aanpasmodus aan of uit, als view transition met type 'aanpas-modus':
      de kaders vervagen in of uit, de uitleg en de knop wisselen zacht, de
      bewerkbalk schuift binnen of weg. Niets verspringt. 'in-kaart': de
      pagina zelf doet geen paginawissel (zie AppLayout). */
  function toggleEditing(next: DashboardState | null) {
    startTransition(() => {
      addTransitionType('in-kaart')
      addTransitionType('aanpas-modus')
      // De richting, voor de timing van Voorlezen (global.css)
      addTransitionType(next ? 'aanpas-start' : 'aanpas-stop')
      setDraft(next)
      // Ook in de transition: anders verdwijnt de gekozen kaart haar
      // dikke rand al vóór de rest vervaagt
      setSelected(null)
    })
  }

  function startEditing() {
    toggleEditing(saved)
    setAnnouncement(
      'Aanpassen gestart. Kies een kaart. Formaat en plaats vind je in de bewerkbalk.',
    )
  }

  function stopEditing(message: string) {
    toggleEditing(null)
    setAnnouncement(message)
  }

  function finish() {
    if (draft) updateDashboard(draft)
    stopEditing('Je startpagina is bewaard.')
    showToast('Je startpagina is bewaard')
  }

  /** Alle wijzigingen aan de draft als view transition met type
      'wissel-kaart'. `mover` = de kaart die je verplaatst of schaalt: die
      schuift boven de andere (kaart-boven), niet eronder. */
  function changeDraft(
    change: (current: DashboardState) => DashboardState,
    mover: CardId | null = null,
  ) {
    startTransition(() => {
      addTransitionType('in-kaart')
      addTransitionType('wissel-kaart')
      setMoving(mover)
      setDraft(current => (current ? change(current) : current))
    })
  }

  /** De classes van een kaart bij 'wissel-kaart' (global.css) */
  function swapClasses(id: CardId) {
    return id === moving ? 'kaart-wissel kaart-boven' : 'kaart-wissel'
  }

  /** a = de kaart die je verplaatst (gesleept, of de gekozen kaart bij
      Eerder/Later), b = de kaart op haar nieuwe plek */
  function swap(a: CardId, b: CardId) {
    changeDraft(
      current => ({
        ...current,
        order: swapCards(current.order, a, b),
      }),
      a,
    )
    setAnnouncement(`${CARD_NAMES[a]} en ${CARD_NAMES[b]} zijn gewisseld.`)
  }

  // Zonder slepen (paneel Formaat): wisselen met de buur ervoor of erna
  function move(id: CardId, direction: 'eerder' | 'later') {
    const order = dashboard.order
    const index = order.indexOf(id)
    const other = order[direction === 'eerder' ? index - 1 : index + 1]
    if (other) swap(id, other)
  }

  /** Een kaart een ander formaat geven. Vanaf dan heeft elke kaart haar eigen
      formaat (sizesOf vult de rest in): zo houdt ze dat ook als je ze
      verplaatst, en geen enkele indeling staat nog aangevinkt. */
  function resize(id: CardId, size: CardSize) {
    changeDraft(
      current => ({
        ...current,
        sizes: { ...sizesOf(current), [id]: size },
      }),
      id,
    )
    setAnnouncement(
      `${CARD_NAMES[id]}: breedte ${WIDTH_LABELS[size.width].toLowerCase()}, hoogte ${HEIGHT_LABELS[size.height].toLowerCase()}.`,
    )
  }

  function resizeOnMobile(id: CardId, height: MobileHeight) {
    changeDraft(current => ({
      ...current,
      mobileHeights: { ...current.mobileHeights, [id]: height },
    }))
    setAnnouncement(`${CARD_NAMES[id]}: hoogte ${height}.`)
  }

  function applyDecoration(decoration: Decoration) {
    if (!selected) return
    changeDraft(current => ({
      ...current,
      decorations: { ...current.decorations, [selected]: decoration },
    }))
    setAnnouncement(`De versiering van ${CARD_NAMES[selected]} is aangepast.`)
  }

  return (
    <>
      <title>Start · Mijn studie</title>
      <PageHeader
        // In de aanpasmodus vervangt de uitleg de begroeting: zo zie je
        // meteen wat kan, zonder knoppen op elke kaart (→ les Affordances).
        // Dezelfde plek, één regel: er verspringt niets.
        // Een key per tekst: bij het wisselen vervaagt de oude, daarna
        // vervaagt de nieuwe in ('fade through', anders staan twee zinnen
        // even door elkaar).
        eyebrow={
          <ViewTransition
            key={isEditing ? 'uitleg' : 'groet'}
            default="none"
            enter={{ 'aanpas-modus': 'vervaag-in', default: 'none' }}
            exit={{ 'aanpas-modus': 'vervaag-uit', default: 'none' }}
          >
            {isEditing ? (
              <span id="aanpas-uitleg" className="p-start__eyebrow">
                <span className="p-start__hint p-start__hint--groot">
                  Sleep een kaart om ze te verplaatsen. Klik erop om ze te
                  kiezen en trek aan een hoekpunt om te schalen.
                </span>
                <span className="p-start__hint p-start__hint--gsm">
                  Tik op een kaart om ze te kiezen. Formaat en plaats vind je in
                  de balk onderaan.
                </span>
              </span>
            ) : (
              <span className="p-start__eyebrow">
                {greeting()}, {progress.student.firstName}
              </span>
            )}
          </ViewTransition>
        }
        title={capitalize(formatLongDate(TODAY))}
        // 'Fade through': 'Kaarten aanpassen' vervaagt, Voorlezen schuift
        // mee (PageHeader), dan vervaagt 'Klaar' in, onder de kop (zie
        // verder). null = de plek in de kop blijft even staan, zodat
        // 'Kaarten aanpassen' nog kan uitvervagen.
        actions={
          isEditing ? null : (
            <ViewTransition
              key="aanpassen"
              default="none"
              enter={{ 'aanpas-modus': 'vervaag-in', default: 'none' }}
              exit={{ 'aanpas-modus': 'vervaag-uit', default: 'none' }}
            >
              <Button icon={PencilIcon} onClick={startEditing}>
                Kaarten aanpassen
              </Button>
            </ViewTransition>
          )
        }
      />

      {/* 'Klaar' blijft bovenaan staan terwijl je naar een kaart verder op
          de pagina scrolt (sticky), op elk scherm. In de kop kan dat niet:
          sticky blijft binnen zijn ouder, en de kop is maar twee regels
          hoog. Daarom een eigen rij onder de kop (start.css).
          DOM-volgorde = wat je ziet: na de kop, voor de kaarten. De
          <ViewTransition> staat rechtstreeks in de voorwaarde (geen div
          erboven), anders vervaagt hij niet in of uit. */}
      {isEditing && (
        <ViewTransition
          key="klaar-vast"
          default="none"
          enter={{ 'aanpas-modus': 'vervaag-in', default: 'none' }}
          exit={{ 'aanpas-modus': 'vervaag-uit', default: 'none' }}
        >
          <div className="p-start__done">
            <Button variant="primary" icon={Check} onClick={finish}>
              Klaar
            </Button>
          </div>
        </ViewTransition>
      )}

      {/* Staat altijd in de DOM, zodat een screenreader elke wijziging hoort */}
      <p className="visually-hidden" aria-live="polite">
        {announcement}
      </p>

      <div className="p-start">
        {dashboard.order.map(id => (
          // Een naam per kaart: verhuist de kaart, dan schuift ze naar haar
          // nieuwe plek. Enkel bij het type 'wissel-kaart'. Bij 'aanpas-modus'
          // vervaagt het kader in of uit (de oude en nieuwe kaart vloeien
          // in elkaar over). Anders niets. De kaart die je verplaatst of
          // schaalt, schuift boven de andere (kaart-boven, global.css).
          <ViewTransition
            key={id}
            name={`kaart-${id}`}
            default="none"
            update={{
              'wissel-kaart': swapClasses(id),
              'aanpas-modus': 'kaart-vervaag',
              // 'Toon alle' (ShowAllButton): de kaart groeit of krimpt, de
              // kaarten eronder schuiven mee (global.css)
              'kaart-uitklappen': 'kaart-uitklap',
              default: 'none',
            }}
          >
            <CardSlot
              id={id}
              isEditing={isEditing}
              isSelected={selected === id}
              onSelect={setSelected}
              onDropCard={swap}
              size={sizes[id]}
              mobileHeight={mobileHeightOf(dashboard, id)}
              onResize={resize}
              hintId="aanpas-uitleg"
            >
              {renderCard(id, dashboard.decorations[id])}
            </CardSlot>
          </ViewTransition>
        ))}
      </div>

      {/* De bewerkbalk schuift binnen en weg. De <ViewTransition> staat
          rechtstreeks in de voorwaarde, niet dieper in een fragment of div:
          enkel dan merkt React dat ze verschijnt of verdwijnt (getest).
          De naam houdt de balk boven de kaarten als die schuiven. */}
      {draft && (
        <ViewTransition
          name="bewerkbalk"
          enter={{ 'aanpas-modus': 'balk-in', default: 'auto' }}
          exit={{ 'aanpas-modus': 'balk-uit', default: 'auto' }}
        >
          <EditBar
            canCustomize={selected !== null}
            selectedName={selected ? CARD_NAMES[selected] : undefined}
            onCancel={() => stopEditing('Aanpassingen geannuleerd.')}
          />
        </ViewTransition>
      )}

      {draft && (
        <>
          {/* Een indeling kiezen = alle zelf gekozen formaten vervangen.
              Koos je zelf formaten, dan staat er geen indeling aangevinkt. */}
          <LayoutPanel
            layout={hasCustomSizes(draft) ? null : draft.layout}
            mobileLayout={
              Object.keys(draft.mobileHeights).length > 0
                ? null
                : draft.mobileLayout
            }
            onLayout={layout =>
              changeDraft(current => ({ ...current, layout, sizes: {} }))
            }
            onMobileLayout={mobileLayout =>
              changeDraft(current => ({
                ...current,
                mobileLayout,
                mobileHeights: {},
              }))
            }
          />
          {/* Formaat en plaats van de gekozen kaart, zonder slepen */}
          {selected && (
            <SizePanel
              id="formaat"
              name={CARD_NAMES[selected]}
              size={sizes[selected]}
              mobileHeight={mobileHeightOf(draft, selected)}
              noSmallOnMobile={NO_SMALL_ON_MOBILE[selected]}
              onResize={size => resize(selected, size)}
              onMobileHeight={height => resizeOnMobile(selected, height)}
              canMoveEarlier={draft.order.indexOf(selected) > 0}
              canMoveLater={
                draft.order.indexOf(selected) < draft.order.length - 1
              }
              onMove={direction => move(selected, direction)}
            />
          )}
          {selected && (
            // Nieuwe key na elke keer sluiten: de dialoog start altijd vers
            // met de versiering van de gekozen kaart
            <CardDecorationDialog
              key={`${selected}-${dialogVersion}`}
              cardName={CARD_NAMES[selected]}
              initial={draft.decorations[selected] ?? NO_DECORATION}
              onApply={applyDecoration}
              onClose={() => setDialogVersion(version => version + 1)}
            />
          )}
        </>
      )}
    </>
  )
}
