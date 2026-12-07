import { ViewTransition, type ReactNode } from 'react'
import { FocusHeading } from './FocusHeading'
import { ReadAloudButton } from './ReadAloudButton'
import './PageHeader.css'

interface PageHeaderProps {
  /** Kleine regel boven de titel, bv. "Goedemorgen, Noor" */
  eyebrow?: ReactNode
  title: string
  icon?: ReactNode
  /** De knoppen van de pagina. null = (even) geen knoppen, maar de plek
      blijft: zo kan wat er stond nog uitvervagen (een <ViewTransition>
      animeert enkel als ze zelf verdwijnt, niet samen met haar div). */
  actions?: ReactNode
  /** Gsm: de knoppen op de rij van de titel, links van Voorlezen (in
      plaats van een eigen rij eronder). Enkel voor een icoonknop: tekst
      past er niet. */
  actionsBesideTitle?: boolean
  /** Terug (bv. naar de lijst): links op een eigen rij, Voorlezen rechts */
  back?: ReactNode
}

/**
 * Figma: frame 'Header'. Op elke pagina de knop Voorlezen (de hele pagina)
 * en de eigen knoppen van de pagina. Waar alles staat, beslist een grid
 * (PageHeader.css): groot scherm rechts naast de titels, gsm Voorlezen
 * rechts naast de titel en de knoppen eronder.
 * De DOM-volgorde = wat je ziet (titel, terug, Voorlezen, knoppen): zo
 * klopt ook de Tab-volgorde (→ les Accessibility). Staan de knoppen op gsm
 * links van Voorlezen (actionsBesideTitle), dan volgt de Tab-volgorde de
 * rijen van het grid (reading-flow, PageHeader.css).
 * Verandert de knop ernaast van breedte (Start: 'Kaarten aanpassen' wordt
 * 'Klaar', type 'aanpas-modus'), dan schuift Voorlezen mee in plaats van
 * te verspringen.
 */
export function PageHeader({
  eyebrow,
  title,
  icon,
  actions,
  actionsBesideTitle = false,
  back,
}: PageHeaderProps) {
  return (
    <div
      className="c-page-header"
      data-knoppen={actionsBesideTitle ? 'naast-titel' : undefined}
    >
      {eyebrow && (
        <p className="c-page-header__eyebrow text-body-16 text-subtle">
          {eyebrow}
        </p>
      )}
      {/* Wordt de regel erboven hoger of lager (Start op gsm: de uitleg
          van de aanpasmodus is 2 regels), dan schuift de titel zacht mee,
          pas als de oude tekst weg is. Anders sprong hij er meteen
          doorheen (global.css: titel-schuif). */}
      <ViewTransition
        default="none"
        update={{ 'aanpas-modus': 'titel-schuif', default: 'none' }}
      >
        <div className="c-page-header__title">
          {icon}
          <FocusHeading className="c-page-header__h1">{title}</FocusHeading>
        </div>
      </ViewTransition>
      {back && <div className="c-page-header__back">{back}</div>}
      <ViewTransition
        default="none"
        update={{ 'aanpas-modus': 'knop-schuif', default: 'none' }}
      >
        <div className="c-page-header__read">
          <ReadAloudButton scope="main" label="Lees deze pagina voor" />
        </div>
      </ViewTransition>
      {actions !== undefined && (
        <div className="c-page-header__actions">{actions}</div>
      )}
    </div>
  )
}
