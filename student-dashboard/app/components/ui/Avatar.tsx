import './Avatar.css'

interface AvatarProps {
  initials: string
  size?: 'small' | 'medium' | 'large'
}

/** Initialen in een cirkel. Decoratief: de naam staat altijd ernaast als tekst. */
export function Avatar({ initials, size = 'medium' }: AvatarProps) {
  return (
    <span className={`c-avatar c-avatar--${size}`} aria-hidden="true">
      {initials}
    </span>
  )
}
