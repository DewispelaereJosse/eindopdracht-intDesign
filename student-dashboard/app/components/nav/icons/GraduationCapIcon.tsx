import { NavIcon } from './NavIcon'
import './GraduationCapIcon.css'

/** Studieoverzicht: het kwastje gaat naar de andere kant, zoals bij een
    proclamatie (Lucide 'graduation-cap') */
export function GraduationCapIcon() {
  return (
    <NavIcon name="cap">
      <path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z" />
      <path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5" />
      {/* Als laatste getekend: het kwastje ligt vóór de hoed */}
      <g className="c-nav-icon__tassel-ellipse">
        <g className="c-nav-icon__tassel-orbit">
          <g className="c-nav-icon__tassel-upright">
            <path className="c-nav-icon__tassel" d="M22 10v6" />
          </g>
        </g>
      </g>
    </NavIcon>
  )
}
