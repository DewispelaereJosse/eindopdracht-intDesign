import './UnreadBadge.css'

/**
 * Teller voor ongelezen berichten. De key verandert mee met het aantal: React
 * maakt dan een nieuw element, en @starting-style in de CSS laat het 'poppen'.
 * Zo zie je dat de teller daalt wanneer je een bericht opent.
 */
export function UnreadBadge({ count }: { count: number }) {
  if (count === 0) return null

  return (
    <span key={count} className="c-unread-badge">
      <span className="c-unread-badge__count">{count}</span>
      <span className="visually-hidden"> ongelezen</span>
    </span>
  )
}
