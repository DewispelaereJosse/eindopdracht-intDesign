import { CircleCheck, X } from 'lucide-react'
import {
  useEffect,
  useEffectEvent,
  useRef,
  useState,
  ViewTransition,
  type FocusEvent,
} from 'react'
import type { ToastMessage } from '~/context/ToastContext'
import { IconButton } from './IconButton'

const VISIBLE_MS = 6000

interface ToastItemProps {
  toast: ToastMessage
  /** Onderaan de stapel: de melding die net binnenkwam */
  isNewest: boolean
  /** De timer is om, of op 'Sluiten' geklikt */
  onHide: (id: number) => void
}

/**
 * Eén melding in de stapel (Figma: component 'Melding').
 * View transitions (types uit ToastContext):
 *   enter  'toast-in': komt van onderen binnen
 *   update 'toast-schuif': schuift mee als er een bijkomt of weggaat
 *   exit   'toast-uit': zakt terug en vervaagt (ook de oudste die
 *          plaats moet maken voor een vijfde)
 */
export function ToastItem({ toast, isNewest, onHide }: ToastItemProps) {
  // Muis of focus op déze melding: enkel haar timer wacht. De andere
  // lopen verder en verdwijnen op hun eigen moment (niet allemaal samen
  // na de hover). Twee states: de muis kan weg zijn terwijl de focus er
  // nog staat, of omgekeerd.
  const [hovered, setHovered] = useState(false)
  const [focused, setFocused] = useState(false)
  const paused = hovered || focused
  // De versie waarvoor het vinkje al popte. Daarna geen animatie meer:
  // verhuist de stapel naar een dialoog (Toast.tsx), dan start de browser
  // een CSS-animatie anders opnieuw.
  const [poppedVersion, setPoppedVersion] = useState<number | null>(null)

  // Effect event: leest altijd de nieuwste onHide, zonder dat de timer
  // opnieuw begint telkens de stapel verandert (bron: react.dev)
  const hide = useEffectEvent(() => onHide(toast.id))

  // Hoeveel tijd er nog over is. Een ref, geen state: het verandert niets
  // op het scherm, het is enkel een geheugen voor de timer.
  const remaining = useRef(VISIBLE_MS)
  const shownVersion = useRef(toast.version)

  // Timer = iets buiten React, dus een effect met opruimfunctie.
  // Muis of focus op deze melding = pauze: de opruimfunctie trekt de verstreken tijd
  // af, en na de pauze telt de timer verder met wat overblijft (niet
  // opnieuw 6 seconden, anders lijkt de melding te blijven hangen).
  // Een nieuwe tekst (version): weer de volle 6 seconden.
  // → les Accessibility: tijdslimieten pauzeerbaar.
  useEffect(() => {
    if (shownVersion.current !== toast.version) {
      shownVersion.current = toast.version
      remaining.current = VISIBLE_MS
    }
    if (paused) return
    const startedAt = Date.now()
    const timer = setTimeout(hide, remaining.current)
    return () => {
      clearTimeout(timer)
      remaining.current -= Date.now() - startedAt
    }
  }, [toast.version, paused])

  // Focus verlaat de melding pas als ze niet naar iets anders ín de melding
  // gaat. (Sluit je haar, dan verdwijnt ze helemaal, met haar state.)
  function handleBlur(event: FocusEvent<HTMLDivElement>) {
    if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false)
  }

  return (
    <ViewTransition
      default="none"
      enter={{ 'toast-erbij': 'toast-in', default: 'none' }}
      update={{
        'toast-erbij': 'toast-schuif',
        'toast-weg': 'toast-schuif',
        default: 'none',
      }}
      exit={{
        'toast-erbij': 'toast-uit',
        'toast-weg': 'toast-uit',
        default: 'none',
      }}
    >
      {/* De nieuwste melding (bv. 'Opgeslagen: lettertype …') komt al
          binnen met een eigen animatie, meteen in het nieuwe lettertype.
          Daar nog eens letter per letter overheen typen is één animatie
          te veel (lib/typeText.ts). De oudere typen wel mee. */}
      <div
        className="c-toast"
        data-niet-typen={isNewest || undefined}
        onPointerEnter={() => setHovered(true)}
        onPointerLeave={() => setHovered(false)}
        onFocus={() => setFocused(true)}
        onBlur={handleBlur}
      >
        {/* Bij een nieuwe tekst (version) popt het vinkje opnieuw: zo zie
            je dat de melding iets nieuws zegt. Eén keer per versie
            (data-pop, Toast.css). */}
        <CircleCheck
          className="c-toast__icon"
          aria-hidden="true"
          data-pop={poppedVersion !== toast.version || undefined}
          onAnimationEnd={() => setPoppedVersion(toast.version)}
        />
        <p className="text-label-14">{toast.text}</p>
        <IconButton
          icon={X}
          label="Melding sluiten"
          onClick={() => onHide(toast.id)}
        />
      </div>
    </ViewTransition>
  )
}
