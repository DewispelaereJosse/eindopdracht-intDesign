import { NavIcon } from './NavIcon'
import './SoundIcon.css'

const WAVE = 'M16 9a5 5 0 0 1 0 6'

/**
 * Voorlezen: bij hover gaan de twee geluidsgolven naar buiten en
 * verdwijnen, en van achteraan (bij de luidspreker) komen er al twee
 * nieuwe op hun plaats (Lucide 'volume-2').
 * Elke golf is dezelfde boog rond (12, 12), groter of kleiner geschaald.
 */
export function SoundIcon() {
  return (
    <NavIcon name="sound">
      <path d="M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z" />
      {/* De twee golven die je in rust ziet: gaan naar buiten */}
      <path className="c-nav-icon__wave c-nav-icon__wave--old-near" d={WAVE} />
      <path className="c-nav-icon__wave c-nav-icon__wave--old-far" d={WAVE} />
      {/* De twee nieuwe: wachten onzichtbaar bij de luidspreker */}
      <path className="c-nav-icon__wave c-nav-icon__wave--new-near" d={WAVE} />
      <path className="c-nav-icon__wave c-nav-icon__wave--new-far" d={WAVE} />
    </NavIcon>
  )
}
