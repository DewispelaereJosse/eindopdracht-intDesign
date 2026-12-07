import { MessagesSquare } from 'lucide-react'

/** /berichten zonder gekozen bericht (Figma: 'Kies een bericht') */
export default function NoMessageSelected() {
  return (
    <div className="c-message-detail c-message-detail--leeg">
      <MessagesSquare aria-hidden="true" />
      <p className="text-heading-20">Kies een bericht</p>
      <p className="text-body-14 text-subtle">
        Kies een aankondiging of gesprek uit de lijst om het hier te lezen.
      </p>
    </div>
  )
}
