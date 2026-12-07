import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { useToast } from '~/context/ToastContext'
import { ToastRegion } from './ToastRegion'
import './Toast.css'

/**
 * De meldingen, als een stapel (Figma: component 'Melding', frame
 * 'Meldingen gestapeld'). Nieuwste onderaan, hoogstens 4 (ToastContext).
 *
 * Interactie 'Meldingen' (→ les Micro interactions):
 *   trigger  een actie die lukt (showToast), daarna de timer of 'Sluiten'
 *   rules    elke actie een eigen melding. Hoogstens 4 tegelijk, een
 *            vijfde duwt de oudste weg.
 *            Eigen kleur: één melding pas als je klaar bent met kiezen
 *            (niet per tussenkleur); een volgende kleur werkt ze bij.
 *            Elke melding 6 seconden zichtbaar, elk met een eigen timer.
 *            Muis of focus op een melding = háár timer pauzeert en telt
 *            daarna verder met de rest (geen reset); de andere lopen door.
 *   feedback de nieuwe komt van onderen binnen, de rest schuift mee
 *            omhoog. Hoe ouder, hoe vager (de 3e half, de 4e bijna weg):
 *            het scherm raakt niet vol, en je ziet wat het nieuwst is.
 *            Muis of focus op een melding: enkel die is weer volledig
 *            zichtbaar.
 *   loops    geen
 *
 * Modale dialogen (Instellingen, Nieuw bericht …): de browser maakt alles
 * buiten de dialoog inert, ook een popover die erboven ligt. Je kan de
 * melding dan niet sluiten, en een klik erop telt als een klik naast de
 * dialoog (die sluit dan). Daarom: staat er een modale dialoog open, dan
 * hangt de stapel ín die dialoog (createPortal). Als popover blijft hij in
 * de top layer, dus op dezelfde plek op het scherm.
 */
export function Toast() {
  const { toasts, hideToast } = useToast()
  // De open modale dialogen, de bovenste laatst
  const [dialogs, setDialogs] = useState<HTMLDialogElement[]>([])

  // Dialogen openen en sluiten in de browser (showModal, command): luisteren
  // naar het 'toggle'-event. Dat bubbelt niet, dus in de capture-fase.
  useEffect(() => {
    function trackDialog(event: Event) {
      const dialog = event.target
      if (!(dialog instanceof HTMLDialogElement)) return
      const isOpenModal =
        (event as ToggleEvent).newState === 'open' && dialog.matches(':modal')
      setDialogs(previous => [
        ...previous.filter(open => open !== dialog),
        ...(isOpenModal ? [dialog] : []),
      ])
    }
    document.addEventListener('toggle', trackDialog, true)
    return () => document.removeEventListener('toggle', trackDialog, true)
  }, [])

  const region = <ToastRegion toasts={toasts} onHide={hideToast} />
  const dialog = dialogs.at(-1)
  return dialog ? createPortal(region, dialog) : region
}
