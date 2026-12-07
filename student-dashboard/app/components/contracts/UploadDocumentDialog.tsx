import { CircleExclamationPoint, FileText, Upload, X } from 'lucide-react'
import { UploadIcon } from '../nav/icons/UploadIcon'
import {
  useRef,
  useState,
  type ChangeEvent,
  type DragEvent,
  type FormEvent,
} from 'react'
import { contractCategories } from '~/data'
import { Button } from '../ui/Button'
import { Dialog } from '../ui/Dialog'
import '../ui/form.css'
import './UploadDocumentDialog.css'

const ACCEPT = ['application/pdf', 'image/jpeg', 'image/png']
const MAX_MB = 10

/** Geeft een foutboodschap, of '' als het bestand mag */
function checkFile(file: File | null) {
  if (!file) return 'Kies eerst een bestand.'
  if (!ACCEPT.includes(file.type)) return 'Kies een PDF, JPG of PNG.'
  if (file.size > MAX_MB * 1024 * 1024) {
    return `Dit bestand is groter dan ${MAX_MB} MB.`
  }
  return ''
}

interface UploadDocumentDialogProps {
  onUpload: (category: string, file: File) => void
}

/**
 * Figma: 'Document uploaden'. Kies een categorie en een bestand: met de knop
 * (toetsenbord) of door het in de zone te slepen (extra, niet de enige
 * manier). Fouten staan inline onder het veld (→ les Focus on Forms).
 * Het bestand blijft op je toestel: dit is mock data, er gaat niets online.
 */
export function UploadDocumentDialog({ onUpload }: UploadDocumentDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const [category, setCategory] = useState(contractCategories[1].id)
  const [file, setFile] = useState<File | null>(null)
  const [error, setError] = useState('')
  const [isDragging, setIsDragging] = useState(false)
  // Nieuwe key = een vers formulier, ook de native file input wordt leeg
  const [formVersion, setFormVersion] = useState(0)

  function choose(chosen: File | null) {
    setFile(chosen)
    // Een fout pas tonen als er al iets gekozen is (of bij versturen)
    setError(chosen ? checkFile(chosen) : '')
  }

  function chooseWithButton(event: ChangeEvent<HTMLInputElement>) {
    choose(event.target.files?.[0] ?? null)
  }

  function drop(event: DragEvent<HTMLDivElement>) {
    event.preventDefault()
    setIsDragging(false)
    choose(event.dataTransfer.files[0] ?? null)
  }

  function reset() {
    setFile(null)
    setError('')
    setFormVersion(version => version + 1)
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const problem = checkFile(file)
    if (problem || !file) {
      setError(problem)
      return
    }
    onUpload(category, file)
    dialogRef.current?.close()
  }

  return (
    <Dialog
      id="document-uploaden"
      ref={dialogRef}
      title="Document uploaden"
      description="Een attest of een getekend contract. De school bekijkt het binnen 5 werkdagen."
      onClose={reset}
    >
      <form
        key={formVersion}
        className="c-upload"
        onSubmit={submit}
        noValidate
      >
        <div className="c-field">
          <label htmlFor="document-categorie" className="c-field__label">
            Categorie
          </label>
          <select
            id="document-categorie"
            name="categorie"
            className="c-select c-select--middel"
            value={category}
            onChange={event => setCategory(event.target.value)}
          >
            {contractCategories.map(option => (
              <option key={option.id} value={option.id}>
                {option.label}
              </option>
            ))}
          </select>
        </div>

        <div className="c-field">
          <div
            className="c-upload__zone"
            data-slepen={isDragging || undefined}
            onDragOver={event => {
              event.preventDefault()
              setIsDragging(true)
            }}
            onDragLeave={() => setIsDragging(false)}
            onDrop={drop}
          >
            <Upload className="c-upload__icon" aria-hidden="true" />
            <p className="text-body-14">Sleep je bestand hierheen</p>
            {/* Label rond een verborgen file input: een nette knop die de
                bestandskiezer van het systeem opent */}
            <label className="c-button c-button--secondary c-upload__choose">
              <FileText aria-hidden="true" />
              Bestand kiezen
              <input
                type="file"
                name="bestand"
                accept={ACCEPT.join(',')}
                className="visually-hidden"
                aria-invalid={error ? true : undefined}
                aria-describedby="document-hint document-fout"
                onChange={chooseWithButton}
              />
            </label>
          </div>
          <p id="document-hint" className="c-field__hint" aria-live="polite">
            PDF of foto, max. {MAX_MB} MB.
            {file && ` Gekozen: ${file.name}`}
          </p>
          <p id="document-fout" className="c-field__error">
            {error && (
              <>
                <CircleExclamationPoint aria-hidden="true" />
                {error}
              </>
            )}
          </p>
        </div>

        <div className="c-dialog__actions c-dialog__actions--start">
          <Button type="submit" variant="primary" icon={UploadIcon}>
            Uploaden
          </Button>
          <Button icon={X} command="close" commandfor="document-uploaden">
            Annuleren
          </Button>
        </div>
      </form>
    </Dialog>
  )
}
