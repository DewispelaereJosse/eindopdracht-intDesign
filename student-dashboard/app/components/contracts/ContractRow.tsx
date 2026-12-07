import {
  CircleCheck,
  CircleX,
  FilePenLine,
  FileText,
  Hourglass,
  type LucideIcon,
} from 'lucide-react'
import { EyeIcon } from '../nav/icons/EyeIcon'
import { TrashIcon } from '../nav/icons/TrashIcon'
import { useRef } from 'react'
import type { ContractDocument, ContractStatus } from '~/data/types'
import { formatDayMonthYear } from '~/lib/dates'
import { IconButton } from '../ui/IconButton'
import { StatusBadge, type BadgeTone } from '../ui/StatusBadge'
import './ContractRow.css'

/** Elke status = icoon + tekst + kleur (→ les Accessibility) */
const STATUS: Record<ContractStatus, { tone: BadgeTone; icon: LucideIcon }> = {
  Goedgekeurd: { tone: 'success', icon: CircleCheck },
  'In behandeling': { tone: 'neutral', icon: Hourglass },
  'Te ondertekenen': { tone: 'warning', icon: FilePenLine },
  Afgekeurd: { tone: 'danger', icon: CircleX },
}

interface ContractRowProps {
  contract: ContractDocument
  onPreview: (contract: ContractDocument) => void
  onSign: (contract: ContractDocument) => void
  onDelete: (contract: ContractDocument) => void
}

/**
 * Figma: 'Contractrij'. Bekijken kan altijd. Ondertekenen enkel bij
 * "Te ondertekenen". Verwijderen enkel wat je zelf opliet en nog niet
 * goedgekeurd is. Icon-only knoppen: de naam staat in aria-label.
 */
export function ContractRow({
  contract,
  onPreview,
  onSign,
  onDelete,
}: ContractRowProps) {
  const viewRef = useRef<HTMLButtonElement>(null)
  const { tone, icon } = STATUS[contract.status]
  const type = contract.file.endsWith('.pdf') ? 'PDF' : 'Foto'
  const canDelete =
    contract.source === 'student' && contract.status !== 'Goedgekeurd'

  return (
    <li className="c-contract-row">
      <span className="c-contract-row__icon">
        <FileText aria-hidden="true" />
      </span>

      <div className="c-contract-row__text">
        <p className="text-label-14">{contract.name}</p>
        <p className="c-contract-row__meta">
          {type}
          {contract.credits !== undefined && (
            <>
              {' · '}
              {contract.credits} studiepunten
            </>
          )}
          {' · '}
          <time dateTime={contract.date}>
            {formatDayMonthYear(contract.date)}
          </time>
        </p>
        {contract.reason && (
          <p className="c-contract-row__reason">
            <CircleX aria-hidden="true" />
            {contract.reason}
          </p>
        )}
      </div>

      <div className="c-contract-row__end">
        <StatusBadge tone={tone} icon={icon}>
          {contract.status}
        </StatusBadge>
        <div className="c-contract-row__actions">
          {contract.status === 'Te ondertekenen' && (
            <IconButton
              icon={FilePenLine}
              label={`Onderteken ${contract.name}`}
              onClick={() => {
                onSign(contract)
                // Deze knop verdwijnt: de focus naar Bekijken van dezelfde rij
                viewRef.current?.focus()
              }}
            />
          )}
          <IconButton
            ref={viewRef}
            icon={EyeIcon}
            label={`Bekijk ${contract.name}`}
            command="show-modal"
            commandfor="document-voorbeeld"
            onClick={() => onPreview(contract)}
          />
          {canDelete && (
            <IconButton
              icon={TrashIcon}
              label={`Verwijder ${contract.name}`}
              command="show-modal"
              commandfor="document-verwijderen"
              onClick={() => onDelete(contract)}
            />
          )}
        </div>
      </div>
    </li>
  )
}
