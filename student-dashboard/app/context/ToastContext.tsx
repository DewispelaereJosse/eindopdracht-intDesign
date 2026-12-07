// Korte bevestiging na een actie ("Opdracht ingediend", "Bericht verstuurd").
// Elke pagina kan showToast() aanroepen; de meldingen zelf staan in de layout.
// Bij een inzending komt er confetti bij: showToast(tekst, { confetti: true }).
// Ook die staat in de layout (Confetti.tsx), want ze valt over het hele scherm.
import {
  addTransitionType,
  createContext,
  startTransition,
  useContext,
  useState,
  type ReactNode,
} from 'react'

/** Zoveel meldingen staan er hoogstens tegelijk: zo raakt het scherm nooit
    vol. Komt er een vijfde, dan verdwijnt de oudste. De oudere vervagen al
    (Toast.css). */
const MAX_TOASTS = 4

export interface ToastMessage {
  id: number
  text: string
  /** Meldingen met dezelfde groep worden één melding (zie showToast) */
  group?: string
  /** Telt op bij elke nieuwe tekst: de timer begint dan opnieuw */
  version: number
}

interface ToastOptions {
  confetti?: boolean
  /** Bv. 'eigen-kleur' (een kleurcode typen): een nieuwe melding van
      dezelfde groep past de bestaande aan in plaats van er een bij te
      zetten. Zonder groep krijgt elke melding een eigen plek. */
  group?: string
}

interface ToastContextValue {
  /** Oudste eerst, nieuwste laatst (onderaan op het scherm) */
  toasts: ToastMessage[]
  showToast: (text: string, options?: ToastOptions) => void
  hideToast: (id: number) => void
  /** id van de confetti die nu valt (null = geen) */
  confetti: number | null
  endConfetti: () => void
}

const ToastContext = createContext<ToastContextValue | null>(null)

// Een teller in plaats van Date.now(): twee meldingen in dezelfde
// milliseconde krijgen zo toch elk een eigen id (= key)
let nextId = 1

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<ToastMessage[]>([])
  const [confetti, setConfetti] = useState<number | null>(null)

  /** In een transition, zodat <ViewTransition> in ToastItem animeert:
      de nieuwe komt binnen, de andere schuiven mee omhoog, een vijfde
      duwt de oudste weg. 'in-kaart': de pagina zelf animeert niet mee
      (zie AppLayout). */
  function showToast(
    text: string,
    { confetti = false, group }: ToastOptions = {},
  ) {
    const id = nextId++
    startTransition(() => {
      addTransitionType('in-kaart')
      addTransitionType('toast-erbij')
      setToasts(previous => {
        // Staat er al een melding van deze groep: die krijgt de nieuwe
        // tekst en schuift weer onderaan (de nieuwste). Zelfde id = zelfde
        // key, dus ze verhuist mee in plaats van opnieuw binnen te komen.
        const sameGroup = group && previous.find(t => t.group === group)
        if (sameGroup) {
          return [
            ...previous.filter(toast => toast !== sameGroup),
            { ...sameGroup, text, version: id },
          ]
        }
        return [...previous, { id, text, group, version: id }].slice(
          -MAX_TOASTS,
        )
      })
    })
    if (confetti) setConfetti(id)
  }

  function hideToast(id: number) {
    startTransition(() => {
      addTransitionType('in-kaart')
      addTransitionType('toast-weg')
      setToasts(previous => previous.filter(toast => toast.id !== id))
    })
  }

  function endConfetti() {
    setConfetti(null)
  }

  return (
    <ToastContext
      value={{ toasts, showToast, hideToast, confetti, endConfetti }}
    >
      {children}
    </ToastContext>
  )
}

export function useToast() {
  const value = useContext(ToastContext)
  if (!value) throw new Error('useToast werkt alleen binnen <ToastProvider>')
  return value
}
