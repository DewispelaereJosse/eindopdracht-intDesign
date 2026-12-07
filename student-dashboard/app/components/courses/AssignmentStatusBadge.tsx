import { CircleCheck, CircleExclamationPoint, Clock } from 'lucide-react'
import type { AssignmentStatus } from '~/data/types'
import { StatusBadge } from '../ui/StatusBadge'

const STATUS = {
  'te-doen': { label: 'Te doen', tone: 'neutral', icon: Clock },
  ingediend: { label: 'Ingediend', tone: 'success', icon: CircleCheck },
  'te-laat': { label: 'Te laat', tone: 'danger', icon: CircleExclamationPoint },
} as const

/** Deadline-status = icoon + tekst + kleur (→ les Accessibility) */
export function AssignmentStatusBadge({ status }: { status: AssignmentStatus }) {
  const { label, tone, icon } = STATUS[status]
  return (
    <StatusBadge tone={tone} icon={icon}>
      {label}
    </StatusBadge>
  )
}
