import { NavIcon } from './NavIcon'
import './DownloadIcon.css'

/** Downloaden: de pijl gaat verder omlaag, het bakje in (Lucide 'download') */
export function DownloadIcon() {
  return (
    <NavIcon name="download">
      <g className="c-nav-icon__arrow">
        <path d="M12 15V3" />
        <path d="m7 10 5 5 5-5" />
      </g>
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
    </NavIcon>
  )
}
