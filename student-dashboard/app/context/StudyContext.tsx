// Gegevens die op meerdere pagina's tegelijk veranderen:
// - een gelezen bericht verlaagt de teller in de navigatie én op Start,
// - een ingediende opdracht verschijnt op Start, op de vakpagina en in de agenda,
// - een nieuwe afspraak verschijnt in de agenda,
// - een ondertekend contract verlaagt de teller op de tab Contracten.
// Daarom staat deze state één keer bovenaan de app, in een context
// (React 19: <StudyContext value={…}> zonder .Provider).
import { createContext, useContext, useState, type ReactNode } from 'react'
import {
  contractDocuments,
  initialAssignments,
  initialDrafts,
  initialEvents,
  initialMessages,
  initialSent,
} from '~/data'
import type {
  Assignment,
  CalendarEvent,
  ContractDocument,
  Draft,
  Message,
  Person,
  SentMessage,
} from '~/data/types'
import { NOW, TODAY } from '~/lib/dates'

interface StudyContextValue {
  assignments: Assignment[]
  submitAssignment: (id: string, fileName: string) => void
  messages: Message[]
  unreadCount: number
  markRead: (id: string) => void
  sent: SentMessage[]
  drafts: Draft[]
  sendMessage: (to: Person, text: string, replyTo?: string) => void
  saveDraft: (to: Person, text: string) => void
  events: CalendarEvent[]
  addEvent: (event: Omit<CalendarEvent, 'id' | 'createdBy'>) => void
  updateEvent: (
    id: string,
    changes: Omit<CalendarEvent, 'id' | 'createdBy'>,
  ) => void
  removeEvent: (id: string) => void
  contracts: ContractDocument[]
  toSignCount: number
  signContract: (id: string) => void
  removeContract: (id: string) => void
  uploadContract: (category: string, fileName: string) => void
}

const StudyContext = createContext<StudyContextValue | null>(null)

export function StudyProvider({ children }: { children: ReactNode }) {
  const [assignments, setAssignments] = useState(initialAssignments)
  const [messages, setMessages] = useState(initialMessages)
  const [sent, setSent] = useState(initialSent)
  const [drafts, setDrafts] = useState(initialDrafts)
  const [events, setEvents] = useState(initialEvents)
  const [contracts, setContracts] = useState(contractDocuments)

  // Afgeleid, dus geen eigen state
  const unreadCount = messages.filter(message => !message.read).length
  const toSignCount = contracts.filter(
    contract => contract.status === 'Te ondertekenen',
  ).length

  function submitAssignment(id: string, fileName: string) {
    setAssignments(previous =>
      previous.map(assignment =>
        assignment.id === id
          ? {
              ...assignment,
              status: 'ingediend' as const,
              attempts: [
                ...assignment.attempts,
                {
                  nr: assignment.attempts.length + 1,
                  submittedAt: NOW,
                  file: fileName,
                },
              ],
            }
          : assignment,
      ),
    )
  }

  function markRead(id: string) {
    setMessages(previous =>
      previous.map(message =>
        message.id === id ? { ...message, read: true } : message,
      ),
    )
  }

  function sendMessage(to: Person, text: string, replyTo?: string) {
    const message = { id: crypto.randomUUID(), to, text, replyTo, sentAt: NOW }
    setSent(previous => [message, ...previous])
  }

  function saveDraft(to: Person, text: string) {
    const draft = { id: crypto.randomUUID(), to, text, savedAt: NOW }
    setDrafts(previous => [draft, ...previous])
  }

  function addEvent(event: Omit<CalendarEvent, 'id' | 'createdBy'>) {
    const newEvent = { ...event, id: crypto.randomUUID(), createdBy: 'student' }
    setEvents(previous => [...previous, newEvent])
  }

  // Enkel eigen afspraken kan je aanpassen: id en maker blijven
  function updateEvent(
    id: string,
    changes: Omit<CalendarEvent, 'id' | 'createdBy'>,
  ) {
    setEvents(previous =>
      previous.map(event => (event.id === id ? { ...event, ...changes } : event)),
    )
  }

  function removeEvent(id: string) {
    setEvents(previous => previous.filter(event => event.id !== id))
  }

  // Ondertekend = de school moet het nog nakijken
  function signContract(id: string) {
    setContracts(previous =>
      previous.map(contract =>
        contract.id === id
          ? { ...contract, status: 'In behandeling' as const, date: TODAY }
          : contract,
      ),
    )
  }

  function removeContract(id: string) {
    setContracts(previous => previous.filter(contract => contract.id !== id))
  }

  // "attest-engels-b2.pdf" → naam "Attest engels b2"
  function uploadContract(category: string, fileName: string) {
    const base = fileName.replace(/\.[^.]+$/, '').replace(/[-_]+/g, ' ')
    const contract: ContractDocument = {
      id: crypto.randomUUID(),
      category,
      name: base.charAt(0).toUpperCase() + base.slice(1),
      file: fileName,
      status: 'In behandeling',
      date: TODAY,
      source: 'student',
    }
    setContracts(previous => [...previous, contract])
  }

  const value = {
    contracts,
    toSignCount,
    signContract,
    removeContract,
    uploadContract,
    assignments,
    submitAssignment,
    messages,
    unreadCount,
    markRead,
    sent,
    drafts,
    sendMessage,
    saveDraft,
    events,
    addEvent,
    updateEvent,
    removeEvent,
  }

  return <StudyContext value={value}>{children}</StudyContext>
}

export function useStudy() {
  const value = useContext(StudyContext)
  if (!value) throw new Error('useStudy werkt alleen binnen <StudyProvider>')
  return value
}
