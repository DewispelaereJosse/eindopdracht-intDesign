import type { CSSProperties } from 'react'
import './YearProgressChart.css'

export interface YearRow {
  year: number
  earned: number
  enrolled: number
  total: number
  note: string
}

/**
 * Deel van een geheel per jaar = gestapelde bar (→ les Data visualisatie):
 * behaald (accent) + opgenomen dit jaar (vergelijking) op 60 studiepunten.
 * De cijfers staan als tekst boven elke bar; de SVG is decoratief.
 */
export function YearProgressChart({ rows }: { rows: YearRow[] }) {
  return (
    <figure className="c-year-chart" aria-label="Studiepunten per jaar">
      <ul className="c-year-chart__legend" aria-hidden="true">
        <li className="c-year-chart__key">Behaald</li>
        <li className="c-year-chart__key c-year-chart__key--opgenomen">
          Opgenomen dit jaar
        </li>
      </ul>
      <ol className="c-year-chart__rows">
        {rows.map((row, index) => (
          <li
            key={row.year}
            className="c-year-chart__row"
            style={{ '--i': index } as CSSProperties}
          >
            <span className="text-body-14">Jaar {row.year}</span>
            <span className="text-body-14">
              <strong className="c-year-chart__value">
                {row.earned} / {row.total}
              </strong>{' '}
              <span className="text-subtle">· {row.note}</span>
            </span>
            <svg
              className="c-year-chart__bar"
              viewBox={`0 0 ${row.total} 8`}
              preserveAspectRatio="none"
              aria-hidden="true"
              focusable="false"
            >
              <line
                className="c-year-chart__track"
                x1="0"
                x2={row.total}
                y1="4"
                y2="4"
              />
              {row.enrolled > 0 && (
                <line
                  className="c-year-chart__part c-year-chart__part--opgenomen"
                  x1={row.earned}
                  x2={row.earned + row.enrolled}
                  y1="4"
                  y2="4"
                />
              )}
              {row.earned > 0 && (
                <line
                  className="c-year-chart__part"
                  x1="0"
                  x2={row.earned}
                  y1="4"
                  y2="4"
                />
              )}
            </svg>
          </li>
        ))}
      </ol>
    </figure>
  )
}
