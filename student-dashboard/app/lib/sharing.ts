// Teksten en hulpfuncties voor 'Agenda delen'. Eén plek, want de
// dialogen 'Delen met iemand' (checkboxes) en 'Delen aanpassen' (switches)
// tonen dezelfde keuzes.
import type { AgendaShare, ShareOptions } from '~/data/types'

export interface ShareChoice {
  key: keyof ShareOptions
  label: string
  hint: string
}

/** 'Wat ziet …?' */
export const SHARE_CHOICES: ShareChoice[] = [
  {
    key: 'schedule',
    label: 'Lesrooster',
    hint: 'Vak en uur van lessen en labo’s',
  },
  { key: 'exams', label: 'Examens', hint: 'Vak, datum en uur' },
  { key: 'ownEvents', label: 'Eigen afspraken', hint: 'Titel en uur' },
]

/** 'Hoeveel detail?' */
export const LOCATION_CHOICE: ShareChoice = {
  key: 'location',
  label: 'Lokaal en locatie meedelen',
  hint: 'Uit: enkel het vak of de titel, met het uur',
}

/** "Milan Peeters" → "MP" */
export function initialsOf(name: string) {
  return name
    .split(' ')
    .map(part => part.charAt(0))
    .join('')
    .toUpperCase()
}

/** "Milan Peeters" → "Milan" */
export function firstNameOf(name: string) {
  return name.split(' ')[0]
}

/** "Verpleegkunde · jaar 2" */
export function personMeta(share: AgendaShare) {
  return `${share.person.program} · jaar ${share.person.year}`
}
