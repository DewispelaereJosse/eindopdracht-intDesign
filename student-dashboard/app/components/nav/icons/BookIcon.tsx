import { NavIcon } from './NavIcon'
import './BookIcon.css'

/** Vakken: een bladzijde wordt omgeslagen (Lucide 'book-open') */
export function BookIcon() {
  return (
    <NavIcon name="book">
      {/* Het boek (Lucide) */}
      <path d="M12 5v16" />
      <path d="M20.001 19A2 2 0 0 0 22 17V5a2 2 0 0 0-1.999-2L16 3.002A5 5 0 0 0 12 5a5 5 0 0 0-4-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 1.999 2H8a5 5 0 0 1 4 2 5 5 0 0 1 4-2z" />
      {/* De rechterbladzijde: in rust ligt ze precies op het boek */}
      <path
        className="c-nav-icon__leaf"
        d="M12 5A5 5 0 0 1 16 3.002L20.001 3A2 2 0 0 1 22 5v12a2 2 0 0 1-1.999 2H16a5 5 0 0 0-4 2"
      />
    </NavIcon>
  )
}
