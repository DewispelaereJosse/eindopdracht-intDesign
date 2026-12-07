import { ArrowLeftIcon } from '../nav/icons/ArrowLeftIcon'
import { ArrowRightIcon } from '../nav/icons/ArrowRightIcon'
import { useId } from 'react'
import {
  HEIGHT_LABELS,
  WIDTH_LABELS,
  type CardHeight,
  type CardSize,
  type CardWidth,
  type MobileHeight,
} from '~/lib/dashboard'
import { Button } from '../ui/Button'
import { RadioSegment } from '../ui/RadioSegment'
import './SizePanel.css'

const WIDTHS = (Object.keys(WIDTH_LABELS) as CardWidth[]).map(value => ({
  value,
  label: WIDTH_LABELS[value],
}))

const HEIGHTS = (Object.keys(HEIGHT_LABELS) as CardHeight[]).map(value => ({
  value,
  label: HEIGHT_LABELS[value],
}))

interface SizePanelProps {
  id: string
  name: string
  size: CardSize
  mobileHeight: MobileHeight
  /** Grafieken scrollen nooit: daar kan 'Klein' op gsm niet */
  canBeSmallOnMobile: boolean
  onResize: (size: CardSize) => void
  onMobileHeight: (height: MobileHeight) => void
  /** Eén plaats naar voren of naar achteren in de volgorde */
  canMoveEarlier: boolean
  canMoveLater: boolean
  onMove: (direction: 'eerder' | 'later') => void
}

/**
 * Figma: 'Formaatpaneel', geopend met 'Formaat' in de bewerkbalk voor de
 * gekozen kaart. Doet zonder slepen wat je ook met de muis kan: schalen
 * (aan de rand trekken) en verplaatsen (slepen) (WCAG 2.5.7).
 * Popover (→ les Accessibility): Esc, klik ernaast en de focus terug naar
 * de knop regelt de browser. Eén keuze uit een groep = radio's (→ les Focus
 * on Forms); een keuze geldt meteen, zoals in het Indelingspaneel. Het
 * paneel blijft open: zo kies je breedte, hoogte en plaats na elkaar.
 * Op een groot scherm breedte + hoogte, op gsm enkel de hoogte (CSS).
 */
export function SizePanel({
  id,
  name,
  size,
  mobileHeight,
  canBeSmallOnMobile,
  onResize,
  onMobileHeight,
  canMoveEarlier,
  canMoveLater,
  onMove,
}: SizePanelProps) {
  const titleId = useId()

  return (
    <div
      id={id}
      popover="auto"
      className="c-size-panel"
      role="group"
      aria-labelledby={titleId}
    >
      <p id={titleId} className="c-size-panel__title">
        Formaat en plaats van {name}
      </p>

      <div className="c-size-panel__desktop">
        <RadioSegment
          legend="Breedte"
          name={`${id}-breedte`}
          options={WIDTHS}
          value={size.width}
          onChange={width => onResize({ ...size, width })}
        />
        <RadioSegment
          legend="Hoogte"
          name={`${id}-hoogte`}
          options={HEIGHTS}
          value={size.height}
          onChange={height => onResize({ ...size, height })}
        />
      </div>

      <div className="c-size-panel__mobile">
        <RadioSegment
          legend="Hoogte op gsm"
          name={`${id}-gsm`}
          options={[
            {
              value: 'klein' as const,
              label: 'Klein',
              disabled: !canBeSmallOnMobile,
            },
            { value: 'groot' as const, label: 'Groot' },
          ]}
          value={canBeSmallOnMobile ? mobileHeight : 'groot'}
          onChange={onMobileHeight}
        />
        <p className="c-size-panel__hint">
          {canBeSmallOnMobile
            ? 'Klein: de inhoud scrolt in de kaart.'
            : 'Een grafiek scrolt nooit: je ziet ze altijd helemaal.'}
        </p>
      </div>

      {/* Volgorde = iets doen, dus knoppen (geen radio's). Aan het begin of
          einde is de knop uitgeschakeld (→ les Affordances). */}
      <div className="c-size-panel__order" role="group" aria-label="Plaats">
        <span className="c-fieldset__legend" aria-hidden="true">
          Plaats
        </span>
        <div className="c-size-panel__buttons">
          <Button
            icon={ArrowLeftIcon}
            disabled={!canMoveEarlier}
            onClick={() => onMove('eerder')}
          >
            Eerder
          </Button>
          <Button
            icon={ArrowRightIcon}
            disabled={!canMoveLater}
            onClick={() => onMove('later')}
          >
            Later
          </Button>
        </div>
      </div>
    </div>
  )
}
