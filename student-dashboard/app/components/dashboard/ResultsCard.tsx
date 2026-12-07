import { CircleExclamationPoint } from 'lucide-react'
import {
  addTransitionType,
  startTransition,
  useState,
  ViewTransition,
} from 'react'
import { findCourse, gradeScale, results } from '~/data'
import type { Decoration } from '~/lib/dashboard'
import { formatNumber } from '~/lib/dates'
import { useIsPhone } from '~/lib/useIsPhone'
import { ResultsChart, type ResultRow } from '../charts/ResultsChart'
import { Card } from '../ui/Card'
import { ToggleGroup } from '../ui/ToggleGroup'
import '../ui/table.css'
import './ResultsCard.css'

type View = 'grafiek' | 'tabel'

const VIEWS = [
  { value: 'grafiek' as const, label: 'Grafiek' },
  { value: 'tabel' as const, label: 'Tabel' },
]

/**
 * Figma: kaart 'Resultaten per vak'.
 * Vraag: bij welk vak loop ik achter? Laagste gemiddelde bovenaan.
 * De tabel is de tekstversie van dezelfde data (→ les Data visualisatie).
 * Gsm: enkel de tabel. De scores staan er als getal, en balken naast lange
 * vaknamen worden op een smal scherm te kort om iets te zeggen (→ les Data
 * visualisatie: op mobiel minder labels, of een tabel).
 */
export function ResultsCard({ decoration }: { decoration?: Decoration }) {
  const [view, setView] = useState<View>('grafiek')
  const isPhone = useIsPhone()
  // Wat er nu getoond wordt: op gsm altijd de tabel (berekend, geen state)
  const shown: View = isPhone ? 'tabel' : view

  const rows: ResultRow[] = [...results]
    .sort((a, b) => a.average - b.average)
    .map(result => ({
      id: result.courseId,
      name: findCourse(result.courseId)?.name ?? result.courseId,
      average: result.average,
      classAverage: result.classAverage,
    }))

  const below = rows.filter(row => row.average < gradeScale.pass)
  const best = rows[rows.length - 1]
  const description = [
    below.length > 0
      ? `Onder ${gradeScale.pass}: ${below.map(row => row.name).join(', ')}.`
      : `Je bent overal geslaagd.`,
    `Hoogste gemiddelde: ${best.name} met ${formatNumber(best.average)} op ${gradeScale.max}.`,
  ].join(' ')

  function changeView(newView: View) {
    startTransition(() => {
      addTransitionType('in-kaart')
      setView(newView)
    })
  }

  return (
    <Card
      className="c-results-card"
      title="Resultaten per vak"
      subtitle={`Gemiddelde van de evaluaties tot nu, op ${gradeScale.max} · geslaagd vanaf ${gradeScale.pass}`}
      to="/studieoverzicht"
      linkHint="naar je studieoverzicht"
      decoration={decoration}
      actions={
        // Op gsm valt er niets te kiezen: geen knoppen die niets doen
        !isPhone && (
          <ToggleGroup
            label="Toon als"
            options={VIEWS}
            value={view}
            onChange={changeView}
          />
        )
      }
    >
      {/* update="none": verhuist of schaalt de kaart, dan beweegt de inhoud
          mee met de kaart, niet als een aparte laag (anders loopt ze achter) */}
      <ViewTransition
        key={shown}
        enter="vervaag-in"
        exit="vervaag-uit"
        update="none"
      >
        {shown === 'grafiek' ? (
          <ResultsChart
            rows={rows}
            max={gradeScale.max}
            pass={gradeScale.pass}
            description={description}
          />
        ) : (
          // Scrollt in een kleine kaart: dan moet je er ook met het toetsenbord
          // in kunnen (tabIndex 0) en het wiel werken (Card.css legt
          // [tabindex] boven de kaartlink). Een region met een naam.
          <div
            className="c-table-wrapper"
            tabIndex={0}
            role="region"
            aria-label="Resultaten per vak als tabel"
          >
            <table className="c-table">
              <caption>{description}</caption>
              <thead>
                <tr>
                  <th scope="col">Vak</th>
                  {/* Kort zoals in Figma; de volle naam voor screenreaders */}
                  <th scope="col" className="c-table__number">
                    <abbr title="Jouw gemiddelde">Jij</abbr>
                  </th>
                  <th scope="col" className="c-table__number">
                    <abbr title="Klasgemiddelde">Klas</abbr>
                  </th>
                </tr>
              </thead>
              <tbody>
                {rows.map(row => (
                  <tr key={row.id}>
                    <th scope="row">{row.name}</th>
                    <td className="c-table__number">
                      {/* Onder 10: icoon + kleur (zoals in de grafiek) en
                          verborgen tekst, niet enkel kleur (→ les
                          Accessibility) */}
                      {row.average < gradeScale.pass ? (
                        <span className="c-results-card__below">
                          <CircleExclamationPoint aria-hidden="true" />
                          {formatNumber(row.average)} / {gradeScale.max}
                          <span className="visually-hidden">
                            {' '}
                            (onder {gradeScale.pass})
                          </span>
                        </span>
                      ) : (
                        <>
                          {formatNumber(row.average)} / {gradeScale.max}
                        </>
                      )}
                    </td>
                    <td className="c-table__number">
                      {formatNumber(row.classAverage)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </ViewTransition>
    </Card>
  )
}
