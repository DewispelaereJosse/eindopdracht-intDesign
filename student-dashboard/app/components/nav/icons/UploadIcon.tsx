import { NavIcon } from './NavIcon'
import './UploadIcon.css'

/** Uploaden / Opdracht indienen: de pijl gaat verder omhoog, het bakje
    blijft staan (Lucide 'upload') */
export function UploadIcon() {
  return (
    <NavIcon name="upload">
      <g className="c-nav-icon__arrow">
        <path d="M12 3v12" />
        <path d="m17 8-5-5-5 5" />
      </g>
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
    </NavIcon>
  )
}
