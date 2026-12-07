import { Check } from 'lucide-react'
import type { ReactNode } from 'react'
import './SwatchPicker.css'

interface SwatchPickerProps<T extends string> {
  legend: string
  name: string
  /** 'hoofdkleur' = de schalen van de app, 'versiering' = kleuren van een kaart */
  palette: 'hoofdkleur' | 'versiering'
  options: { value: T; label: string }[]
  value: T
  onChange: (value: T) => void
  /** Extra knop achteraan, bv. 'Meer' in Instellingen */
  extra?: ReactNode
}

/**
 * Figma: 'Hoofdkleurkiezer' en 'Kleurkiezer'. Een radiogroep met ronde stalen.
 * Gekozen = ring + vinkje + vette naam, niet enkel kleur (→ les Accessibility).
 */
export function SwatchPicker<T extends string>({
  legend,
  name,
  palette,
  options,
  value,
  onChange,
  extra,
}: SwatchPickerProps<T>) {
  return (
    <fieldset className="c-fieldset">
      <legend className="c-fieldset__legend">{legend}</legend>
      <div className="c-swatches" data-palet={palette}>
        {options.map(option => (
          <label
            key={option.value}
            className="c-swatches__option"
            data-kleur={option.value}
          >
            <input
              type="radio"
              name={name}
              value={option.value}
              className="visually-hidden"
              checked={value === option.value}
              onChange={() => onChange(option.value)}
            />
            <span className="c-swatches__swatch">
              <Check aria-hidden="true" />
            </span>
            {option.label}
          </label>
        ))}
        {extra}
      </div>
    </fieldset>
  )
}
