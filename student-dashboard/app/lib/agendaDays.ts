// Hoeveel dagen de agenda toont. Zelf gekozen (Instellingen) gaat voor;
// anders 1 dag op gsm (een week past daar niet leesbaar) en 5 op een
// groter scherm (de werkweek).
import { useSettings } from './settings'
import { useIsPhone } from './useIsPhone'

export const DEFAULT_AGENDA_DAYS = { phone: 1, larger: 5 }

/** Het aantal dagen dat de agenda nu toont */
export function useAgendaDays() {
  const { agendaDayChoice } = useSettings()
  const isPhone = useIsPhone()
  return (
    agendaDayChoice ??
    (isPhone ? DEFAULT_AGENDA_DAYS.phone : DEFAULT_AGENDA_DAYS.larger)
  )
}
