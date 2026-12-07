import { CircleExclamationPoint } from 'lucide-react'
import { useRef, type CSSProperties } from 'react'
import { Link } from 'react-router'
import { formatNumber } from '~/lib/dates'
import { useFitCount } from '~/lib/useFitCount'
import './ResultsChart.css'

export interface ResultRow {
  id: string
  name: string
  average: number
  classAverage: number
}

/** Jouw bar en de klasbar, de langste eerst (= onderaan) */
function barsLongestFirst(row: ResultRow) {
  const bars = [
    { kind: 'student', value: row.average },
    { kind: 'klas', value: row.classAverage },
  ]
  return bars.sort((a, b) => b.value - a.value)
}

interface ResultsChartProps {
  rows: ResultRow[]
  max: number
  pass: number
  /** De boodschap van de grafiek in één zin, voor screenreaders */
  description: string
}

/** Hoogte van de viewBox: 20 eenheden = 1.25rem, dus 1 eenheid = 1px */
const H = 20

/**
 * Vergelijking per vak = horizontale bars, want de vaknamen zijn lang
 * (→ les Data visualisatie). Jouw gemiddelde in de accentkleur, het
 * klasgemiddelde lichter als vergelijking (Figma 'Puntenbalk'). Labels en
 * waarden staan als HTML-tekst bij de data, de SVG is enkel de vorm.
 *
 * viewBox "0 0 max 20": de x-as loopt van 0 tot 20, dus x2 = de waarde zelf.
 * preserveAspectRatio="none" rekt de bar over de volle breedte; met
 * vector-effect: non-scaling-stroke blijft de dikte gelijk.
 *
 * 'Geslaagd' (10) is geen lijn door de hele grafiek meer, maar een kort
 * streepje per rij (zoals de 'target' in een bullet chart): het vertelt waar
 * de grens ligt zonder de aandacht van de bars weg te trekken.
 *
 * Rust: beide bars liggen op dezelfde lijn (compact). Wijs je een vak aan
 * (hover of focus), dan schuiven ze uit elkaar: jij boven, klas onder. De rij
 * heeft die ruimte al, dus de rest van de grafiek verschuift niet.
 *
 * Toont wat past: in een kaart met een vast formaat (Start) toont de
 * grafiek zoveel vakken als er passen. De rijen staan van laag naar hoog,
 * dus je ziet altijd de vakken die aandacht vragen. Valt er iets weg, dan
 * staat er een korte notitie in de regel van de legende ('+2 vakken in
 * Tabel'): die kost geen extra hoogte, en de knop Tabel staat erboven.
 * Zo bepaalt het gekozen formaat de hoogte, niet de grafiek.
 */
export function ResultsChart({
  rows,
  max,
  pass,
  description,
}: ResultsChartProps) {
  const figureRef = useRef<HTMLElement>(null)
  const visibleCount = useFitCount(figureRef, rows.length)
  const visibleRows = rows.slice(0, visibleCount)
  const hiddenCount = rows.length - visibleCount

  return (
    <figure
      ref={figureRef}
      className="c-results-chart c-card__scroll"
      aria-label="Resultaten per vak"
      style={{ '--pass-ratio': pass / max } as CSSProperties}
    >
      <figcaption className="visually-hidden">{description}</figcaption>

      <div className="c-results-chart__top">
        <ul className="c-results-chart__legend" aria-hidden="true">
          <li className="c-results-chart__key c-results-chart__key--student">
            Jouw gemiddelde
          </li>
          <li className="c-results-chart__key c-results-chart__key--klas">
            Klasgemiddelde
          </li>
          <li className="c-results-chart__key c-results-chart__key--pass">
            {pass} = geslaagd
          </li>
        </ul>
        {hiddenCount > 0 && (
          <p className="c-results-chart__hidden">
            +{hiddenCount} {hiddenCount === 1 ? 'vak' : 'vakken'} in Tabel
          </p>
        )}
      </div>

      <div className="c-results-chart__plot">
        <ol className="c-results-chart__rows">
          {visibleRows.map((row, index) => {
            const isBelowPass = row.average < pass
            return (
              <li
                key={row.id}
                className="c-results-chart__row"
                style={{ '--i': index } as CSSProperties}
              >
                <Link
                  to={`/vakken/${row.id}`}
                  className="c-results-chart__link"
                >
                  <span className="c-results-chart__name">{row.name}</span>
                  <svg
                    className="c-results-chart__bars"
                    viewBox={`0 0 ${max} ${H}`}
                    preserveAspectRatio="none"
                    aria-hidden="true"
                    focusable="false"
                  >
                    {/* Wat eerst staat, ligt onder: eerst het streepje bij
                        'geslaagd', dan de langste bar, dan de kortste */}
                    <line
                      className="c-results-chart__pass"
                      x1={pass}
                      x2={pass}
                      y1="1"
                      y2={H - 1}
                    />
                    {barsLongestFirst(row).map(bar => (
                      <line
                        key={bar.kind}
                        className={`c-results-chart__bar c-results-chart__bar--${bar.kind}`}
                        x1="0"
                        x2={bar.value}
                        y1={H / 2}
                        y2={H / 2}
                      />
                    ))}
                  </svg>
                  <span className="c-results-chart__value">
                    {isBelowPass && (
                      <span className="c-results-chart__warning">
                        <CircleExclamationPoint aria-hidden="true" />
                        Onder {pass}
                      </span>
                    )}
                    <span className="c-results-chart__score">
                      {formatNumber(row.average)} / {max}
                    </span>
                    <span className="text-subtle">
                      · klas {formatNumber(row.classAverage)}
                    </span>
                  </span>
                </Link>
              </li>
            )
          })}
        </ol>

        <div className="c-results-chart__axis" aria-hidden="true">
          <span>0</span>
          <span className="c-results-chart__axis-pass">{pass}</span>
          <span>{max}</span>
        </div>
      </div>
    </figure>
  )
}
