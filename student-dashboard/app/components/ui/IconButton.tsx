import type { ButtonHTMLAttributes, ComponentType, Ref } from 'react'
import './IconButton.css'

interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Een Lucide-icoon, of een eigen bewegend icoon (bv. SoundIcon) */
  icon: ComponentType<{ 'aria-hidden'?: 'true' }>
  /** Toegankelijke naam: een knop met enkel een icoon heeft een aria-label nodig */
  label: string
  /** React 19: ref is een gewone prop */
  ref?: Ref<HTMLButtonElement>
}

export function IconButton({
  icon: Icon,
  label,
  className,
  type = 'button',
  ...rest
}: IconButtonProps) {
  return (
    <button
      type={type}
      aria-label={label}
      className={['c-icon-button', className].filter(Boolean).join(' ')}
      {...rest}
    >
      <Icon aria-hidden="true" />
    </button>
  )
}
