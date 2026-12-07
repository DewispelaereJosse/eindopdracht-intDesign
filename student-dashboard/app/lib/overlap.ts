import { minutesOf } from './dates'

export interface TimedItem {
  id: string
  start: string
  end: string
}

export interface Placement {
  /** In welke kolom het item staat: 0, 1, 2 … */
  column: number
  /** Hoeveel kolommen de groep overlappende items samen heeft */
  columns: number
}

/**
 * Items die tegelijk vallen, naast elkaar in plaats van over elkaar
 * (zoals in een agenda-app). Werkwijze:
 * 1. Sorteer op beginuur (bij gelijk begin: het langste eerst).
 * 2. Overlappende items vormen samen een groep. Een groep eindigt pas
 *    als een volgend item begint ná het einde van alles in de groep.
 * 3. In een groep krijgt elk item de eerste kolom die al vrij is
 *    (het vorige item in die kolom is gedaan). Geen vrije kolom = een nieuwe.
 * 4. Alle items van een groep delen dezelfde breedte: 1 / aantal kolommen.
 *
 * Voorbeeld: les 13:00–15:00 en afspraak 14:00–16:00 → 2 kolommen,
 * de les in kolom 0, de afspraak in kolom 1.
 */
export function placeSideBySide(items: TimedItem[]): Map<string, Placement> {
  const sorted = [...items].sort(
    (a, b) =>
      minutesOf(a.start) - minutesOf(b.start) ||
      minutesOf(b.end) - minutesOf(a.end),
  )

  const placements = new Map<string, Placement>()
  let group: { id: string; column: number }[] = []
  let columnEnds: number[] = [] // per kolom: wanneer het laatste item stopt
  let groupEnd = -1

  function closeGroup() {
    for (const item of group) {
      placements.set(item.id, {
        column: item.column,
        columns: columnEnds.length,
      })
    }
    group = []
    columnEnds = []
  }

  for (const item of sorted) {
    const start = minutesOf(item.start)
    const end = minutesOf(item.end)

    // Begint dit item na alles in de groep? Dan is de groep af.
    if (start >= groupEnd) closeGroup()

    let column = columnEnds.findIndex(columnEnd => columnEnd <= start)
    if (column === -1) {
      column = columnEnds.length
      columnEnds.push(end)
    } else {
      columnEnds[column] = end
    }

    group.push({ id: item.id, column })
    groupEnd = Math.max(groupEnd, end)
  }
  closeGroup()

  return placements
}
