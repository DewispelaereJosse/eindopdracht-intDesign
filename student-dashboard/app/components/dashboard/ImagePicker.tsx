import { Check, ImagePlus } from 'lucide-react'
import type { CSSProperties } from 'react'
import type { DecorImage } from '~/lib/dashboard'
import './ImagePicker.css'

const IMAGES: { value: DecorImage; label: string }[] = [
  { value: 'bergen', label: 'Bergen' },
  { value: 'golven', label: 'Golven' },
  { value: 'stippen', label: 'Stippen' },
  { value: 'eigen', label: 'Eigen foto' },
]

interface ImagePickerProps {
  value: DecorImage
  customImage?: string
  onChange: (image: DecorImage) => void
}

/**
 * Figma: 'Stijlkiezers' → Afbeelding. Een radiogroep met miniaturen.
 * Gekozen = brand-rand + vinkje + vette naam (niet enkel kleur).
 */
export function ImagePicker({ value, customImage, onChange }: ImagePickerProps) {
  return (
    <fieldset className="c-fieldset">
      <legend className="c-fieldset__legend">Afbeelding</legend>
      <div className="c-image-picker">
        {IMAGES.map(image => (
          <label
            key={image.value}
            className="c-image-picker__option"
          >
            <input
              type="radio"
              name="versiering-afbeelding"
              value={image.value}
              className="visually-hidden"
              checked={value === image.value}
              onChange={() => onChange(image.value)}
            />
            <span
              className="c-image-picker__thumb"
              data-afbeelding={image.value}
              style={
                image.value === 'eigen' && customImage
                  ? ({
                      '--c-image-picker-image': `url("${customImage}")`,
                    } as CSSProperties)
                  : undefined
              }
            >
              {image.value === 'eigen' && !customImage && (
                <ImagePlus aria-hidden="true" />
              )}
              <span className="c-image-picker__check">
                <Check aria-hidden="true" />
              </span>
            </span>
            {image.label}
          </label>
        ))}
      </div>
    </fieldset>
  )
}
