import { X } from 'lucide-react'
import { LogOutIcon } from '../nav/icons/LogOutIcon'
import { useNavigate } from 'react-router'
import { Button } from '../ui/Button'
import { Dialog } from '../ui/Dialog'

/**
 * Figma: 'Uitloggen'. Een bevestiging, want je verlaat de app.
 * De gevaarlijke actie staat bovenaan en is rood, Annuleren eronder
 * (beide over de volle breedte, zoals in Figma).
 */
export function LogoutDialog() {
  const navigate = useNavigate()

  return (
    <Dialog
      closeButton={false}
      id="uitloggen"
      title="Uitloggen?"
      description="Je wordt afgemeld op dit toestel. Je kaarten, je thema en je gedeelde agenda blijven bewaard."
      size="small"
    >
      <div className="c-dialog__actions c-dialog__actions--stack">
        <Button
          variant="danger"
          icon={LogOutIcon}
          onClick={() => navigate('/afgemeld')}
        >
          Uitloggen
        </Button>
        <Button icon={X} command="close" commandfor="uitloggen">
          Annuleren
        </Button>
      </div>
    </Dialog>
  )
}
