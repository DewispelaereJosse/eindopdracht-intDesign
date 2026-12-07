import type { ButtonHTMLAttributes, ComponentType, Ref } from 'react'
import { Link, type LinkProps } from 'react-router'
import './IconButton.css'

interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Een Lucide-icoon, of een eigen bewegend icoon (bv. SoundIcon) */
  icon: ComponentType<{ 'aria-hidden'?: 'true' }>
  /** Toegankelijke naam: een knop met enkel een icoon heeft een aria-label nodig */
  label: string
  /** primary = de hoofdactie van de pagina (paars, zoals Button) */
  variant?: 'secondary' | 'primary'
  /** React 19: ref is een gewone prop */
  ref?: Ref<HTMLButtonElement>
}

export function IconButton({
  icon: Icon,
  label,
  variant = 'secondary',
  className,
  type = 'button',
  ...rest
}: IconButtonProps) {
  return (
    <button
      type={type}
      aria-label={label}
      className={[
        'c-icon-button',
        variant === 'primary' && 'c-icon-button--primary',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      {...rest}
    >
      <Icon aria-hidden="true" />
    </button>
  )
}

interface IconButtonLinkProps extends LinkProps {
  icon: ComponentType<{ 'aria-hidden'?: 'true' }>
  /** Toegankelijke naam: een link met enkel een icoon heeft een aria-label nodig */
  label: string
}

/** Navigeren = een link, ook als hij eruitziet als een icoonknop
    (→ les Accessibility), bv. terug naar de lijst */
export function IconButtonLink({
  icon: Icon,
  label,
  className,
  ...rest
}: IconButtonLinkProps) {
  return (
    <Link
      aria-label={label}
      className={['c-icon-button', className].filter(Boolean).join(' ')}
      {...rest}
    >
      <Icon aria-hidden="true" />
    </Link>
  )
}
