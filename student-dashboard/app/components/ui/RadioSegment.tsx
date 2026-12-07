import type { ReactNode } from 'react'
import './RadioSegment.css'

export interface SegmentOption<T extends string | number> {
  value: T
  label: ReactNode
  disabled?: boolean
}

interface RadioSegmentProps<T extends string | number> {
  legend: string
  name: string
  options: SegmentOption<T>[]
  value: T
  onChange: (value: T) => void
  /** Alle segmenten even breed over de volle breedte (Figma: Stijlkiezers) */
  stretch?: boolean
  /** Id van een uitleg onder de groep (aria-describedby) */
  hintId?: string
}

/**
 * Radiogroep die eruitziet als segmenten (Figma: 'Stijlkiezers', 'Dagkiezer').
 * Eén keuze uit een groep = radio, met dezelfde name (→ les Focus on Forms).
 * De native radio blijft bestaan: pijltjestoetsen werken vanzelf.
 * Uitgeschakeld = gestippeld + gedempt, niet enkel kleur (→ les Affordances).
 */
export function RadioSegment<T extends string | number>({
  legend,
  name,
  options,
  value,
  onChange,
  stretch = false,
  hintId,
}: RadioSegmentProps<T>) {
  return (
    <fieldset className="c-fieldset" aria-describedby={hintId}>
      <legend className="c-fieldset__legend">{legend}</legend>
      <div className="c-segment" data-stretch={stretch || undefined}>
        {options.map(option => (
          <label key={option.value} className="c-segment__option">
            <input
              type="radio"
              name={name}
              value={option.value}
              checked={value === option.value}
              disabled={option.disabled}
              onChange={() => onChange(option.value)}
            />
            {option.label}
          </label>
        ))}
      </div>
    </fieldset>
  )
}
