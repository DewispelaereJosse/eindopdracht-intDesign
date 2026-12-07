import { UploadIcon } from '~/components/nav/icons/UploadIcon'
import { useRef, useState } from 'react'
import { ContractRow } from '~/components/contracts/ContractRow'
import { DeleteDocumentDialog } from '~/components/contracts/DeleteDocumentDialog'
import { DocumentPreviewDialog } from '~/components/contracts/DocumentPreviewDialog'
import { UploadDocumentDialog } from '~/components/contracts/UploadDocumentDialog'
import { Button } from '~/components/ui/Button'
import { Card } from '~/components/ui/Card'
import { useStudy } from '~/context/StudyContext'
import { useToast } from '~/context/ToastContext'
import { contractCategories } from '~/data'
import type { ContractDocument } from '~/data/types'
import './contracten.css'

/**
 * Contracten (Figma: 'Studieoverzicht / Contracten'), per categorie.
 * Bekijken, ondertekenen, verwijderen en uploaden passen de lijst aan; de
 * teller op de tab volgt vanzelf (dezelfde state in StudyContext).
 */
export default function ContractsPage() {
  const { contracts, signContract, removeContract, uploadContract } =
    useStudy()
  const { showToast } = useToast()
  const [preview, setPreview] = useState<ContractDocument | null>(null)
  const [toDelete, setToDelete] = useState<ContractDocument | null>(null)
  const uploadButtonRef = useRef<HTMLButtonElement>(null)

  function sign(contract: ContractDocument) {
    signContract(contract.id)
    showToast(`${contract.name} is ondertekend`)
  }

  function remove(contract: ContractDocument) {
    removeContract(contract.id)
    showToast(`${contract.name} is verwijderd`)
    // De knop die de dialoog opende bestaat niet meer: focus op een
    // logische plek in plaats van op <body>
    uploadButtonRef.current?.focus()
  }

  function upload(category: string, file: File) {
    uploadContract(category, file.name)
    showToast(`${file.name} is opgeladen`)
  }

  return (
    <>
      <title>Contracten · Mijn studie</title>
      <div className="p-contracten__toolbar">
        <Button
          ref={uploadButtonRef}
          variant="primary"
          icon={UploadIcon}
          command="show-modal"
          commandfor="document-uploaden"
        >
          Document uploaden
        </Button>
      </div>

      <div className="p-studieoverzicht__grid p-contracten">
        {contractCategories.map(category => {
          const documents = contracts.filter(
            contract => contract.category === category.id,
          )
          return (
            <Card
              key={category.id}
              title={category.label}
              subtitle={`${documents.length} ${documents.length === 1 ? 'document' : 'documenten'}`}
            >
              {documents.length > 0 ? (
                <ul>
                  {documents.map(contract => (
                    <ContractRow
                      key={contract.id}
                      contract={contract}
                      onPreview={setPreview}
                      onSign={sign}
                      onDelete={setToDelete}
                    />
                  ))}
                </ul>
              ) : (
                <p className="text-body-14 text-subtle">
                  Nog geen documenten.
                </p>
              )}
            </Card>
          )
        })}
      </div>

      <DocumentPreviewDialog contract={preview} />
      <DeleteDocumentDialog contract={toDelete} onConfirm={remove} />
      <UploadDocumentDialog onUpload={upload} />
    </>
  )
}
