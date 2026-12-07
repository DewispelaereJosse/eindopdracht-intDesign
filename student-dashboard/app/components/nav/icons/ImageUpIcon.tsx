import { NavIcon } from './NavIcon'
import './ImageUpIcon.css'

/** Foto kiezen: de pijl in de hoek van de foto gaat verder omhoog
    (Lucide 'image-up') */
export function ImageUpIcon() {
  return (
    <NavIcon name="image-up">
      <path d="M10.3 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v10l-3.1-3.1a2 2 0 0 0-2.814.014L6 21" />
      <g className="c-nav-icon__arrow">
        <path d="m14 19.5 3-3 3 3" />
        <path d="M17 22v-5.5" />
      </g>
    </NavIcon>
  )
}
