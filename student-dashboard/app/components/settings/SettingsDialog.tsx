// Eigen kleur: het palet. 'Aanpassen' van een kaart heeft een penseel
// (EditBar.tsx): één icoon = één betekenis (→ les Affordances)
import { Palette } from 'lucide-react'
import {
  addTransitionType,
  startTransition,
  useRef,
  useState,
  ViewTransition,
} from 'react'
import { useToast } from '~/context/ToastContext'
import { DEFAULT_AGENDA_DAYS, useAgendaDays } from '~/lib/agendaDays'
import { DEFAULT_DASHBOARD, updateDashboard } from '~/lib/dashboard'
import {
  DEFAULT_SETTINGS,
  useSettings,
  useUpdateSettings,
  type Settings,
  type BrandColor,
  type FontChoice,
  type Language,
  type TextSize,
  type Theme,
} from '~/lib/settings'
import { RotateCcwIcon } from '../nav/icons/RotateCcwIcon'
import { Button } from '../ui/Button'
import { Dialog } from '../ui/Dialog'
import { RadioSegment } from '../ui/RadioSegment'
import { SwatchPicker } from '../ui/SwatchPicker'
import { Switch } from '../ui/Switch'
import { ColorSchemeDialog } from './ColorSchemeDialog'
import { ResetSettingsDialog } from './ResetSettingsDialog'
import '../ui/form.css'
import './SettingsDialog.css'

// Geëxporteerd: Mijn profiel toont dezelfde labels
export const THEMES: { value: Theme; label: string }[] = [
  { value: 'licht', label: 'Licht' },
  { value: 'donker', label: 'Donker' },
  { value: 'systeem', label: 'Systeem' },
]

export const BRAND_COLORS: { value: BrandColor; label: string }[] = [
  { value: 'paars', label: 'Paars' },
  { value: 'blauw', label: 'Blauw' },
  { value: 'turquoise', label: 'Turquoise' },
  { value: 'roze', label: 'Roze' },
  { value: 'eigen', label: 'Eigen kleur' },
]

// group: 'lezen' = rustig en goed leesbaar, 'extra' = met karakter (voor
// wie het dashboard een eigen look wil geven, minder geschikt voor lange
// teksten). Labels: ook gebruikt op Mijn profiel.
// family: de naam uit --font-family-base in tokens.css, om het lettertype
// vooraf te laden (changeFont)
export const FONTS: {
  value: FontChoice
  label: string
  group: 'lezen' | 'extra'
  family: string
}[] = [
  {
    value: 'sama',
    label: 'Sama Latin (standaard)',
    group: 'lezen',
    family: 'sama-latin',
  },
  {
    value: 'atkinson',
    label: 'Atkinson Hyperlegible',
    group: 'lezen',
    family: 'atkinson-hyperlegible-next',
  },
  {
    value: 'seismic',
    label: 'Seismic Latin',
    group: 'extra',
    family: 'seismic-latin-variable',
  },
  { value: 'digibop', label: 'DigiBop', group: 'extra', family: 'digibop' },
  {
    value: 'coral-pixels',
    label: 'Coral Pixels',
    group: 'extra',
    family: 'coral-pixels',
  },
]

/** Wacht tot een lettertype geladen is (de gewone en de vette letters),
    maar hoogstens 1 seconde: traag internet mag de wissel niet blokkeren.
    Bestaat het lettertype niet op dit toestel, dan is dat meteen klaar. */
function loadFont(family: string) {
  const weights = ['400', '500', '700'].map(weight =>
    document.fonts.load(`${weight} 1rem "${family}"`),
  )
  const maxWait = new Promise(resolve => setTimeout(resolve, 1000))
  return Promise.race([Promise.all(weights), maxWait])
}

/** Alle lettertypen alvast laden, zodra je het veld gebruikt. Dan staat
    een keuze er meteen in haar eigen lettertype, zonder wachten. */
function preloadFonts() {
  FONTS.forEach(font => void loadFont(font.family))
}

const FONT_GROUPS = [
  { value: 'lezen' as const, label: 'Goed leesbaar' },
  { value: 'extra' as const, label: 'Extra lettertypen' },
]

export const TEXT_SIZES: { value: TextSize; label: string }[] = [
  { value: 'normaal', label: 'Normaal (16 px)' },
  { value: 'groot', label: 'Groot (18 px)' },
  { value: 'extra-groot', label: 'Extra groot (20 px)' },
]

const AGENDA_DAYS = [1, 2, 3, 4, 5, 6, 7].map(days => ({
  value: days,
  label: String(days),
}))

const LANGUAGES: Record<Language, string> = {
  nl: 'Nederlands',
  en: 'English',
}

const onOff = (on: boolean) => (on ? 'aan' : 'uit')

/** Het label van een gekozen optie, voor de melding */
function labelOf<T>(options: { value: T; label: string }[], value: T) {
  return options.find(option => option.value === value)?.label ?? ''
}

/**
 * Figma: 'Instellingen (overlay)'. Elke wijziging geldt meteen.
 * Welke control? (→ les Focus on Forms)
 * - Thema: 3 opties = radio group, geen switch.
 * - Hoofdkleur en Dagen in de agenda: 1 uit een groep = radio's.
 * - Compacte weergave, Voorleesmodus: binair en meteen effect = switch.
 * - Lettertype, Tekstgrootte, Taal: native select (beter op gsm).
 */
export function SettingsDialog() {
  const settings = useSettings()
  // Wat de agenda nu toont: zelf gekozen, of de standaard voor dit scherm
  const agendaDays = useAgendaDays()
  const updateSettings = useUpdateSettings()
  const { showToast } = useToast()
  // Gekozen en geladen, maar de app wisselt nog (de transition): het veld
  // toont het al, in zijn eigen lettertype
  const [pendingFont, setPendingFont] = useState<FontChoice | null>(null)
  const settingsRef = useRef<HTMLDialogElement>(null)
  const colorSchemeRef = useRef<HTMLDialogElement>(null)
  const moreRef = useRef<HTMLButtonElement>(null)
  const resetRef = useRef<HTMLDialogElement>(null)
  const resetButtonRef = useRef<HTMLButtonElement>(null)

  /** Opslaan + een melding die zegt wat er bewaard is. Elke wijziging
      krijgt een eigen melding: ze stapelen op, de oudere vervagen en
      hoogstens 4 blijven staan (ToastContext, Toast.css). */
  function save(change: Partial<Settings>, what: string) {
    updateSettings(change)
    showToast(`Opgeslagen: ${what}`)
  }

  /** Thema, hoofdkleur of grijzen: álle kleuren veranderen tegelijk.
      Zonder animatie flitst het hele scherm in één keer om. In een
      transition met type 'kleur-wissel' vloeit het oude scherm zacht over
      in het nieuwe (global.css). Werkt omdat de kleuren als attribuut op
      <html> staan (root.tsx): dat verandert in dezelfde render, dus de
      view transition ziet het oude en het nieuwe beeld.
      'in-kaart': de pagina zelf doet geen paginawissel-animatie. */
  function saveColors(change: Partial<Settings>, what: string) {
    startTransition(() => {
      addTransitionType('in-kaart')
      addTransitionType('kleur-wissel')
      save(change, what)
    })
  }

  /** Ander lettertype: eerst maakt de dialoog vloeiend plaats (view
      transition, type 'lettertype-wissel' in global.css), daarna
      verschijnt alle tekst letter per letter (lib/typeText.ts).
      Eerst laden (meestal al gebeurd, preloadFonts): anders toont de
      animatie een reservelettertype dat daarna alsnog wisselt (een sprong).
      'in-kaart': de pagina zelf doet geen paginawissel-animatie. */
  async function changeFont(font: FontChoice) {
    const choice = FONTS.find(option => option.value === font)
    if (!choice) return
    await loadFont(choice.family)
    // Het veld toont je keuze meteen, al in haar eigen lettertype
    // (data-lettertype op de select). Zo verandert het veld zelf niet meer
    // tijdens de view transition: het verspringt niet.
    setPendingFont(font)
    startTransition(() => {
      addTransitionType('in-kaart')
      addTransitionType('lettertype-wissel')
      save({ font }, `lettertype ${choice.label}`)
      setPendingFont(null)
    })
  }

  // 'Meer' wisselt van dialoog: deze sluit, Kleurenschema opent
  function openColorScheme() {
    settingsRef.current?.close()
    colorSchemeRef.current?.showModal()
  }

  // Terug: Kleurenschema sluit, Instellingen opent met de focus op 'Meer'
  function backToSettings() {
    colorSchemeRef.current?.close()
    settingsRef.current?.showModal()
    moreRef.current?.focus()
  }

  // 'Standaardinstellingen herstellen' wisselt ook van dialoog: eerst
  // bevestigen (ResetSettingsDialog)
  function openReset() {
    settingsRef.current?.close()
    resetRef.current?.showModal()
  }

  // Terug (of Annuleren): Instellingen opent met de focus op de knop
  function backFromReset() {
    resetRef.current?.close()
    settingsRef.current?.showModal()
    resetButtonRef.current?.focus()
  }

  /** Alles terug naar de standaard: de instellingen (DEFAULT_SETTINGS,
      lib/settings.ts) én hoe Start eruitziet (DEFAULT_DASHBOARD: volgorde,
      indeling, formaten en versiering van de kaarten, lib/dashboard.ts).
      Het standaardlettertype eerst laden, zoals bij changeFont: anders
      verspringt de tekst nog eens. Een ander lettertype typt de tekst
      opnieuw in. */
  async function resetSettings() {
    const defaultFont = FONTS.find(font => font.value === DEFAULT_SETTINGS.font)
    if (defaultFont) await loadFont(defaultFont.family)
    updateSettings(DEFAULT_SETTINGS)
    updateDashboard(DEFAULT_DASHBOARD)
    showToast('Standaardinstellingen hersteld')
    backFromReset()
  }

  return (
    <>
      {/* Enkel deze dialoog animeert bij een ander lettertype, niet de
          pagina erachter. Alles in een view transition tekent de browser
          in een laag bóven alles, ook boven de donkere achtergrond
          (::backdrop) van de dialoog. Stond de hele app erin, dan kwamen de
          kaarten even voor die achtergrond. De dialoog ligt er toch al
          boven. De pagina erachter krijgt enkel het typen (lib/typeText.ts). */}
      <ViewTransition
        default="none"
        update={{ 'lettertype-wissel': 'lettertype-wissel', default: 'none' }}
      >
        <Dialog
          id="instellingen"
          ref={settingsRef}
          title="Instellingen"
          description="Aanpassingen gelden meteen."
          size="large"
        >
          <form
            className="c-settings"
            onSubmit={event => event.preventDefault()}
          >
            <div className="c-settings__column">
              <section className="c-settings__group" aria-labelledby="weergave">
                <h3 id="weergave" className="c-settings__section">
                  Weergave
                </h3>
                <fieldset className="c-fieldset">
                  <legend className="c-fieldset__legend">Thema</legend>
                  {THEMES.map(theme => (
                    <label key={theme.value} className="c-choice">
                      <input
                        type="radio"
                        name="thema"
                        value={theme.value}
                        checked={settings.theme === theme.value}
                        onChange={() =>
                          saveColors(
                            { theme: theme.value },
                            `thema ${theme.label.toLowerCase()}`,
                          )
                        }
                      />
                      {theme.label}
                    </label>
                  ))}
                </fieldset>

                <SwatchPicker
                  legend="Hoofdkleur"
                  name="hoofdkleur"
                  palette="hoofdkleur"
                  options={BRAND_COLORS.filter(
                    color => color.value !== 'eigen',
                  )}
                  value={settings.brand}
                  onChange={brand =>
                    saveColors(
                      { brand },
                      `hoofdkleur ${labelOf(BRAND_COLORS, brand).toLowerCase()}`,
                    )
                  }
                  extra={
                    <button
                      ref={moreRef}
                      type="button"
                      className="c-swatches__more"
                      aria-pressed={settings.brand === 'eigen'}
                      onClick={openColorScheme}
                    >
                      <span className="c-swatches__swatch">
                        <Palette aria-hidden="true" />
                      </span>
                      Meer
                      <span className="visually-hidden">
                        {' '}
                        kleuren: eigen kleurcode
                      </span>
                    </button>
                  }
                />

                <Switch
                  label="Compacte weergave"
                  hint="Minder witruimte tussen de onderdelen"
                  checked={settings.compact}
                  onChange={compact =>
                    save({ compact }, `compacte weergave ${onOff(compact)}`)
                  }
                />

                <Switch
                  label="Neutrale grijzen"
                  hint="Uit: grijzen met een vleugje van je hoofdkleur"
                  checked={settings.neutralGrays}
                  onChange={neutralGrays =>
                    saveColors(
                      { neutralGrays },
                      `neutrale grijzen ${onOff(neutralGrays)}`,
                    )
                  }
                />
              </section>

              <section className="c-settings__group" aria-labelledby="agenda">
                <h3 id="agenda" className="c-settings__section">
                  Agenda
                </h3>
                <RadioSegment
                  legend="Dagen in de agenda"
                  name="agenda-dagen"
                  options={AGENDA_DAYS}
                  value={agendaDays}
                  hintId="agenda-dagen-hint"
                  onChange={days =>
                    save(
                      { agendaDayChoice: days },
                      `${days} ${days === 1 ? 'dag' : 'dagen'} in de agenda`,
                    )
                  }
                  stretch
                />
                <p id="agenda-dagen-hint" className="c-field__hint">
                  {settings.agendaDayChoice === null
                    ? `Standaard: ${DEFAULT_AGENDA_DAYS.phone} dag op gsm, ${DEFAULT_AGENDA_DAYS.larger} op een groter scherm.`
                    : 'Zelf gekozen: geldt op elk scherm.'}
                </p>
              </section>

              <section className="c-settings__group" aria-labelledby="taal">
                <h3 id="taal" className="c-settings__section">
                  Taal
                </h3>
                <div className="c-field">
                  <label htmlFor="taal-keuze" className="c-field__label">
                    Taal
                  </label>
                  <select
                    id="taal-keuze"
                    name="taal"
                    className="c-select c-select--middel"
                    value={settings.language}
                    onChange={event => {
                      const language = event.target.value as Language
                      save({ language }, `taal ${LANGUAGES[language]}`)
                    }}
                  >
                    <option value="nl">Nederlands</option>
                    {/* Disabled: wordt niet gekozen, maar toont dat het komt */}
                    <option value="en" disabled>
                      English (nog niet beschikbaar)
                    </option>
                  </select>
                </div>
              </section>
            </div>

            <div className="c-settings__column">
              <section className="c-settings__group" aria-labelledby="lezen">
                <h3 id="lezen" className="c-settings__section">
                  Lezen
                </h3>
                <div className="c-field">
                  <label htmlFor="lettertype" className="c-field__label">
                    Lettertype
                  </label>
                  <select
                    id="lettertype"
                    name="lettertype"
                    className="c-select c-select--middel"
                    aria-describedby="lettertype-hint"
                    // Gekozen, maar de app wisselt nog (changeFont). Valt
                    // dit terug op false, dan verandert er iets ín de
                    // dialoog: zo weet React dat de view transition moet
                    // spelen.
                    aria-busy={pendingFont !== null}
                    value={pendingFont ?? settings.font}
                    // Het veld staat in het lettertype van zijn waarde
                    // (tokens.css)
                    data-lettertype={pendingFont ?? settings.font}
                    onFocus={preloadFonts}
                    onChange={event => {
                      changeFont(event.target.value as FontChoice)
                    }}
                  >
                    {/* optgroup: de extra lettertypen staan apart, met een
                      kopje dat de native select zelf toont (ook op gsm) */}
                    {FONT_GROUPS.map(group => (
                      <optgroup key={group.value} label={group.label}>
                        {FONTS.filter(font => font.group === group.value).map(
                          font => (
                            <option key={font.value} value={font.value}>
                              {font.label}
                            </option>
                          ),
                        )}
                      </optgroup>
                    ))}
                  </select>
                  <p id="lettertype-hint" className="c-field__hint">
                    Atkinson Hyperlegible is makkelijker bij dyslexie. De extra
                    lettertypen geven je dashboard een eigen look.
                  </p>
                </div>

                <div className="c-field">
                  <label htmlFor="tekstgrootte" className="c-field__label">
                    Tekstgrootte
                  </label>
                  <select
                    id="tekstgrootte"
                    name="tekstgrootte"
                    className="c-select c-select--middel"
                    value={settings.textSize}
                    onChange={event => {
                      const textSize = event.target.value as TextSize
                      save(
                        { textSize },
                        `tekstgrootte ${labelOf(TEXT_SIZES, textSize).toLowerCase()}`,
                      )
                    }}
                  >
                    {TEXT_SIZES.map(size => (
                      <option key={size.value} value={size.value}>
                        {size.label}
                      </option>
                    ))}
                  </select>
                </div>

                <Switch
                  label="Hoog contrast"
                  hint="Donkerdere tekst en duidelijkere randen"
                  checked={settings.highContrast}
                  onChange={highContrast =>
                    saveColors(
                      { highContrast },
                      `hoog contrast ${onOff(highContrast)}`,
                    )
                  }
                />

                <Switch
                  label="Voorleesmodus"
                  hint="Toont bij elke kaart een knop om voor te lezen"
                  checked={settings.readAloud}
                  onChange={readAloud =>
                    save({ readAloud }, `voorleesmodus ${onOff(readAloud)}`)
                  }
                />
              </section>
            </div>
          </form>

          {/* Onderaan en apart (een lijn erboven): je gebruikt het zelden,
              en het geldt voor álle instellingen, niet voor één groep
              (→ les Design checklist, Gestalt: scheiden = meer ruimte).
              Secondary, niet de hoofdkleur: het mag niet meer opvallen dan
              de instellingen zelf. Zoals bij Windows en macOS. */}
          <div className="c-settings__footer">
            <Button
              ref={resetButtonRef}
              icon={RotateCcwIcon}
              onClick={openReset}
            >
              Standaardinstellingen herstellen
            </Button>
          </div>
        </Dialog>
      </ViewTransition>

      <ColorSchemeDialog ref={colorSchemeRef} onBack={backToSettings} />
      <ResetSettingsDialog
        ref={resetRef}
        onConfirm={resetSettings}
        onBack={backFromReset}
      />
    </>
  )
}
