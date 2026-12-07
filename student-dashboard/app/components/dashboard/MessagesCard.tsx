import { useStudy } from '~/context/StudyContext'
import type { Decoration } from '~/lib/dashboard'
import { MessageRow } from '../messages/MessageRow'
import { MessagesIcon } from '../nav/icons/MessagesIcon'
import { ButtonLink } from '../ui/Button'
import { Card } from '../ui/Card'

const SHOWN = 4

/** Figma: kaart 'Berichten' op Start: de nieuwste berichten.
    'Alle berichten' gebruikt hetzelfde bewegende icoon als het menu: bij
    hover komt er een bericht bij (zie nav/icons/MessagesIcon). */
export function MessagesCard({ decoration }: { decoration?: Decoration }) {
  const { messages, unreadCount } = useStudy()
  const latest = [...messages]
    .sort((a, b) => b.sentAt.localeCompare(a.sentAt))
    .slice(0, SHOWN)

  return (
    <Card
      title="Berichten"
      subtitle={`${unreadCount} ongelezen · nieuwste eerst`}
      decoration={decoration}
      actions={
        <ButtonLink to="/berichten" icon={MessagesIcon}>
          Alle berichten
        </ButtonLink>
      }
    >
      <ul className="c-card__scroll">
        {latest.map(message => (
          <li key={message.id}>
            <MessageRow message={message} />
          </li>
        ))}
      </ul>
    </Card>
  )
}
