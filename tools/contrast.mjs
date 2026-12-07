// Contrastcheck volgens de WCAG 2.x-formule, zonder dependencies.
// Gebruik: node tools/contrast.mjs
// Leest tokens/tokens.json, controleert elk tekst- en UI-paar in Light en Dark
// en schrijft het resultaat naar tokens/contrast.md.
import { readFileSync, writeFileSync } from 'node:fs';

const root = new URL('../', import.meta.url);
const { base, tokens, hoofdkleur } = JSON.parse(readFileSync(new URL('tokens/tokens.json', root), 'utf8'));
// brand/* hangt af van de gekozen hoofdkleur (laag 'Hoofdkleur'); elke kleur wordt apart gecontroleerd.
let scale = 'paars';

// Relatieve luminantie (WCAG): sRGB-kanaal linear maken, dan wegen.
function luminance(hex) {
  const [r, g, b] = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16) / 255)
    .map(c => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
// Contrast = (L lichtste + 0.05) / (L donkerste + 0.05)
function contrast(a, b) {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}
function resolve(token, mode) {
  const t = tokens[token];
  if (!t) throw new Error(`Onbekend token: ${token}`);
  const ref = t[mode].startsWith('brand/') ? t[mode].replace('brand/', `${scale}/`) : t[mode];
  const hex = base[ref];
  if (!hex) throw new Error(`Onbekend base token: ${ref} (in ${token})`);
  return { ref, hex };
}

// [voorgrond, achtergrond, vereiste, soort]
// 4.5 = leestekst · 3 = UI-elementen, iconen, grafieken (les Design checklist)
const pairs = [
  ['color/text/default', 'color/background/page', 4.5, 'tekst'],
  ['color/text/default', 'color/background/surface', 4.5, 'tekst'],
  ['color/text/default', 'color/background/sunken', 4.5, 'tekst'],
  ['color/text/subtle', 'color/background/page', 4.5, 'meta tekst'],
  ['color/text/subtle', 'color/background/surface', 4.5, 'meta tekst'],
  ['color/text/subtle', 'color/background/sunken', 4.5, 'meta tekst'],
  ['color/text/brand', 'color/background/surface', 4.5, 'link'],
  ['color/text/brand', 'color/background/page', 4.5, 'link'],
  ['color/text/brand', 'color/background/brand/subtle', 4.5, 'actief nav-item'],
  ['color/text/inverse', 'color/background/brand/default', 4.5, 'knoptekst'],
  ['color/text/inverse', 'color/background/brand/hovered', 4.5, 'knoptekst hover'],
  ['color/text/inverse', 'color/background/brand/pressed', 4.5, 'knoptekst pressed'],
  ['color/text/inverse', 'color/background/danger/default', 4.5, 'danger-knop'],
  ['color/text/inverse', 'color/background/danger/hovered', 4.5, 'danger-knop hover'],
  ['color/text/danger', 'color/background/surface', 4.5, 'status'],
  ['color/text/danger', 'color/background/danger/subtle', 4.5, 'badge'],
  ['color/text/success', 'color/background/surface', 4.5, 'status'],
  ['color/text/success', 'color/background/success/subtle', 4.5, 'badge'],
  ['color/text/warning', 'color/background/surface', 4.5, 'status'],
  ['color/text/warning', 'color/background/warning/subtle', 4.5, 'badge'],
  ['color/text/inverse', 'color/background/unread', 4.5, 'teller ongelezen'],
  ['color/background/unread', 'color/background/surface', 3, 'bolletje ongelezen'],
  ['color/background/unread', 'color/background/sunken', 3, 'bolletje op hover'],
  ['color/icon/default', 'color/background/surface', 3, 'icoon'],
  ['color/icon/brand', 'color/background/surface', 3, 'icoon'],
  ['color/icon/brand', 'color/background/brand/subtle', 3, 'icoon actief'],
  ['color/border/input', 'color/background/surface', 3, 'UI-rand'],
  ['color/border/focused', 'color/background/surface', 3, 'focus ring'],
  ['color/border/focused', 'color/background/page', 3, 'focus ring'],
  ['color/border/brand', 'color/background/surface', 3, 'indicator'],
  ['color/background/brand/default', 'color/background/surface', 3, 'knopvorm'],
  ['color/chart/accent', 'color/background/surface', 3, 'grafiek'],
  ['color/chart/context', 'color/background/surface', 3, 'grafiek'],
  ['color/chart/accent', 'color/chart/comparison', 3, 'grafiek: jij vs klas'],
  ['color/chart/comparison', 'color/background/surface', 3, 'grafiek: klas vs kaart'],
];

const fmt = n => n.toFixed(2).replace('.', ',');
let fails = 0;
const lines = [
  '# Contrastcheck',
  '',
  'Gegenereerd met `node tools/contrast.mjs` uit `tokens/tokens.json`. Formule: WCAG 2.x relatieve luminantie.',
  'Vereiste: 4,5 voor tekst, 3 voor UI-elementen, iconen en grafieken (les Design checklist).',
  '',
];
for (const [kleur, { scale: s }] of Object.entries(hoofdkleur.modes)) for (const mode of ['light', 'dark']) {
  scale = s;
  lines.push(`## ${kleur} · ${mode === 'light' ? 'Light' : 'Dark'}`, '', '| Voorgrond | Achtergrond | Soort | Ratio | Vereist | |', '|---|---|---|---|---|---|');
  for (const [fg, bg, req, kind] of pairs) {
    const f = resolve(fg, mode), b = resolve(bg, mode);
    const ratio = contrast(f.hex, b.hex);
    const ok = ratio >= req;
    if (!ok) fails++;
    lines.push(`| \`${fg}\` (${f.ref}) | \`${bg}\` (${b.ref}) | ${kind} | ${fmt(ratio)} | ${fmt(req)} | ${ok ? '✓' : '✗'} |`);
  }
  lines.push('');
}
lines.push(fails ? `**${fails} paar(en) halen de eis niet.**` : '**Alle paren halen de eis in beide thema\'s.**', '');

writeFileSync(new URL('tokens/contrast.md', root), lines.join('\n'));
console.log(lines.join('\n'));
process.exitCode = fails ? 1 : 0;
