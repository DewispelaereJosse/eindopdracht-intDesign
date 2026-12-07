import { CircleExclamationPoint } from 'lucide-react'
import { SendIcon } from '~/components/nav/icons/SendIcon'
import { useId, useState, type SubmitEvent } from 'react'
import { useParams } from 'react-router'
import { Avatar } from '~/components/ui/Avatar'
import { Button } from '~/components/ui/Button'
import { FocusHeading } from '~/components/ui/FocusHeading'
import '~/components/ui/form.css'
import { useStudy } from '~/context/StudyContext'
import { useToast } from '~/context/ToastContext'
import { formatMessageTime, timeOf } from '~/lib/dates'

/** /berichten/:messageId (Figma: component 'Berichtdetail') */
export default function MessageDetail() {
  const { messageId } = useParams()
  const { messages, sent } = useStudy()
  const message = messages.find(item => item.id === messageId)

  if (!message) {
    return (
      <div className="c-message-detail c-message-detail--leeg">
        <title>Bericht niet gevonden · Mijn studie</title>
        <p className="text-heading-20">Bericht niet gevonden</p>
        <p className="text-body-14 text-subtle">
          Dit bericht bestaat niet (meer). Kies een ander bericht uit de lijst.
        </p>
      </div>
    )
  }

  // 'sent' staat nieuwste eerst (Verzonden, StudyContext). Een gesprek leest
  // van boven naar onder: oudste eerst, je laatste antwoord net boven het
  // antwoordveld. filter geeft een nieuwe array, dus reverse past de state
  // niet aan.
  const replies = sent.filter(item => item.replyTo === message.id).reverse()
  const title = message.title ?? `Gesprek met ${message.from.name}`

  return (
    <article className="c-message-detail">
      <title>{`${title} · Berichten · Mijn studie`}</title>
      <header className="c-message-detail__header">
        <Avatar initials={message.from.initials} />
        <div>
          <p className="text-label-14">{message.from.name}</p>
          <p className="text-label-12 text-subtle">{message.from.role}</p>
        </div>
        <time className="text-label-12 text-subtle" dateTime={message.sentAt}>
          {formatMessageTime(message.sentAt)}
          {formatMessageTime(message.sentAt) !== timeOf(message.sentAt) &&
            ` · ${timeOf(message.sentAt)}`}
        </time>
      </header>

      <FocusHeading level={2} className="text-heading-24">
        {title}
      </FocusHeading>
      <p className="c-message-detail__text">{message.text}</p>

      {replies.map(reply => (
        <div key={reply.id} className="c-message-detail__reply">
          <p className="text-label-12 text-subtle">
            Jij · {formatMessageTime(reply.sentAt)}
          </p>
          <p className="text-body-14">{reply.text}</p>
        </div>
      ))}

      {message.canReply ? (
        <ReplyForm key={message.id} messageId={message.id} />
      ) : (
        <p className="c-message-detail__note text-body-14 text-subtle">
          Op een aankondiging kan je niet antwoorden.
        </p>
      )}
    </article>
  )
}

function ReplyForm({ messageId }: { messageId: string }) {
  const { messages, sendMessage } = useStudy()
  const { showToast } = useToast()
  const [error, setError] = useState('')
  const textId = useId()
  const errorId = useId()
  const message = messages.find(item => item.id === messageId)

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const text = String(new FormData(form).get('antwoord')).trim()
    if (!text) {
      setError('Schrijf eerst een antwoord.')
      return
    }
    if (message) sendMessage(message.from, text, messageId)
    showToast('Antwoord verstuurd')
    setError('')
    form.reset()
  }

  return (
    <form className="c-form-stack" noValidate onSubmit={handleSubmit}>
      <div className="c-field">
        <label htmlFor={textId} className="c-field__label">
          Je antwoord
        </label>
        <textarea
          id={textId}
          name="antwoord"
          className="c-textarea"
          rows={3}
          required
          aria-invalid={error ? true : undefined}
          aria-describedby={errorId}
          onChange={() => setError('')}
        />
        <p id={errorId} className="c-field__error">
          {error && (
            <>
              <CircleExclamationPoint aria-hidden="true" />
              {error}
            </>
          )}
        </p>
      </div>
      <div>
        <Button type="submit" variant="primary" icon={SendIcon}>
          Antwoord versturen
        </Button>
      </div>
    </form>
  )
}
