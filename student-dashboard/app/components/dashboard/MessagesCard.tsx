import { useStudy } from '~/context/StudyContext'
import type { Decoration } from '~/lib/dashboard'
import { useIsPhone } from '~/lib/useIsPhone'
import { MessageRow } from '../messages/MessageRow'
import { MessagesIcon } from '../nav/icons/MessagesIcon'
import { ButtonLink } from '../ui/Button'
import { Card } from '../ui/Card'

const SHOWN = 4

/** Figma: kaart 'Berichten' op Start: de nieuwste berichten.
    Gsm: enkel de ongelezen berichten (met het bolletje). Wat je al las,
    staat op 'Alle berichten'; zo blijft Start op gsm kort en zie je meteen
    wat nieuw is.
    'Alle berichten' gebruikt hetzelfde bewegende icoon als het menu: bij
    hover komt er een bericht bij (zie nav/icons/MessagesIcon). */
export function MessagesCard({ decoration }: { decoration?: Decoration }) {
  const { messages, unreadCount } = useStudy()
  const isPhone = useIsPhone()

  // Berekend tijdens het renderen, geen extra state (→ les React intro)
  const newest = [...messages].sort((a, b) => b.sentAt.localeCompare(a.sentAt))
  const shown = isPhone
    ? newest.filter(message => !message.read)
    : newest.slice(0, SHOWN)

  return (
    <Card
      title="Berichten"
      subtitle={
        isPhone
          ? `${unreadCount} ongelezen`
          : `${unreadCount} ongelezen · nieuwste eerst`
      }
      decoration={decoration}
      actions={
        <ButtonLink to="/berichten" icon={MessagesIcon}>
          Alle berichten
        </ButtonLink>
      }
    >
      {shown.length > 0 ? (
        <ul className="c-card__scroll">
          {shown.map(message => (
            <li key={message.id}>
              <MessageRow message={message} />
            </li>
          ))}
        </ul>
      ) : (
        // Gsm, alles gelezen: zeg dat, in plaats van een lege kaart
        <p className="text-subtle">Geen ongelezen berichten.</p>
      )}
    </Card>
  )
}
