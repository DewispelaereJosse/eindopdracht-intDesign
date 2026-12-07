import { NavIcon } from './NavIcon'
import './SendIcon.css'

/** Versturen: het papieren vliegtuigje vliegt een stukje weg, schuin naar
    rechtsboven (Lucide 'send'). Het hele icoon is de pijl. */
export function SendIcon() {
  return (
    <NavIcon name="send">
      <g className="c-nav-icon__arrow">
        <path d="M10.03 15.76a3 3 0 0 0-1.8-1.8l-5.71-2.08a1 1 0 0 1 .1-1.8l17-7a1 1 0 0 1 1.3 1.3l-7 17a1 1 0 0 1-1.86-.04z" />
        <path d="M20.7 3.3 9.34 14.66" />
      </g>
    </NavIcon>
  )
}
