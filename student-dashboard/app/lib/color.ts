// Controle van een eigen hoofdkleur (Figma: 'Kleurenschema').
// Rood, oranje, geel en groen zijn system colors (fout, let op, gelukt):
// die mogen geen hoofdkleur worden (→ Design checklist: Kleur).

const HEX = /^#?([0-9a-f]{6})$/i

/** "#736bed" → "#736BED", of null als het geen geldige kleurcode is */
export function normalizeHex(input: string) {
  const match = HEX.exec(input.trim())
  return match ? `#${match[1].toUpperCase()}` : null
}

/** Tint (0–360°) en verzadiging (0–1) van een kleurcode, via HSL */
function hueAndSaturation(hex: string) {
  const [r, g, b] = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16) / 255)
  const max = Math.max(r, g, b)
  const min = Math.min(r, g, b)
  const delta = max - min
  const lightness = (max + min) / 2
  if (delta === 0) return { hue: 0, saturation: 0 }

  const saturation = delta / (1 - Math.abs(2 * lightness - 1))
  let hue
  if (max === r) hue = ((g - b) / delta) % 6
  else if (max === g) hue = (b - r) / delta + 2
  else hue = (r - g) / delta + 4
  return { hue: (hue * 60 + 360) % 360, saturation }
}

/** Geeft een foutboodschap, of null als de kleur een hoofdkleur mag zijn */
export function checkBrandColor(input: string) {
  const hex = normalizeHex(input)
  if (!hex) return 'Geef een kleurcode zoals #736BED.'

  const { hue, saturation } = hueAndSaturation(hex)
  if (saturation < 0.25) {
    return 'Deze kleur is bijna grijs. Kies een fellere kleur.'
  }
  // 345–170°: rood, oranje, geel en groen
  if (hue >= 345 || hue < 170) {
    return 'Rood, groen, oranje en geel kan je niet kiezen: die betekenen fout, gelukt en let op.'
  }
  return null
}
