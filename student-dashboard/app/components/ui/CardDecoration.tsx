import type { CSSProperties } from 'react'
import type { Decoration } from '~/lib/dashboard'
import './CardDecoration.css'

/**
 * Figma: 'Versiering'. Een laag achter de inhoud van een kaart: een kleur of
 * afbeelding langs één kant of over de hele kaart. Puur decoratief, dus
 * aria-hidden. De keuzes staan als data-attributen, CSS kiest de tokens.
 * Enkel de dekking (uit de data) en een eigen foto gaan via een variable.
 */
export function CardDecoration({ decoration }: { decoration: Decoration }) {
  if (decoration.kind === 'geen') return null

  const style = {
    '--c-card-decor-opacity': 1 - decoration.transparency / 100,
    ...(decoration.kind === 'afbeelding' &&
      decoration.image === 'eigen' &&
      decoration.customImage && {
        '--c-card-decor-image': `url("${decoration.customImage}")`,
      }),
  } as CSSProperties

  return (
    <div
      className="c-card-decor"
      aria-hidden="true"
      data-soort={decoration.kind}
      data-kleur={decoration.color}
      data-afbeelding={decoration.image}
      data-positie={decoration.position}
      style={style}
    />
  )
}
