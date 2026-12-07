import { NavIcon } from './NavIcon'
import './ShareIcon.css'

/**
 * Agenda delen: het middelste bolletje kleurt in, en die kleur wordt
 * 'gedeeld' met de twee andere: ze reist langs de lijnen naar buiten en
 * het middelste is daarna weer leeg. Bij het weggaan reist de kleur terug
 * naar het midden en vervaagt (Lucide 'share-2').
 */
export function ShareIcon() {
  return (
    <NavIcon name="share">
      {/* De kleur: twee gevulde bolletjes die op elkaar in het midden
          liggen. Eerst getekend, zodat de lijnen van het icoon erboven
          liggen. */}
      <circle
        className="c-nav-icon__share-dot c-nav-icon__share-dot--up"
        cx="6"
        cy="12"
        r="3"
      />
      <circle
        className="c-nav-icon__share-dot c-nav-icon__share-dot--down"
        cx="6"
        cy="12"
        r="3"
      />
      <circle cx="18" cy="5" r="3" />
      <circle cx="6" cy="12" r="3" />
      <circle cx="18" cy="19" r="3" />
      <line x1="8.59" x2="15.42" y1="13.51" y2="17.49" />
      <line x1="15.41" x2="8.59" y1="6.51" y2="10.49" />
    </NavIcon>
  )
}
