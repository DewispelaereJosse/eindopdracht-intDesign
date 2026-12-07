import { StatusBadge } from '../ui/StatusBadge'

/** Figma: component 'Jaarlabel'. Een vak uit een ander jaar valt op. */
export function YearBadge({ year }: { year: number }) {
  return (
    <StatusBadge tone={year === 1 ? 'warning' : 'brand'}>{year}e jaar</StatusBadge>
  )
}
