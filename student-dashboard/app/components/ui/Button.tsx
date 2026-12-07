import type { ButtonHTMLAttributes, ComponentType, ReactNode, Ref } from 'react'
import { Link, type LinkProps } from 'react-router'
import './Button.css'

type Variant = 'primary' | 'secondary' | 'danger' | 'danger-outline'

/** Een Lucide-icoon, of een eigen bewegend icoon (bv. MessagesIcon uit
    nav/icons): alles wat aria-hidden aanvaardt */
type Icon = ComponentType<{ 'aria-hidden'?: 'true' }>

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant
  icon?: Icon
  children: ReactNode
  /** React 19: ref is een gewone prop (geen forwardRef nodig) */
  ref?: Ref<HTMLButtonElement>
}

function classNames(variant: Variant, extra?: string) {
  return ['c-button', `c-button--${variant}`, extra].filter(Boolean).join(' ')
}

/** Iets dóen = <button>. Standaard type="button", zodat hij niet per ongeluk een form verstuurt. */
export function Button({
  variant = 'secondary',
  icon: Icon,
  children,
  className,
  type = 'button',
  ...rest
}: ButtonProps) {
  return (
    <button type={type} className={classNames(variant, className)} {...rest}>
      {Icon && <Icon aria-hidden="true" />}
      {children}
    </button>
  )
}

interface ButtonLinkProps extends LinkProps {
  variant?: Variant
  icon?: Icon
}

/** Navigeren = een link, ook als hij eruitziet als een knop (→ les Accessibility). */
export function ButtonLink({
  variant = 'secondary',
  icon: Icon,
  children,
  className,
  ...rest
}: ButtonLinkProps) {
  return (
    <Link className={classNames(variant, className)} {...rest}>
      {Icon && <Icon aria-hidden="true" />}
      {children}
    </Link>
  )
}
