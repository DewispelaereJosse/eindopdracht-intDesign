import { DownloadIcon } from '../nav/icons/DownloadIcon'
import type { ContractDocument } from '~/data/types'
import { formatDayMonthYear } from '~/lib/dates'
import { downloadPdf } from '~/lib/pdf'
import { Button } from '../ui/Button'
import { Dialog } from '../ui/Dialog'
import './DocumentPreviewDialog.css'

/**
 * Figma: 'Documentvoorbeeld'. Een schets van de eerste pagina (decoratief)
 * en een knop die het document echt downloadt.
 */
export function DocumentPreviewDialog({
  contract,
}: {
  contract: ContractDocument | null
}) {
  const isPdf = contract?.file.endsWith('.pdf') ?? true

  function download() {
    if (!contract) return
    downloadPdf(
      contract.file.replace(/\.[^.]+$/, '.pdf'),
      contract.name,
      [
        `Status: ${contract.status}`,
        `Datum: ${formatDayMonthYear(contract.date)}`,
        contract.credits !== undefined
          ? `Studiepunten: ${contract.credits}`
          : '',
        '',
        'Voorbeelddocument uit Mijn studie (fictieve gegevens).',
      ],
    )
  }

  return (
    <Dialog
      id="document-voorbeeld"
      title={contract?.name ?? 'Document'}
      description={isPdf ? 'PDF · 1 pagina' : 'Foto · als PDF te downloaden'}
    >
      {/* De schets zegt niets extra: aria-hidden */}
      <div className="c-document-preview" aria-hidden="true">
        <span className="c-document-preview__title" />
        <span className="c-document-preview__subtitle" />
        {[100, 100, 90, 100, 70, 100, 80, 40].map((width, index) => (
          <span
            key={index}
            className="c-document-preview__line"
            data-breedte={width}
          />
        ))}
      </div>
      <div className="c-dialog__actions c-dialog__actions--start">
        <Button variant="primary" icon={DownloadIcon} onClick={download}>
          Downloaden
        </Button>
      </div>
    </Dialog>
  )
}
