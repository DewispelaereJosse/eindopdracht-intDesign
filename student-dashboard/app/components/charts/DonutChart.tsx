import './DonutChart.css'

interface DonutChartProps {
  value: number
  total: number
}

/**
 * Donut: één waarde tegenover een totaal (→ les Data visualisatie).
 * r = 15.9155 geeft een omtrek van 100, dus stroke-dasharray "30 70" = 30%.
 * rotate(-90) laat hem op 12 uur starten in plaats van op 3 uur.
 * De waarde staat als tekst in het midden en ernaast, dus de SVG is decoratief.
 */
export function DonutChart({ value, total }: DonutChartProps) {
  const percent = (value / total) * 100

  return (
    <div className="c-donut">
      <svg
        className="c-donut__svg"
        viewBox="0 0 42 42"
        aria-hidden="true"
        focusable="false"
      >
        <circle className="c-donut__track" cx="21" cy="21" r="15.9155" />
        <circle
          className="c-donut__value"
          cx="21"
          cy="21"
          r="15.9155"
          strokeDasharray={`${percent} ${100 - percent}`}
          transform="rotate(-90 21 21)"
        />
      </svg>
      <span className="c-donut__label">{Math.round(percent)}%</span>
    </div>
  )
}
