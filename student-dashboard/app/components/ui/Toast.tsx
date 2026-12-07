import { useEffect, useRef, useState } from 'react'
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
 *            Een dialoog openen of sluiten verandert niets aan de timers.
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
 * hangt de stapel ín die dialoog.
 *
 * Hoe: de stapel staat altijd in dezelfde vaste <div> (createPortal), en
 * enkel die div verhuist: naar de dialoog en terug naar <body>. Voor React
 * blijft alles op dezelfde plek, dus de meldingen blijven bestaan, met hun
 * timer en hun vinkje. (Vroeger wisselde de portal van doel: dan maakt
 * React alles opnieuw aan, en begonnen het vinkje en de 6 seconden
 * opnieuw bij elke dialoog die open of dicht ging.)
 */
export function Toast() {
  const { toasts, hideToast } = useToast()
  // De open modale dialogen, de bovenste laatst
  const [dialogs, setDialogs] = useState<HTMLDialogElement[]>([])
  // De vaste plek van de stapel. Pas na het laden: in de HTML uit de build
  // bestaat er nog geen document.
  const [container, setContainer] = useState<HTMLDivElement | null>(null)
  const regionRef = useRef<HTMLDivElement>(null)

  // Dialogen openen en sluiten in de browser (showModal, command): luisteren
  // naar 'toggle' (open of dicht) en 'close' (dicht). Die bubbelen niet,
  // dus in de capture-fase.
  //
  // Waarom ook 'close'? Chrome stuurt 'close' vóór 'toggle'. Maakt React
  // de dialoog bij 'close' opnieuw aan (bv. 'Delen met iemand': een nieuwe
  // key = een leeg formulier), dan staat de oude al niet meer in de pagina
  // als zijn 'toggle' komt. Een los element stuurt geen events naar
  // document: we zouden nooit horen dat hij dicht is, en de stapel bleef
  // in een dialoog hangen die niet meer bestaat. Bij 'close' staat hij er
  // nog wel.
  useEffect(() => {
    function trackDialog(event: Event) {
      const dialog = event.target
      if (!(dialog instanceof HTMLDialogElement)) return
      const isOpenModal =
        event.type === 'toggle' &&
        (event as ToggleEvent).newState === 'open' &&
        dialog.matches(':modal')
      // isConnected: vangnet, enkel dialogen die nog in de pagina staan
      setDialogs(previous => [
        ...previous.filter(open => open !== dialog && open.isConnected),
        ...(isOpenModal ? [dialog] : []),
      ])
    }
    document.addEventListener('toggle', trackDialog, true)
    document.addEventListener('close', trackDialog, true)
    return () => {
      document.removeEventListener('toggle', trackDialog, true)
      document.removeEventListener('close', trackDialog, true)
    }
  }, [])

  // De vaste <div> maken: iets buiten React (de DOM van de browser), dus
  // in een effect, met opruimen
  useEffect(() => {
    const div = document.createElement('div')
    document.body.append(div)
    setContainer(div)
    return () => div.remove()
  }, [])

  const dialog = dialogs.at(-1)

  // De div verhuizen naar de bovenste dialoog, of terug naar <body>.
  // Verhuizen haalt hem even uit de pagina, en dan sluit de browser de
  // popover. Opnieuw tonen legt hem ook bovenaan de top layer, boven de
  // dialoog die net openging.
  useEffect(() => {
    const region = regionRef.current
    if (!container || !region) return
    const host = dialog?.isConnected ? dialog : document.body
    if (container.parentElement !== host) host.append(container)
    if (!region.matches(':popover-open')) region.showPopover()
  }, [container, dialog])

  if (!container) return null
  return createPortal(
    <ToastRegion ref={regionRef} toasts={toasts} onHide={hideToast} />,
    container,
  )
}
