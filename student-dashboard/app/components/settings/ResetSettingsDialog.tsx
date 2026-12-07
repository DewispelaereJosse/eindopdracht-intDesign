import { X } from 'lucide-react'
import { RotateCcwIcon } from '../nav/icons/RotateCcwIcon'
import type { Ref } from 'react'
import { Button } from '../ui/Button'
import { Dialog } from '../ui/Dialog'

interface ResetSettingsDialogProps {
  ref?: Ref<HTMLDialogElement>
  onConfirm: () => void
  onBack: () => void
}

/**
 * Figma: 'Standaardinstellingen herstellen'. Een bevestiging, want je
 * keuzes (ook een eigen kleurcode en de indeling van Start) zijn daarna
 * weg. Zoals bij Uitloggen: de knoppen onder elkaar, met een duidelijke
 * tekst ("Ja, herstellen" in plaats van "OK", → les Focus on Forms).
 * Geen rode knop: er gaat geen data verloren, enkel voorkeuren, en die
 * zet je zo terug. Rood is voor wat je niet ongedaan maakt (→ les Design
 * checklist: system colors).
 * Annuleren gaat terug naar Instellingen. Geen pijltje 'Terug' en geen
 * kruisje erbij: die deden hetzelfde als Annuleren (één knop per actie).
 */
export function ResetSettingsDialog({
  ref,
  onConfirm,
  onBack,
}: ResetSettingsDialogProps) {
  return (
    <Dialog
      closeButton={false}
      id="instellingen-herstellen"
      ref={ref}
      title="Standaardinstellingen herstellen?"
      description="Je instellingen (thema, hoofdkleur, lettertype …) en de indeling van Start (volgorde, formaat en versiering van de kaarten) staan dan weer zoals bij de start. Je berichten en je gedeelde agenda blijven zoals ze zijn."
      size="small"
    >
      <div className="c-dialog__actions c-dialog__actions--stack">
        <Button variant="primary" icon={RotateCcwIcon} onClick={onConfirm}>
          Ja, herstellen
        </Button>
        <Button icon={X} onClick={onBack}>
          Annuleren
        </Button>
      </div>
    </Dialog>
  )
}
