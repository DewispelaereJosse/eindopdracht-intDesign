import type { AnimationEvent, CSSProperties } from 'react'
import { useToast } from '~/context/ToastContext'
import './Confetti.css'

/** Aantal snippers en kleuren (de kleuren staan in Confetti.css) */
const PIECE_COUNT = 48
const COLOR_COUNT = 4

interface Piece {
  id: number
  /** waar het snipper begint: 0–100% van de schermbreedte */
  x: number
  /** hoe ver het opzij waait: -1 (links) tot 1 (rechts) */
  drift: number
  /** aantal omwentelingen, negatief = de andere kant op */
  spin: number
  /** start: 0 (meteen) tot 1 (het laatst) */
  delay: number
  /** valtijd: 0.8 (snel) tot 1.2 (traag) */
  speed: number
  color: number
  round: boolean
}

const random = (min: number, max: number) => min + Math.random() * (max - min)

/** Eén keer bij het laden van de app: elke inzending gebruikt dezelfde
    snippers. Ze staan gesorteerd op wanneer ze de grond raken, zodat het
    laatste element ook als laatste klaar is (zie handleAnimationEnd). */
const PIECES: Piece[] = Array.from({ length: PIECE_COUNT }, (_, id) => ({
  id,
  x: random(0, 100),
  drift: random(-1, 1),
  spin: random(1, 3) * (id % 2 === 0 ? 1 : -1),
  delay: random(0, 1),
  speed: random(0.8, 1.2),
  color: id % COLOR_COUNT,
  round: id % 3 === 0,
})).sort((a, b) => a.delay + a.speed - (b.delay + b.speed))

/**
 * Confetti na een inzending (zoals op Leho). Zuiver decoratief: de melding
 * zegt al dat het gelukt is.
 *
 * Interactie 'Confetti' (→ les Micro interactions):
 *   trigger  een inzending die lukt: showToast(tekst, { confetti: true })
 *   rules    één keer per inzending, nooit zonder actie van de gebruiker.
 *            Je kan gewoon verder klikken (pointer-events: none).
 *            Reduced motion: geen confetti, de melding blijft.
 *   feedback snippers in de kleuren van de app vallen van boven over het
 *            scherm, draaien en vervagen onderaan (± 3 s, CSS)
 *   loops    na het laatste snipper verdwijnt de laag uit de DOM
 *
 * Toegankelijkheid: aria-hidden, want er valt niets te lezen.
 * De waarden per snipper zijn getallen zonder eenheid; Confetti.css rekent
 * ze om met tokens (ruimte, duur).
 */
export function Confetti() {
  const { confetti, endConfetti } = useToast()

  if (confetti === null) return null

  // animationend 'bubbelt' op naar de laag. Het laatste snipper (het laatste
  // element) is als laatste klaar: dan mag de laag weg.
  function handleAnimationEnd(event: AnimationEvent<HTMLDivElement>) {
    if (event.target === event.currentTarget.lastElementChild) endConfetti()
  }

  return (
    // key: een nieuwe inzending = nieuwe snippers, de animatie start opnieuw
    <div
      key={confetti}
      className="c-confetti"
      aria-hidden="true"
      onAnimationEnd={handleAnimationEnd}
    >
      {PIECES.map(piece => (
        <span
          key={piece.id}
          className={`c-confetti__piece c-confetti__piece--kleur-${piece.color + 1}${piece.round ? ' c-confetti__piece--rond' : ''}`}
          style={
            {
              '--c-confetti__piece-x': piece.x,
              '--c-confetti__piece-drift': piece.drift,
              '--c-confetti__piece-spin': piece.spin,
              '--c-confetti__piece-delay': piece.delay,
              '--c-confetti__piece-speed': piece.speed,
            } as CSSProperties
          }
        />
      ))}
    </div>
  )
}
