import './form.css'

interface SwitchProps {
  label: string
  hint: string
  checked: boolean
  onChange: (checked: boolean) => void
}

/**
 * Figma: 'Switch'. Een native checkbox met role="switch": instant effect,
 * aan/uit (→ les Focus on Forms). De browser regelt Space en de focus.
 */
export function Switch({ label, hint, checked, onChange }: SwitchProps) {
  return (
    <label className="c-switch">
      <span className="c-switch__text">
        <span className="c-field__label">{label}</span>
        <span className="c-field__hint">{hint}</span>
      </span>
      <input
        type="checkbox"
        role="switch"
        className="c-switch__input"
        checked={checked}
        onChange={event => onChange(event.target.checked)}
      />
    </label>
  )
}
