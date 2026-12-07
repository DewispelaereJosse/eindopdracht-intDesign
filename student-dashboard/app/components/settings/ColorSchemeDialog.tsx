import { ChevronLeft, CircleExclamationPoint } from 'lucide-react'
import { useEffect, useEffectEvent, useRef, useState, type Ref } from 'react'
import { useToast } from '~/context/ToastContext'
import { checkBrandColor, normalizeHex } from '~/lib/color'
import { useSettings, useUpdateSettings } from '~/lib/settings'
import { Dialog } from '../ui/Dialog'
import { IconButton } from '../ui/IconButton'
import '../ui/form.css'
import './SettingsDialog.css'

interface ColorSchemeDialogProps {
  ref: Ref<HTMLDialogElement>
  onBack: () => void
}

/**
 * Figma: 'Kleurenschema (overlay)', geopend via 'Meer' in Instellingen.
 * Een geldige kleurcode geldt meteen; een ongeldige toont een fout inline
 * onder het veld en verandert niets (→ les Focus on Forms).
 * De melding 'Opgeslagen' komt pas als je klaar bent met kiezen (native
 * change-event), niet bij elke tussenkleur.
 */
export function ColorSchemeDialog({ ref, onBack }: ColorSchemeDialogProps) {
  const settings = useSettings()
  const updateSettings = useUpdateSettings()
  const [code, setCode] = useState(settings.customColor)
  const [error, setError] = useState('')
  const { showToast } = useToast()
  const formRef = useRef<HTMLFormElement>(null)

  // Een geldige kleur geldt meteen. De fout verschijnt pas als de code
  // volledig is (6 tekens) of bij het verlaten van het veld: niet bij elke
  // toets, want '#7' is nog geen fout, je bent gewoon nog aan het typen.
  function applyColor(value: string) {
    setCode(value)
    const problem = checkBrandColor(value)
    const hex = normalizeHex(value)
    if (hex) setError(problem ?? '')
    else setError('')
    if (!problem && hex) {
      updateSettings({ customColor: hex, brand: 'eigen' })
    }
  }

  // De melding pas als je klaar bent, niet bij elke tussenstap.
  // React's onChange hierboven loopt bij élke wijziging (het input-event):
  // elke pixel als je door het palet schuift, elke toets. Zo zie je de
  // kleur live. Het native 'change'-event van de browser komt pas als je
  // een keuze afrondt: de kleurkiezer sluit, of je verlaat het veld
  // Kleurcode (of drukt Enter). Dan één melding met de gekozen kleur.
  // Groep 'eigen-kleur': kies je daarna nog een kleur, dan werkt dezelfde
  // melding bij in plaats van er een nieuwe bij te zetten.
  // Effect event: leest altijd de nieuwste code, zonder dat de listener
  // telkens opnieuw moet (bron: react.dev).
  const announceColor = useEffectEvent(() => {
    const hex = normalizeHex(code)
    if (!hex || checkBrandColor(code)) return
    showToast(`Opgeslagen: eigen hoofdkleur ${hex}`, { group: 'eigen-kleur' })
  })

  // Een native event = iets buiten React, dus een effect met opruimfunctie.
  // Op het formulier: 'change' bubbelt, zo vangt één listener beide velden.
  useEffect(() => {
    const form = formRef.current
    if (!form) return
    function handleChange() {
      announceColor()
    }
    form.addEventListener('change', handleChange)
    return () => form.removeEventListener('change', handleChange)
  }, [])

  return (
    <Dialog
      id="kleurenschema"
      ref={ref}
      title="Kleurenschema"
      description="Kies je eigen hoofdkleur. Aanpassingen gelden meteen."
      back={
        <IconButton
          icon={ChevronLeft}
          label="Terug naar Instellingen"
          onClick={onBack}
        />
      }
    >
      <form
        ref={formRef}
        className="c-settings__column"
        onSubmit={event => event.preventDefault()}
      >
        <section className="c-settings__group" aria-labelledby="eigen-kleur">
          <h3 id="eigen-kleur" className="c-settings__section">
            Eigen kleur
          </h3>
          <div className="c-field">
            <label htmlFor="kleurcode" className="c-field__label">
              Kleurcode
            </label>
            <div className="c-color-code">
              <input
                id="kleurcode"
                name="kleurcode"
                className="c-input c-input--code"
                value={code}
                spellCheck={false}
                autoComplete="off"
                aria-invalid={error ? true : undefined}
                aria-describedby="kleurcode-hint kleurcode-fout"
                onChange={event => applyColor(event.target.value)}
                onBlur={() => setError(checkBrandColor(code) ?? '')}
              />
              {/* De native kleurkiezer van de browser, als staal ernaast */}
              <input
                type="color"
                name="kleur"
                className="c-color-code__picker"
                aria-label="Kies een kleur"
                value={normalizeHex(code) ?? settings.customColor}
                onChange={event => applyColor(event.target.value)}
              />
            </div>
            <p id="kleurcode-fout" className="c-field__error">
              {error && (
                <>
                  <CircleExclamationPoint aria-hidden="true" />
                  {error}
                </>
              )}
            </p>
            <p id="kleurcode-hint" className="c-field__hint">
              We maken er zelf lichtere en donkere tinten van, zodat tekst
              leesbaar blijft (WCAG AA). Rood, groen, oranje en geel kan je niet
              kiezen: die betekenen fout, gelukt en let op.
            </p>
          </div>
        </section>
      </form>
    </Dialog>
  )
}
