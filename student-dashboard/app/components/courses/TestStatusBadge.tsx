import { Calendar, CircleCheck } from 'lucide-react'
import type { Test } from '~/data/types'
import { isTestDone } from '~/lib/study'
import { StatusBadge } from '../ui/StatusBadge'

/**
 * Status van een toets (Figma: component 'Statusbadge'). Nooit enkel kleur:
 * icoon + tekst + kleur (→ les Accessibility). Afgelegd = success (groen =
 * gelukt, een system color, → les Design checklist).
 */
export function TestStatusBadge({ test }: { test: Test }) {
  return isTestDone(test) ? (
    <StatusBadge tone="success" icon={CircleCheck}>
      Afgelegd
    </StatusBadge>
  ) : (
    <StatusBadge icon={Calendar}>Gepland</StatusBadge>
  )
}
