import type { ShareChoice } from '~/lib/sharing'
import '../ui/form.css'

interface ShareCheckboxProps {
  choice: ShareChoice
  checked: boolean
  onChange: (checked: boolean) => void
}

/** Native checkbox met een label en een hint eronder (in hetzelfde <label>) */
export function ShareCheckbox({ choice, checked, onChange }: ShareCheckboxProps) {
  return (
    <label className="c-choice">
      <input
        type="checkbox"
        name={choice.key}
        checked={checked}
        onChange={event => onChange(event.target.checked)}
      />
      <span className="c-choice__text">
        <span className="c-field__label">{choice.label}</span>
        <span className="c-field__hint">{choice.hint}</span>
      </span>
    </label>
  )
}
