import { useEffect, useState, type MouseEvent } from 'react'
import { useToast } from '~/context/ToastContext'
import { speakElement, stopSpeaking } from '~/lib/speech'
import { SoundIcon } from '../nav/icons/SoundIcon'
import { IconButton } from './IconButton'

interface ReadAloudButtonProps {
  /** 'main' = de hele pagina, 'section' = de kaart waarin de knop staat */
  scope: 'main' | 'section'
  label: string
}

/**
 * Figma: speaker-knop in de paginakop en (voorleesmodus) op elke kaart.
 * Een toggle button (→ les Accessibility): aria-pressed = er wordt voorgelezen.
 * Nog eens klikken stopt. De tekst komt uit het element rond de knop
 * (closest vanaf de geklikte knop zelf, geen querySelector op het document).
 * Bij hover of focus gaan de geluidsgolven van het icoon naar buiten en
 * komen er nieuwe in de plaats (zie nav/icons/SoundIcon).
 *
 * Interactie 'Meelezen' (→ les Micro interactions):
 *   trigger  klik op de knop
 *   rules    zin per zin voorlezen, met een lokale stem
 *   feedback de zin die gelezen wordt krijgt een lichte accentkleur, het
 *            woord dat klinkt een volle (zoals op Leho); de knop staat aan
 *   loops    stopt na de laatste zin, of als je nog eens klikt
 */
export function ReadAloudButton({ scope, label }: ReadAloudButtonProps) {
  const [isSpeaking, setIsSpeaking] = useState(false)
  const { showToast } = useToast()

  // Synchroniseren met iets buiten React: stop met voorlezen als de
  // knop verdwijnt (bv. naar een andere pagina)
  useEffect(() => stopSpeaking, [])

  function toggle(event: MouseEvent<HTMLButtonElement>) {
    if (isSpeaking) {
      stopSpeaking()
      setIsSpeaking(false)
      return
    }
    const root = event.currentTarget.closest(scope)
    const started = root
      ? speakElement(root, () => setIsSpeaking(false))
      : false
    if (started) setIsSpeaking(true)
    else showToast('Geen stem op dit toestel gevonden om voor te lezen')
  }

  return (
    <IconButton
      icon={SoundIcon}
      label={label}
      aria-pressed={isSpeaking}
      onClick={toggle}
    />
  )
}
