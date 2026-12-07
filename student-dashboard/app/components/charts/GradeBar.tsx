import type { CSSProperties } from 'react'
import { formatNumber } from '~/lib/dates'
import './GradeBar.css'

interface GradeBarProps {
  value: number
  classAverage: number
  max: number
  pass: number
}

/**
 * Eén waarde op een schaal (Figma: 'Puntenbalk'): je gemiddelde als bar,
 * 'geslaagd' en het klasgemiddelde als dunne streepjes. De getallen staan als
 * tekst boven de balk, de SVG is decoratief.
 */
export function GradeBar({ value, classAverage, max, pass }: GradeBarProps) {
  return (
    <div className="c-grade-bar">
      <p className="c-grade-bar__score">
        <span className="c-grade-bar__value">{formatNumber(value)}</span>
        <span className="text-subtle"> / {max}</span>
        <span className="c-grade-bar__class text-body-14 text-subtle">
          klas {formatNumber(classAverage)}
        </span>
      </p>
      <svg
        className="c-grade-bar__svg"
        viewBox={`0 0 ${max} 10`}
        preserveAspectRatio="none"
        aria-hidden="true"
        focusable="false"
      >
        <line className="c-grade-bar__track" x1="0" x2={max} y1="5" y2="5" />
        <line className="c-grade-bar__fill" x1="0" x2={value} y1="5" y2="5" />
        <line className="c-grade-bar__tick" x1={pass} x2={pass} y1="0" y2="10" />
        <line
          className="c-grade-bar__tick"
          x1={classAverage}
          x2={classAverage}
          y1="0"
          y2="10"
        />
      </svg>
      <div
        className="c-grade-bar__axis"
        aria-hidden="true"
        style={{ '--pass-ratio': pass / max } as CSSProperties}
      >
        <span>0</span>
        <span className="c-grade-bar__pass">{pass}</span>
        <span>{max}</span>
      </div>
    </div>
  )
}
