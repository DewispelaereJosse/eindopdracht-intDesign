import { Check, CircleExclamationPoint } from 'lucide-react'
import { ImageUpIcon } from '../nav/icons/ImageUpIcon'
import { useRef, useState, type ChangeEvent, type FormEvent } from 'react'
import {
  clampDecoration,
  minTransparency,
  TRANSPARENCIES,
  type Decoration,
  type DecorColor,
  type DecorKind,
  type DecorPosition,
} from '~/lib/dashboard'
import { shrinkImage } from '~/lib/image'
import { Button } from '../ui/Button'
import { CardDecoration } from '../ui/CardDecoration'
import { Dialog } from '../ui/Dialog'
import { RadioSegment } from '../ui/RadioSegment'
import { SwatchPicker } from '../ui/SwatchPicker'
import { ImagePicker } from './ImagePicker'
import '../ui/Card.css'
import '../ui/form.css'
import './CardDecorationDialog.css'

const KINDS: { value: DecorKind; label: string }[] = [
  { value: 'geen', label: 'Geen' },
  { value: 'kleur', label: 'Kleur' },
  { value: 'afbeelding', label: 'Afbeelding' },
]

const COLORS: { value: DecorColor; label: string }[] = [
  { value: 'paars', label: 'Paars' },
  { value: 'blauw', label: 'Blauw' },
  { value: 'turquoise', label: 'Turquoise' },
  { value: 'roze', label: 'Roze' },
  { value: 'bruin', label: 'Bruin' },
  { value: 'grijs', label: 'Grijs' },
]

const POSITIONS: { value: DecorPosition; label: string }[] = [
  { value: 'links', label: 'Links' },
  { value: 'rechts', label: 'Rechts' },
  { value: 'boven', label: 'Boven' },
  { value: 'onder', label: 'Onder' },
  { value: 'volledig', label: 'Volledig' },
]

interface CardDecorationDialogProps {
  cardName: string
  /** De versiering waarmee de dialoog start (de huidige van de kaart) */
  initial: Decoration
  onApply: (decoration: Decoration) => void
  /** De dialoog is dicht: de ouder geeft hem een nieuwe key (verse start) */
  onClose: () => void
}

/**
 * Figma: 'Kaart aanpassen'. Het voorbeeld bovenaan toont elke keuze meteen;
 * de kaart zelf verandert pas bij 'Toepassen'.
 * Regel uit Figma: over de volledige kaart moet de laag doorzichtig genoeg
 * zijn voor leesbare tekst. Te lage waarden zijn uitgeschakeld (gestippeld)
 * en clampDecoration zet de waarde zelf hoger als je de positie wisselt.
 */
export function CardDecorationDialog({
  cardName,
  initial,
  onApply,
  onClose,
}: CardDecorationDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const [decoration, setDecoration] = useState(initial)
  const [photoError, setPhotoError] = useState('')

  function change(update: Partial<Decoration>) {
    setDecoration(current => clampDecoration({ ...current, ...update }))
  }

  async function choosePhoto(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0]
    if (!file) return
    try {
      change({ image: 'eigen', customImage: await shrinkImage(file) })
      setPhotoError('')
    } catch {
      setPhotoError('Deze foto kunnen we niet openen. Kies een JPG of PNG.')
    }
  }

  function apply(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const needsPhoto =
      decoration.kind === 'afbeelding' &&
      decoration.image === 'eigen' &&
      !decoration.customImage
    if (needsPhoto) {
      setPhotoError('Kies eerst een foto.')
      return
    }
    onApply(decoration)
    dialogRef.current?.close()
  }

  const minimum = minTransparency(decoration)
  const transparencies = TRANSPARENCIES.map(value => ({
    value,
    label: `${value}%`,
    disabled: value < minimum,
  }))

  return (
    <Dialog
      id="kaart-aanpassen"
      ref={dialogRef}
      title="Kaart aanpassen"
      description={cardName}
      size="small"
      onClose={onClose}
    >
      <form className="c-decor-form" onSubmit={apply} noValidate>
        {/* Voorbeeld: een mini-kaart met dezelfde versieringslaag */}
        <div className="c-card c-decor-form__preview" aria-hidden="true">
          <CardDecoration decoration={decoration} />
          <p className="text-heading-16">Voorbeeld</p>
          <p className="text-body-14 text-subtle">Zo ziet je kaart eruit.</p>
        </div>

        <RadioSegment
          legend="Versiering"
          name="versiering"
          options={KINDS}
          value={decoration.kind}
          onChange={kind => change({ kind })}
          stretch
        />

        {decoration.kind === 'kleur' && (
          <SwatchPicker
            legend="Kleur"
            name="versiering-kleur"
            palette="versiering"
            options={COLORS}
            value={decoration.color}
            onChange={color => change({ color })}
          />
        )}

        {decoration.kind === 'afbeelding' && (
          <div className="c-field">
            <ImagePicker
              value={decoration.image}
              customImage={decoration.customImage}
              onChange={image => change({ image })}
            />
            {/* Een label rond een verborgen file input: opent de
                bestandskiezer van het systeem, de foto blijft lokaal */}
            {decoration.image === 'eigen' && (
              <label className="c-button c-button--secondary c-decor-form__photo">
                <ImageUpIcon />
                {decoration.customImage ? 'Andere foto kiezen' : 'Foto kiezen'}
                <input
                  type="file"
                  name="eigen-foto"
                  accept="image/png, image/jpeg, image/webp"
                  className="visually-hidden"
                  aria-invalid={photoError ? true : undefined}
                  aria-describedby="eigen-foto-fout"
                  onChange={choosePhoto}
                />
              </label>
            )}
            <p id="eigen-foto-fout" className="c-field__error">
              {photoError && (
                <>
                  <CircleExclamationPoint aria-hidden="true" />
                  {photoError}
                </>
              )}
            </p>
          </div>
        )}

        {decoration.kind !== 'geen' && (
          <>
            <RadioSegment
              legend="Positie"
              name="versiering-positie"
              options={POSITIONS}
              value={decoration.position}
              onChange={position => change({ position })}
              stretch
            />
            <RadioSegment
              legend="Transparantie"
              name="versiering-transparantie"
              options={transparencies}
              value={decoration.transparency}
              onChange={transparency => change({ transparency })}
              stretch
            />
            {minimum > 0 && (
              <p className="c-field__hint">
                Over de volledige kaart minstens {minimum}% transparant, zodat
                de tekst leesbaar blijft.
              </p>
            )}
          </>
        )}

        <Button type="submit" variant="primary" icon={Check}>
          Toepassen
        </Button>
      </form>
    </Dialog>
  )
}
