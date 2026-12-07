import { NavIcon } from './NavIcon'
import './MessagesIcon.css'

/**
 * Berichten: een nieuw bericht komt binnen, het bovenste verdwijnt, zoals
 * in een chat (Lucide 'messages-square'). Op het einde staat het icoon in
 * spiegelbeeld: de berichten wisselen van kant, zoals in een gesprek.
 */
export function MessagesIcon() {
  return (
    <NavIcon name="messages">
      {/* Het bovenste bericht (Lucide): schuift weg naar boven */}
      <path
        className="c-nav-icon__message-old"
        d="M16 10a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 14.286V4a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"
      />
      {/* Het onderste bericht (Lucide): schuift op naar boven */}
      <g className="c-nav-icon__message-moving">
        <path d="M20 9a2 2 0 0 1 2 2v10.286a.71.71 0 0 1-1.212.502l-2.202-2.202A2 2 0 0 0 17.172 19H10a2 2 0 0 1-2-2v-1" />
        {/* De hoek die achter het bovenste bericht zat */}
        <path
          className="c-nav-icon__message-corner"
          d="M8 16v-5a2 2 0 0 1 2-2h10"
        />
      </g>
      {/* Het nieuwe bericht: het onderste in spiegelbeeld, komt van onder */}
      <path
        className="c-nav-icon__message-new"
        d="M4 9a2 2 0 0 0-2 2v10.286a.71.71 0 0 0 1.212.502l2.202-2.202A2 2 0 0 1 6.828 19H14a2 2 0 0 0 2-2v-1"
      />
    </NavIcon>
  )
}
