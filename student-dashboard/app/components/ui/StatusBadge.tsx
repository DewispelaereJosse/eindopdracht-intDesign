import type { LucideIcon } from 'lucide-react'
import type { ReactNode } from 'react'
import './StatusBadge.css'

export type BadgeTone = 'neutral' | 'brand' | 'success' | 'danger' | 'warning'

interface StatusBadgeProps {
  tone?: BadgeTone
  icon?: LucideIcon
  children: ReactNode
}

/** Status = icoon + tekst + kleur, nooit enkel kleur (→ les Accessibility) */
export function StatusBadge({
  tone = 'neutral',
  icon: Icon,
  children,
}: StatusBadgeProps) {
  return (
    <span className={`c-status-badge c-status-badge--${tone}`}>
      {Icon && <Icon aria-hidden="true" />}
      {children}
    </span>
  )
}
