import { Megaphone, MessageCircle } from 'lucide-react'
import { NavLink } from 'react-router'
import { useStudy } from '~/context/StudyContext'
import type { Message } from '~/data/types'
import { formatMessageTime } from '~/lib/dates'
import './MessageRow.css'

/**
 * Een gesprek heeft geen titel: toon dan de eerste zin(nen) van de tekst,
 * zolang ze samen op één regel passen (± 60 tekens). Zo staat er in Figma
 * "Hey Noor! Kan je ook je examens delen?" in plaats van de hele tekst.
 */
function titleOf(message: Message) {
  if (message.title) return message.title
  const sentences = message.text.match(/[^.!?]+[.!?]+/g) ?? [message.text]
  let title = sentences[0].trim()
  for (const sentence of sentences.slice(1)) {
    if ((title + sentence).length > 60) break
    title += sentence
  }
  return title
}

interface MessageRowProps {
  message: Message
  showPreview?: boolean
}

/**
 * Figma: component 'Berichtrij' (gelezen / ongelezen).
 * Interactie 2, "bericht lezen":
 *   trigger  klik of Enter op een ongelezen bericht
 *   rules    het bericht wordt gelezen, de teller daalt met 1
 *   feedback het bolletje krimpt weg, de titel wordt minder vet, de teller in
 *            de navigatie 'popt' naar het nieuwe getal
 *   loops    gelezen blijft gelezen; bij 0 verdwijnt de teller
 * Ongelezen = bolletje + vette titel + verborgen tekst "Ongelezen", niet enkel kleur.
 */
export function MessageRow({ message, showPreview = false }: MessageRowProps) {
  const { markRead } = useStudy()
  const Icon = message.type === 'aankondiging' ? Megaphone : MessageCircle
  const typeLabel = message.type === 'aankondiging' ? 'Aankondiging' : 'Gesprek'

  return (
    <NavLink
      to={`/berichten/${message.id}`}
      className="c-message-row"
      data-ongelezen={!message.read}
      onClick={() => markRead(message.id)}
    >
      <span className="c-message-row__icon">
        <Icon aria-hidden="true" />
        <span className="c-message-row__dot" />
      </span>
      <span className="c-message-row__body">
        <span className="c-message-row__top">
          {!message.read && <span className="visually-hidden">Ongelezen: </span>}
          <span className="text-label-14">{message.from.name}</span>
          <time
            className="c-message-row__time"
            dateTime={message.sentAt}
          >
            {formatMessageTime(message.sentAt)}
          </time>
        </span>
        <span className="c-message-row__title">
          {titleOf(message)}
        </span>
        {showPreview && message.preview && (
          <span className="text-body-14 text-subtle">{message.preview}</span>
        )}
        <span className="c-message-row__meta">
          {typeLabel} · {message.from.role}
        </span>
      </span>
    </NavLink>
  )
}
