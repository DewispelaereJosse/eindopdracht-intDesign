import type { ComponentType } from 'react'
import './ToggleGroup.css'

export interface ToggleOption<T extends string> {
  value: T
  label: string
  /** Een Lucide-icoon of een bewegend icoon (nav/icons): alles wat
      aria-hidden aanvaardt, zoals bij IconButton */
  icon?: ComponentType<{ 'aria-hidden'?: 'true' }>
  /** Teller als badge, bv. 3 ongelezen. 0 of leeg = geen badge. */
  count?: number
  /** Wat de teller betekent, voor screenreaders: "ongelezen" */
  countLabel?: string
  /** 'brand' = vraagt aandacht (ongelezen), 'neutral' = enkel informatie */
  countTone?: 'brand' | 'neutral'
}

interface ToggleGroupProps<T extends string> {
  /** Naam van de groep voor screenreaders, bv. "Weergave" */
  label: string
  options: ToggleOption<T>[]
  value: T
  onChange: (value: T) => void
  /** 'segment' (Dag/Week) of 'tabs' (Figma 'Maptab': lijn onder de gekozen) */
  variant?: 'segment' | 'tabs'
}

/**
 * Toggle buttons: een contextuele weergave op dit scherm, zoals Dag/Week of
 * de mappen in Berichten (→ les Focus on Forms). Elke knop zegt met
 * aria-pressed of hij aan staat. Bewust geen role="tab": dat belooft
 * pijltjestoetsen die we dan zelf moeten bouwen (→ les Accessibility).
 */
export function ToggleGroup<T extends string>({
  label,
  options,
  value,
  onChange,
  variant = 'segment',
}: ToggleGroupProps<T>) {
  return (
    <div
      role="group"
      aria-label={label}
      className={`c-toggle-group c-toggle-group--${variant}`}
    >
      {options.map(option => {
        const Icon = option.icon
        return (
          <button
            key={option.value}
            type="button"
            className="c-toggle-group__option"
            aria-pressed={option.value === value}
            onClick={() => onChange(option.value)}
          >
            {Icon && <Icon aria-hidden="true" />}
            {option.label}
            {option.count ? (
              <span
                className="c-toggle-group__count"
                data-toon={option.countTone ?? 'neutral'}
              >
                {option.count}
                {option.countLabel && (
                  <span className="visually-hidden"> {option.countLabel}</span>
                )}
              </span>
            ) : null}
          </button>
        )
      })}
    </div>
  )
}
