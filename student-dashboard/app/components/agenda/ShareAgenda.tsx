import { useRef, useState, type RefObject } from 'react'
import { useToast } from '~/context/ToastContext'
import { initialShares } from '~/data'
import type { ShareOptions } from '~/data/types'
import { firstNameOf } from '~/lib/sharing'
import { AgendaShareDialog } from './AgendaShareDialog'
import { ShareEditDialog } from './ShareEditDialog'
import { ShareRevokeDialog } from './ShareRevokeDialog'
import { ShareWithDialog } from './ShareWithDialog'

/**
 * De flow 'Agenda delen' (Figma: 4 overlays). Elke stap is een eigen native
 * <dialog>, zoals Instellingen → Kleurenschema: de browser regelt focus en
 * Esc. Wisselen = de ene sluiten, de andere openen. Bij 'Terug' zetten we
 * de focus op de knop waarmee je vertrok.
 *
 * De state staat hier (niet in een context): enkel de agenda gebruikt ze.
 * Mock data, geen server: niets verlaat de browser.
 */
export function ShareAgenda() {
  const { showToast } = useToast()
  const [shares, setShares] = useState(initialShares)
  const [editingId, setEditingId] = useState<string | null>(null)
  // Nieuwe key = een leeg formulier bij de volgende keer 'Delen met iemand'
  const [newFormVersion, setNewFormVersion] = useState(0)

  const listRef = useRef<HTMLDialogElement>(null)
  const newRef = useRef<HTMLDialogElement>(null)
  const editRef = useRef<HTMLDialogElement>(null)
  const revokeRef = useRef<HTMLDialogElement>(null)
  const shareButtonRef = useRef<HTMLButtonElement>(null)
  const editedRowRef = useRef<HTMLButtonElement>(null)
  const revokeButtonRef = useRef<HTMLButtonElement>(null)

  // Afgeleid tijdens het renderen (→ les React intro)
  const active = shares.filter(share => share.active)
  const candidates = shares.filter(share => !share.active)
  const editing = shares.find(share => share.id === editingId)

  /** Van de ene dialog naar de andere */
  function switchDialog(
    from: RefObject<HTMLDialogElement | null>,
    to: RefObject<HTMLDialogElement | null>,
  ) {
    from.current?.close()
    to.current?.showModal()
  }

  function openEdit(id: string) {
    setEditingId(id)
    switchDialog(listRef, editRef)
  }

  function backFromEdit() {
    switchDialog(editRef, listRef)
    editedRowRef.current?.focus()
  }

  function openNew() {
    switchDialog(listRef, newRef)
  }

  function backFromNew() {
    switchDialog(newRef, listRef)
    shareButtonRef.current?.focus()
  }

  function changeOption(key: keyof ShareOptions, value: boolean) {
    setShares(previous =>
      previous.map(share =>
        share.id === editingId
          ? { ...share, shares: { ...share.shares, [key]: value } }
          : share,
      ),
    )
  }

  function shareWith(id: string, options: ShareOptions) {
    const person = shares.find(share => share.id === id)
    setShares(previous =>
      previous.map(share =>
        share.id === id ? { ...share, active: true, shares: options } : share,
      ),
    )
    backFromNew()
    if (person) showToast(`Je agenda is gedeeld met ${person.person.name}`)
  }

  function confirmRevoke() {
    if (!editing) return
    setShares(previous =>
      previous.map(share =>
        share.id === editing.id ? { ...share, active: false } : share,
      ),
    )
    // De rij bestaat niet meer: de focus naar 'Delen met iemand'
    revokeRef.current?.close()
    listRef.current?.showModal()
    shareButtonRef.current?.focus()
    showToast(`${firstNameOf(editing.person.name)} ziet je agenda niet meer`)
  }

  function cancelRevoke() {
    switchDialog(revokeRef, editRef)
    revokeButtonRef.current?.focus()
  }

  return (
    <>
      <AgendaShareDialog
        ref={listRef}
        shares={active}
        lastEditedId={editingId}
        lastEditedRef={editedRowRef}
        shareButtonRef={shareButtonRef}
        onEdit={openEdit}
        onShareNew={openNew}
      />
      <ShareWithDialog
        key={newFormVersion}
        ref={newRef}
        candidates={candidates}
        onBack={backFromNew}
        onShare={shareWith}
        onClose={() => setNewFormVersion(version => version + 1)}
      />
      <ShareEditDialog
        ref={editRef}
        share={editing}
        revokeButtonRef={revokeButtonRef}
        onBack={backFromEdit}
        onChange={changeOption}
        onRevoke={() => switchDialog(editRef, revokeRef)}
      />
      <ShareRevokeDialog
        ref={revokeRef}
        share={editing}
        onConfirm={confirmRevoke}
        onCancel={cancelRevoke}
      />
    </>
  )
}
