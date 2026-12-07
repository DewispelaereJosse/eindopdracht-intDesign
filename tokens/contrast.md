# Contrastcheck

Gegenereerd met `node tools/contrast.mjs` uit `tokens/tokens.json`. Formule: WCAG 2.x relatieve luminantie.
Vereiste: 4,5 voor tekst, 3 voor UI-elementen, iconen en grafieken (les Design checklist).

## Paars · Light

| Voorgrond | Achtergrond | Soort | Ratio | Vereist | |
|---|---|---|---|---|---|
| `color/text/default` (gray/900) | `color/background/page` (gray/50) | tekst | 15,88 | 4,50 | ✓ |
| `color/text/default` (gray/900) | `color/background/surface` (gray/0) | tekst | 16,92 | 4,50 | ✓ |
| `color/text/default` (gray/900) | `color/background/sunken` (gray/100) | tekst | 14,92 | 4,50 | ✓ |
| `color/text/subtle` (gray/600) | `color/background/page` (gray/50) | meta tekst | 5,64 | 4,50 | ✓ |
| `color/text/subtle` (gray/600) | `color/background/surface` (gray/0) | meta tekst | 6,01 | 4,50 | ✓ |
| `color/text/subtle` (gray/600) | `color/background/sunken` (gray/100) | meta tekst | 5,30 | 4,50 | ✓ |
| `color/text/brand` (paars/600) | `color/background/surface` (gray/0) | link | 6,64 | 4,50 | ✓ |
| `color/text/brand` (paars/600) | `color/background/page` (gray/50) | link | 6,23 | 4,50 | ✓ |
| `color/text/brand` (paars/600) | `color/background/brand/subtle` (paars/100) | actief nav-item | 5,75 | 4,50 | ✓ |
| `color/text/inverse` (gray/0) | `color/background/brand/default` (paars/600) | knoptekst | 6,64 | 4,50 | ✓ |
| `color/text/inverse` (gray/0) | `color/background/brand/hovered` (paars/700) | knoptekst hover | 9,47 | 4,50 | ✓ |
| `color/text/inverse` (gray/0) | `color/background/brand/pressed` (paars/800) | knoptekst pressed | 12,87 | 4,50 | ✓ |
| `color/text/inverse` (gray/0) | `color/background/danger/default` (red/700) | danger-knop | 7,82 | 4,50 | ✓ |
| `color/text/inverse` (gray/0) | `color/background/danger/hovered` (red/900) | danger-knop hover | 14,83 | 4,50 | ✓ |
| `color/text/danger` (red/700) | `color/background/surface` (gray/0) | status | 7,82 | 4,50 | ✓ |
| `color/text/danger` (red/700) | `color/background/danger/subtle` (red/100) | badge | 6,87 | 4,50 | ✓ |
| `color/text/success` (green/700) | `color/background/surface` (gray/0) | status | 5,43 | 4,50 | ✓ |
| `color/text/success` (green/700) | `color/background/success/subtle` (green/100) | badge | 5,20 | 4,50 | ✓ |
| `color/text/warning` (orange/700) | `color/background/surface` (gray/0) | status | 6,32 | 4,50 | ✓ |
| `color/text/warning` (orange/700) | `color/background/warning/subtle` (orange/100) | badge | 5,87 | 4,50 | ✓ |
| `color/text/inverse` (gray/0) | `color/background/unread` (red/700) | teller ongelezen | 7,82 | 4,50 | ✓ |
| `color/background/unread` (red/700) | `color/background/surface` (gray/0) | bolletje ongelezen | 7,82 | 3,00 | ✓ |
| `color/background/unread` (red/700) | `color/background/sunken` (gray/100) | bolletje op hover | 6,90 | 3,00 | ✓ |
| `color/icon/default` (gray/700) | `color/background/surface` (gray/0) | icoon | 9,27 | 3,00 | ✓ |
| `color/icon/brand` (paars/500) | `color/background/surface` (gray/0) | icoon | 4,15 | 3,00 | ✓ |
| `color/icon/brand` (paars/500) | `color/background/brand/subtle` (paars/100) | icoon actief | 3,60 | 3,00 | ✓ |
| `color/border/input` (gray/500) | `color/background/surface` (gray/0) | UI-rand | 4,05 | 3,00 | ✓ |
| `color/border/focused` (paars/500) | `color/background/surface` (gray/0) | focus ring | 4,15 | 3,00 | ✓ |
| `color/border/focused` (paars/500) | `color/background/page` (gray/50) | focus ring | 3,90 | 3,00 | ✓ |
| `color/border/brand` (paars/500) | `color/background/surface` (gray/0) | indicator | 4,15 | 3,00 | ✓ |
| `color/background/brand/default` (paars/600) | `color/background/surface` (gray/0) | knopvorm | 6,64 | 3,00 | ✓ |
| `color/chart/accent` (paars/600) | `color/background/surface` (gray/0) | grafiek | 6,64 | 3,00 | ✓ |
| `color/chart/context` (gray/500) | `color/background/surface` (gray/0) | grafiek | 4,05 | 3,00 | ✓ |
| `color/chart/accent` (paars/600) | `color/chart/comparison` (paars/300) | grafiek: jij vs klas | 3,38 | 3,00 | ✓ |
| `color/chart/comparison` (paars/300) | `color/background/surface` (gray/0) | grafiek: klas vs kaart | 1,97 | 3,00 | ✗ |

## Paars · Dark

| Voorgrond | Achtergrond | Soort | Ratio | Vereist | |
|---|---|---|---|---|---|
| `color/text/default` (gray/50) | `color/background/page` (gray/950) | tekst | 17,65 | 4,50 | ✓ |
| `color/text/default` (gray/50) | `color/background/surface` (gray/900) | tekst | 15,88 | 4,50 | ✓ |
| `color/text/default` (gray/50) | `color/background/sunken` (gray/800) | tekst | 12,92 | 4,50 | ✓ |
| `color/text/subtle` (gray/400) | `color/background/page` (gray/950) | meta tekst | 7,38 | 4,50 | ✓ |
| `color/text/subtle` (gray/400) | `color/background/surface` (gray/900) | meta tekst | 6,64 | 4,50 | ✓ |
| `color/text/subtle` (gray/400) | `color/background/sunken` (gray/800) | meta tekst | 5,40 | 4,50 | ✓ |
| `color/text/brand` (paars/300) | `color/background/surface` (gray/900) | link | 8,61 | 4,50 | ✓ |
| `color/text/brand` (paars/300) | `color/background/page` (gray/950) | link | 9,57 | 4,50 | ✓ |
| `color/text/brand` (paars/300) | `color/background/brand/subtle` (paars/900) | actief nav-item | 8,24 | 4,50 | ✓ |
| `color/text/inverse` (gray/950) | `color/background/brand/default` (paars/400) | knoptekst | 6,64 | 4,50 | ✓ |
| `color/text/inverse` (gray/950) | `color/background/brand/hovered` (paars/300) | knoptekst hover | 9,57 | 4,50 | ✓ |
| `color/text/inverse` (gray/950) | `color/background/brand/pressed` (paars/200) | knoptekst pressed | 13,45 | 4,50 | ✓ |
| `color/text/inverse` (gray/950) | `color/background/danger/default` (red/300) | danger-knop | 9,25 | 4,50 | ✓ |
| `color/text/inverse` (gray/950) | `color/background/danger/hovered` (red/100) | danger-knop hover | 16,53 | 4,50 | ✓ |
| `color/text/danger` (red/300) | `color/background/surface` (gray/900) | status | 8,32 | 4,50 | ✓ |
| `color/text/danger` (red/300) | `color/background/danger/subtle` (red/900) | badge | 7,30 | 4,50 | ✓ |
| `color/text/success` (green/300) | `color/background/surface` (gray/900) | status | 12,92 | 4,50 | ✓ |
| `color/text/success` (green/300) | `color/background/success/subtle` (green/900) | badge | 8,80 | 4,50 | ✓ |
| `color/text/warning` (orange/300) | `color/background/surface` (gray/900) | status | 11,09 | 4,50 | ✓ |
| `color/text/warning` (orange/300) | `color/background/warning/subtle` (orange/900) | badge | 8,04 | 4,50 | ✓ |
| `color/text/inverse` (gray/950) | `color/background/unread` (red/300) | teller ongelezen | 9,25 | 4,50 | ✓ |
| `color/background/unread` (red/300) | `color/background/surface` (gray/900) | bolletje ongelezen | 8,32 | 3,00 | ✓ |
| `color/background/unread` (red/300) | `color/background/sunken` (gray/800) | bolletje op hover | 6,77 | 3,00 | ✓ |
| `color/icon/default` (gray/300) | `color/background/surface` (gray/900) | icoon | 10,34 | 3,00 | ✓ |
| `color/icon/brand` (paars/400) | `color/background/surface` (gray/900) | icoon | 5,97 | 3,00 | ✓ |
| `color/icon/brand` (paars/400) | `color/background/brand/subtle` (paars/900) | icoon actief | 5,72 | 3,00 | ✓ |
| `color/border/input` (gray/500) | `color/background/surface` (gray/900) | UI-rand | 4,18 | 3,00 | ✓ |
| `color/border/focused` (paars/400) | `color/background/surface` (gray/900) | focus ring | 5,97 | 3,00 | ✓ |
| `color/border/focused` (paars/400) | `color/background/page` (gray/950) | focus ring | 6,64 | 3,00 | ✓ |
| `color/border/brand` (paars/400) | `color/background/surface` (gray/900) | indicator | 5,97 | 3,00 | ✓ |
| `color/background/brand/default` (paars/400) | `color/background/surface` (gray/900) | knopvorm | 5,97 | 3,00 | ✓ |
| `color/chart/accent` (paars/400) | `color/background/surface` (gray/900) | grafiek | 5,97 | 3,00 | ✓ |
| `color/chart/context` (gray/500) | `color/background/surface` (gray/900) | grafiek | 4,18 | 3,00 | ✓ |
| `color/chart/accent` (paars/400) | `color/chart/comparison` (paars/700) | grafiek: jij vs klas | 3,34 | 3,00 | ✓ |
| `color/chart/comparison` (paars/700) | `color/background/surface` (gray/900) | grafiek: klas vs kaart | 1,79 | 3,00 | ✗ |

## Blauw · Light

| Voorgrond | Achtergrond | Soort | Ratio | Vereist | |
|---|---|---|---|---|---|
| `color/text/default` (gray/900) | `color/background/page` (gray/50) | tekst | 15,88 | 4,50 | ✓ |
| `color/text/default` (gray/900) | `color/background/surface` (gray/0) | tekst | 16,92 | 4,50 | ✓ |
| `color/text/default` (gray/900) | `color/background/sunken` (gray/100) | tekst | 14,92 | 4,50 | ✓ |
| `color/text/subtle` (gray/600) | `color/background/page` (gray/50) | meta tekst | 5,64 | 4,50 | ✓ |
| `color/text/subtle` (gray/600) | `color/background/surface` (gray/0) | meta tekst | 6,01 | 4,50 | ✓ |
| `color/text/subtle` (gray/600) | `color/background/sunken` (gray/100) | meta tekst | 5,30 | 4,50 | ✓ |
| `color/text/brand` (blauw/600) | `color/background/surface` (gray/0) | link | 6,57 | 4,50 | ✓ |
| `color/text/brand` (blauw/600) | `color/background/page` (gray/50) | link | 6,17 | 4,50 | ✓ |
| `color/text/brand` (blauw/600) | `color/background/brand/subtle` (blauw/100) | actief nav-item | 5,66 | 4,50 | ✓ |
| `color/text/inverse` (gray/0) | `color/background/brand/default` (blauw/600) | knoptekst | 6,57 | 4,50 | ✓ |
| `color/text/inverse` (gray/0) | `color/background/brand/hovered` (blauw/700) | knoptekst hover | 9,48 | 4,50 | ✓ |
| `color/text/inverse` (gray/0) | `color/background/brand/pressed` (blauw/800) | knoptekst pressed | 12,85 | 4,50 | ✓ |
| `color/text/inverse` (gray/0) | `color/background/danger/default` (red/700) | danger-knop | 7,82 | 4,50 | ✓ |
| `color/text/inverse` (gray/0) | `color/background/danger/hovered` (red/900) | danger-knop hover | 14,83 | 4,50 | ✓ |
| `color/text/danger` (red/700) | `color/background/surface` (gray/0) | status | 7,82 | 4,50 | ✓ |
| `color/text/danger` (red/700) | `color/background/danger/subtle` (red/100) | badge | 6,87 | 4,50 | ✓ |
| `color/text/success` (green/700) | `color/background/surface` (gray/0) | status | 5,43 | 4,50 | ✓ |
| `color/text/success` (green/700) | `color/background/success/subtle` (green/100) | badge | 5,20 | 4,50 | ✓ |
| `color/text/warning` (orange/700) | `color/background/surface` (gray/0) | status | 6,32 | 4,50 | ✓ |
| `color/text/warning` (orange/700) | `color/background/warning/subtle` (orange/100) | badge | 5,87 | 4,50 | ✓ |
| `color/text/inverse` (gray/0) | `color/background/unread` (red/700) | teller ongelezen | 7,82 | 4,50 | ✓ |
| `color/background/unread` (red/700) | `color/background/surface` (gray/0) | bolletje ongelezen | 7,82 | 3,00 | ✓ |
| `color/background/unread` (red/700) | `color/background/sunken` (gray/100) | bolletje op hover | 6,90 | 3,00 | ✓ |
| `color/icon/default` (gray/700) | `color/background/surface` (gray/0) | icoon | 9,27 | 3,00 | ✓ |
| `color/icon/brand` (blauw/500) | `color/background/surface` (gray/0) | icoon | 4,18 | 3,00 | ✓ |
| `color/icon/brand` (blauw/500) | `color/background/brand/subtle` (blauw/100) | icoon actief | 3,60 | 3,00 | ✓ |
| `color/border/input` (gray/500) | `color/background/surface` (gray/0) | UI-rand | 4,05 | 3,00 | ✓ |
| `color/border/focused` (blauw/500) | `color/background/surface` (gray/0) | focus ring | 4,18 | 3,00 | ✓ |
| `color/border/focused` (blauw/500) | `color/background/page` (gray/50) | focus ring | 3,92 | 3,00 | ✓ |
| `color/border/brand` (blauw/500) | `color/background/surface` (gray/0) | indicator | 4,18 | 3,00 | ✓ |
| `color/background/brand/default` (blauw/600) | `color/background/surface` (gray/0) | knopvorm | 6,57 | 3,00 | ✓ |
| `color/chart/accent` (blauw/600) | `color/background/surface` (gray/0) | grafiek | 6,57 | 3,00 | ✓ |
| `color/chart/context` (gray/500) | `color/background/surface` (gray/0) | grafiek | 4,05 | 3,00 | ✓ |
| `color/chart/accent` (blauw/600) | `color/chart/comparison` (blauw/300) | grafiek: jij vs klas | 3,35 | 3,00 | ✓ |
| `color/chart/comparison` (blauw/300) | `color/background/surface` (gray/0) | grafiek: klas vs kaart | 1,96 | 3,00 | ✗ |

## Blauw · Dark

| Voorgrond | Achtergrond | Soort | Ratio | Vereist | |
|---|---|---|---|---|---|
| `color/text/default` (gray/50) | `color/background/page` (gray/950) | tekst | 17,65 | 4,50 | ✓ |
| `color/text/default` (gray/50) | `color/background/surface` (gray/900) | tekst | 15,88 | 4,50 | ✓ |
| `color/text/default` (gray/50) | `color/background/sunken` (gray/800) | tekst | 12,92 | 4,50 | ✓ |
| `color/text/subtle` (gray/400) | `color/background/page` (gray/950) | meta tekst | 7,38 | 4,50 | ✓ |
| `color/text/subtle` (gray/400) | `color/background/surface` (gray/900) | meta tekst | 6,64 | 4,50 | ✓ |
| `color/text/subtle` (gray/400) | `color/background/sunken` (gray/800) | meta tekst | 5,40 | 4,50 | ✓ |
| `color/text/brand` (blauw/300) | `color/background/surface` (gray/900) | link | 8,62 | 4,50 | ✓ |
| `color/text/brand` (blauw/300) | `color/background/page` (gray/950) | link | 9,58 | 4,50 | ✓ |
| `color/text/brand` (blauw/300) | `color/background/brand/subtle` (blauw/900) | actief nav-item | 8,26 | 4,50 | ✓ |
| `color/text/inverse` (gray/950) | `color/background/brand/default` (blauw/400) | knoptekst | 6,63 | 4,50 | ✓ |
| `color/text/inverse` (gray/950) | `color/background/brand/hovered` (blauw/300) | knoptekst hover | 9,58 | 4,50 | ✓ |
| `color/text/inverse` (gray/950) | `color/background/brand/pressed` (blauw/200) | knoptekst pressed | 13,41 | 4,50 | ✓ |
| `color/text/inverse` (gray/950) | `color/background/danger/default` (red/300) | danger-knop | 9,25 | 4,50 | ✓ |
| `color/text/inverse` (gray/950) | `color/background/danger/hovered` (red/100) | danger-knop hover | 16,53 | 4,50 | ✓ |
| `color/text/danger` (red/300) | `color/background/surface` (gray/900) | status | 8,32 | 4,50 | ✓ |
| `color/text/danger` (red/300) | `color/background/danger/subtle` (red/900) | badge | 7,30 | 4,50 | ✓ |
| `color/text/success` (green/300) | `color/background/surface` (gray/900) | status | 12,92 | 4,50 | ✓ |
| `color/text/success` (green/300) | `color/background/success/subtle` (green/900) | badge | 8,80 | 4,50 | ✓ |
| `color/text/warning` (orange/300) | `color/background/surface` (gray/900) | status | 11,09 | 4,50 | ✓ |
| `color/text/warning` (orange/300) | `color/background/warning/subtle` (orange/900) | badge | 8,04 | 4,50 | ✓ |
| `color/text/inverse` (gray/950) | `color/background/unread` (red/300) | teller ongelezen | 9,25 | 4,50 | ✓ |
| `color/background/unread` (red/300) | `color/background/surface` (gray/900) | bolletje ongelezen | 8,32 | 3,00 | ✓ |
| `color/background/unread` (red/300) | `color/background/sunken` (gray/800) | bolletje op hover | 6,77 | 3,00 | ✓ |
| `color/icon/default` (gray/300) | `color/background/surface` (gray/900) | icoon | 10,34 | 3,00 | ✓ |
| `color/icon/brand` (blauw/400) | `color/background/surface` (gray/900) | icoon | 5,97 | 3,00 | ✓ |
| `color/icon/brand` (blauw/400) | `color/background/brand/subtle` (blauw/900) | icoon actief | 5,72 | 3,00 | ✓ |
| `color/border/input` (gray/500) | `color/background/surface` (gray/900) | UI-rand | 4,18 | 3,00 | ✓ |
| `color/border/focused` (blauw/400) | `color/background/surface` (gray/900) | focus ring | 5,97 | 3,00 | ✓ |
| `color/border/focused` (blauw/400) | `color/background/page` (gray/950) | focus ring | 6,63 | 3,00 | ✓ |
| `color/border/brand` (blauw/400) | `color/background/surface` (gray/900) | indicator | 5,97 | 3,00 | ✓ |
| `color/background/brand/default` (blauw/400) | `color/background/surface` (gray/900) | knopvorm | 5,97 | 3,00 | ✓ |
| `color/chart/accent` (blauw/400) | `color/background/surface` (gray/900) | grafiek | 5,97 | 3,00 | ✓ |
| `color/chart/context` (gray/500) | `color/background/surface` (gray/900) | grafiek | 4,18 | 3,00 | ✓ |
| `color/chart/accent` (blauw/400) | `color/chart/comparison` (blauw/700) | grafiek: jij vs klas | 3,34 | 3,00 | ✓ |
| `color/chart/comparison` (blauw/700) | `color/background/surface` (gray/900) | grafiek: klas vs kaart | 1,79 | 3,00 | ✗ |

## Turquoise · Light

| Voorgrond | Achtergrond | Soort | Ratio | Vereist | |
|---|---|---|---|---|---|
| `color/text/default` (gray/900) | `color/background/page` (gray/50) | tekst | 15,88 | 4,50 | ✓ |
| `color/text/default` (gray/900) | `color/background/surface` (gray/0) | tekst | 16,92 | 4,50 | ✓ |
| `color/text/default` (gray/900) | `color/background/sunken` (gray/100) | tekst | 14,92 | 4,50 | ✓ |
| `color/text/subtle` (gray/600) | `color/background/page` (gray/50) | meta tekst | 5,64 | 4,50 | ✓ |
| `color/text/subtle` (gray/600) | `color/background/surface` (gray/0) | meta tekst | 6,01 | 4,50 | ✓ |
| `color/text/subtle` (gray/600) | `color/background/sunken` (gray/100) | meta tekst | 5,30 | 4,50 | ✓ |
| `color/text/brand` (turquoise/600) | `color/background/surface` (gray/0) | link | 6,67 | 4,50 | ✓ |
| `color/text/brand` (turquoise/600) | `color/background/page` (gray/50) | link | 6,26 | 4,50 | ✓ |
| `color/text/brand` (turquoise/600) | `color/background/brand/subtle` (turquoise/100) | actief nav-item | 5,78 | 4,50 | ✓ |
| `color/text/inverse` (gray/0) | `color/background/brand/default` (turquoise/600) | knoptekst | 6,67 | 4,50 | ✓ |
| `color/text/inverse` (gray/0) | `color/background/brand/hovered` (turquoise/700) | knoptekst hover | 9,54 | 4,50 | ✓ |
| `color/text/inverse` (gray/0) | `color/background/brand/pressed` (turquoise/800) | knoptekst pressed | 12,83 | 4,50 | ✓ |
| `color/text/inverse` (gray/0) | `color/background/danger/default` (red/700) | danger-knop | 7,82 | 4,50 | ✓ |
| `color/text/inverse` (gray/0) | `color/background/danger/hovered` (red/900) | danger-knop hover | 14,83 | 4,50 | ✓ |
| `color/text/danger` (red/700) | `color/background/surface` (gray/0) | status | 7,82 | 4,50 | ✓ |
| `color/text/danger` (red/700) | `color/background/danger/subtle` (red/100) | badge | 6,87 | 4,50 | ✓ |
| `color/text/success` (green/700) | `color/background/surface` (gray/0) | status | 5,43 | 4,50 | ✓ |
| `color/text/success` (green/700) | `color/background/success/subtle` (green/100) | badge | 5,20 | 4,50 | ✓ |
| `color/text/warning` (orange/700) | `color/background/surface` (gray/0) | status | 6,32 | 4,50 | ✓ |
| `color/text/warning` (orange/700) | `color/background/warning/subtle` (orange/100) | badge | 5,87 | 4,50 | ✓ |
| `color/text/inverse` (gray/0) | `color/background/unread` (red/700) | teller ongelezen | 7,82 | 4,50 | ✓ |
| `color/background/unread` (red/700) | `color/background/surface` (gray/0) | bolletje ongelezen | 7,82 | 3,00 | ✓ |
| `color/background/unread` (red/700) | `color/background/sunken` (gray/100) | bolletje op hover | 6,90 | 3,00 | ✓ |
| `color/icon/default` (gray/700) | `color/background/surface` (gray/0) | icoon | 9,27 | 3,00 | ✓ |
| `color/icon/brand` (turquoise/500) | `color/background/surface` (gray/0) | icoon | 4,17 | 3,00 | ✓ |
| `color/icon/brand` (turquoise/500) | `color/background/brand/subtle` (turquoise/100) | icoon actief | 3,61 | 3,00 | ✓ |
| `color/border/input` (gray/500) | `color/background/surface` (gray/0) | UI-rand | 4,05 | 3,00 | ✓ |
| `color/border/focused` (turquoise/500) | `color/background/surface` (gray/0) | focus ring | 4,17 | 3,00 | ✓ |
| `color/border/focused` (turquoise/500) | `color/background/page` (gray/50) | focus ring | 3,91 | 3,00 | ✓ |
| `color/border/brand` (turquoise/500) | `color/background/surface` (gray/0) | indicator | 4,17 | 3,00 | ✓ |
| `color/background/brand/default` (turquoise/600) | `color/background/surface` (gray/0) | knopvorm | 6,67 | 3,00 | ✓ |
| `color/chart/accent` (turquoise/600) | `color/background/surface` (gray/0) | grafiek | 6,67 | 3,00 | ✓ |
| `color/chart/context` (gray/500) | `color/background/surface` (gray/0) | grafiek | 4,05 | 3,00 | ✓ |
| `color/chart/accent` (turquoise/600) | `color/chart/comparison` (turquoise/300) | grafiek: jij vs klas | 3,38 | 3,00 | ✓ |
| `color/chart/comparison` (turquoise/300) | `color/background/surface` (gray/0) | grafiek: klas vs kaart | 1,97 | 3,00 | ✗ |

## Turquoise · Dark

| Voorgrond | Achtergrond | Soort | Ratio | Vereist | |
|---|---|---|---|---|---|
| `color/text/default` (gray/50) | `color/background/page` (gray/950) | tekst | 17,65 | 4,50 | ✓ |
| `color/text/default` (gray/50) | `color/background/surface` (gray/900) | tekst | 15,88 | 4,50 | ✓ |
| `color/text/default` (gray/50) | `color/background/sunken` (gray/800) | tekst | 12,92 | 4,50 | ✓ |
| `color/text/subtle` (gray/400) | `color/background/page` (gray/950) | meta tekst | 7,38 | 4,50 | ✓ |
| `color/text/subtle` (gray/400) | `color/background/surface` (gray/900) | meta tekst | 6,64 | 4,50 | ✓ |
| `color/text/subtle` (gray/400) | `color/background/sunken` (gray/800) | meta tekst | 5,40 | 4,50 | ✓ |
| `color/text/brand` (turquoise/300) | `color/background/surface` (gray/900) | link | 8,58 | 4,50 | ✓ |
| `color/text/brand` (turquoise/300) | `color/background/page` (gray/950) | link | 9,54 | 4,50 | ✓ |
| `color/text/brand` (turquoise/300) | `color/background/brand/subtle` (turquoise/900) | actief nav-item | 8,28 | 4,50 | ✓ |
| `color/text/inverse` (gray/950) | `color/background/brand/default` (turquoise/400) | knoptekst | 6,70 | 4,50 | ✓ |
| `color/text/inverse` (gray/950) | `color/background/brand/hovered` (turquoise/300) | knoptekst hover | 9,54 | 4,50 | ✓ |
| `color/text/inverse` (gray/950) | `color/background/brand/pressed` (turquoise/200) | knoptekst pressed | 13,45 | 4,50 | ✓ |
| `color/text/inverse` (gray/950) | `color/background/danger/default` (red/300) | danger-knop | 9,25 | 4,50 | ✓ |
| `color/text/inverse` (gray/950) | `color/background/danger/hovered` (red/100) | danger-knop hover | 16,53 | 4,50 | ✓ |
| `color/text/danger` (red/300) | `color/background/surface` (gray/900) | status | 8,32 | 4,50 | ✓ |
| `color/text/danger` (red/300) | `color/background/danger/subtle` (red/900) | badge | 7,30 | 4,50 | ✓ |
| `color/text/success` (green/300) | `color/background/surface` (gray/900) | status | 12,92 | 4,50 | ✓ |
| `color/text/success` (green/300) | `color/background/success/subtle` (green/900) | badge | 8,80 | 4,50 | ✓ |
| `color/text/warning` (orange/300) | `color/background/surface` (gray/900) | status | 11,09 | 4,50 | ✓ |
| `color/text/warning` (orange/300) | `color/background/warning/subtle` (orange/900) | badge | 8,04 | 4,50 | ✓ |
| `color/text/inverse` (gray/950) | `color/background/unread` (red/300) | teller ongelezen | 9,25 | 4,50 | ✓ |
| `color/background/unread` (red/300) | `color/background/surface` (gray/900) | bolletje ongelezen | 8,32 | 3,00 | ✓ |
| `color/background/unread` (red/300) | `color/background/sunken` (gray/800) | bolletje op hover | 6,77 | 3,00 | ✓ |
| `color/icon/default` (gray/300) | `color/background/surface` (gray/900) | icoon | 10,34 | 3,00 | ✓ |
| `color/icon/brand` (turquoise/400) | `color/background/surface` (gray/900) | icoon | 6,03 | 3,00 | ✓ |
| `color/icon/brand` (turquoise/400) | `color/background/brand/subtle` (turquoise/900) | icoon actief | 5,82 | 3,00 | ✓ |
| `color/border/input` (gray/500) | `color/background/surface` (gray/900) | UI-rand | 4,18 | 3,00 | ✓ |
| `color/border/focused` (turquoise/400) | `color/background/surface` (gray/900) | focus ring | 6,03 | 3,00 | ✓ |
| `color/border/focused` (turquoise/400) | `color/background/page` (gray/950) | focus ring | 6,70 | 3,00 | ✓ |
| `color/border/brand` (turquoise/400) | `color/background/surface` (gray/900) | indicator | 6,03 | 3,00 | ✓ |
| `color/background/brand/default` (turquoise/400) | `color/background/surface` (gray/900) | knopvorm | 6,03 | 3,00 | ✓ |
| `color/chart/accent` (turquoise/400) | `color/background/surface` (gray/900) | grafiek | 6,03 | 3,00 | ✓ |
| `color/chart/context` (gray/500) | `color/background/surface` (gray/900) | grafiek | 4,18 | 3,00 | ✓ |
| `color/chart/accent` (turquoise/400) | `color/chart/comparison` (turquoise/700) | grafiek: jij vs klas | 3,40 | 3,00 | ✓ |
| `color/chart/comparison` (turquoise/700) | `color/background/surface` (gray/900) | grafiek: klas vs kaart | 1,77 | 3,00 | ✗ |

## Roze · Light

| Voorgrond | Achtergrond | Soort | Ratio | Vereist | |
|---|---|---|---|---|---|
| `color/text/default` (gray/900) | `color/background/page` (gray/50) | tekst | 15,88 | 4,50 | ✓ |
| `color/text/default` (gray/900) | `color/background/surface` (gray/0) | tekst | 16,92 | 4,50 | ✓ |
| `color/text/default` (gray/900) | `color/background/sunken` (gray/100) | tekst | 14,92 | 4,50 | ✓ |
| `color/text/subtle` (gray/600) | `color/background/page` (gray/50) | meta tekst | 5,64 | 4,50 | ✓ |
| `color/text/subtle` (gray/600) | `color/background/surface` (gray/0) | meta tekst | 6,01 | 4,50 | ✓ |
| `color/text/subtle` (gray/600) | `color/background/sunken` (gray/100) | meta tekst | 5,30 | 4,50 | ✓ |
| `color/text/brand` (roze/600) | `color/background/surface` (gray/0) | link | 6,69 | 4,50 | ✓ |
| `color/text/brand` (roze/600) | `color/background/page` (gray/50) | link | 6,27 | 4,50 | ✓ |
| `color/text/brand` (roze/600) | `color/background/brand/subtle` (roze/100) | actief nav-item | 5,76 | 4,50 | ✓ |
| `color/text/inverse` (gray/0) | `color/background/brand/default` (roze/600) | knoptekst | 6,69 | 4,50 | ✓ |
| `color/text/inverse` (gray/0) | `color/background/brand/hovered` (roze/700) | knoptekst hover | 9,54 | 4,50 | ✓ |
| `color/text/inverse` (gray/0) | `color/background/brand/pressed` (roze/800) | knoptekst pressed | 12,87 | 4,50 | ✓ |
| `color/text/inverse` (gray/0) | `color/background/danger/default` (red/700) | danger-knop | 7,82 | 4,50 | ✓ |
| `color/text/inverse` (gray/0) | `color/background/danger/hovered` (red/900) | danger-knop hover | 14,83 | 4,50 | ✓ |
| `color/text/danger` (red/700) | `color/background/surface` (gray/0) | status | 7,82 | 4,50 | ✓ |
| `color/text/danger` (red/700) | `color/background/danger/subtle` (red/100) | badge | 6,87 | 4,50 | ✓ |
| `color/text/success` (green/700) | `color/background/surface` (gray/0) | status | 5,43 | 4,50 | ✓ |
| `color/text/success` (green/700) | `color/background/success/subtle` (green/100) | badge | 5,20 | 4,50 | ✓ |
| `color/text/warning` (orange/700) | `color/background/surface` (gray/0) | status | 6,32 | 4,50 | ✓ |
| `color/text/warning` (orange/700) | `color/background/warning/subtle` (orange/100) | badge | 5,87 | 4,50 | ✓ |
| `color/text/inverse` (gray/0) | `color/background/unread` (red/700) | teller ongelezen | 7,82 | 4,50 | ✓ |
| `color/background/unread` (red/700) | `color/background/surface` (gray/0) | bolletje ongelezen | 7,82 | 3,00 | ✓ |
| `color/background/unread` (red/700) | `color/background/sunken` (gray/100) | bolletje op hover | 6,90 | 3,00 | ✓ |
| `color/icon/default` (gray/700) | `color/background/surface` (gray/0) | icoon | 9,27 | 3,00 | ✓ |
| `color/icon/brand` (roze/500) | `color/background/surface` (gray/0) | icoon | 4,14 | 3,00 | ✓ |
| `color/icon/brand` (roze/500) | `color/background/brand/subtle` (roze/100) | icoon actief | 3,57 | 3,00 | ✓ |
| `color/border/input` (gray/500) | `color/background/surface` (gray/0) | UI-rand | 4,05 | 3,00 | ✓ |
| `color/border/focused` (roze/500) | `color/background/surface` (gray/0) | focus ring | 4,14 | 3,00 | ✓ |
| `color/border/focused` (roze/500) | `color/background/page` (gray/50) | focus ring | 3,89 | 3,00 | ✓ |
| `color/border/brand` (roze/500) | `color/background/surface` (gray/0) | indicator | 4,14 | 3,00 | ✓ |
| `color/background/brand/default` (roze/600) | `color/background/surface` (gray/0) | knopvorm | 6,69 | 3,00 | ✓ |
| `color/chart/accent` (roze/600) | `color/background/surface` (gray/0) | grafiek | 6,69 | 3,00 | ✓ |
| `color/chart/context` (gray/500) | `color/background/surface` (gray/0) | grafiek | 4,05 | 3,00 | ✓ |
| `color/chart/accent` (roze/600) | `color/chart/comparison` (roze/300) | grafiek: jij vs klas | 3,41 | 3,00 | ✓ |
| `color/chart/comparison` (roze/300) | `color/background/surface` (gray/0) | grafiek: klas vs kaart | 1,96 | 3,00 | ✗ |

## Roze · Dark

| Voorgrond | Achtergrond | Soort | Ratio | Vereist | |
|---|---|---|---|---|---|
| `color/text/default` (gray/50) | `color/background/page` (gray/950) | tekst | 17,65 | 4,50 | ✓ |
| `color/text/default` (gray/50) | `color/background/surface` (gray/900) | tekst | 15,88 | 4,50 | ✓ |
| `color/text/default` (gray/50) | `color/background/sunken` (gray/800) | tekst | 12,92 | 4,50 | ✓ |
| `color/text/subtle` (gray/400) | `color/background/page` (gray/950) | meta tekst | 7,38 | 4,50 | ✓ |
| `color/text/subtle` (gray/400) | `color/background/surface` (gray/900) | meta tekst | 6,64 | 4,50 | ✓ |
| `color/text/subtle` (gray/400) | `color/background/sunken` (gray/800) | meta tekst | 5,40 | 4,50 | ✓ |
| `color/text/brand` (roze/300) | `color/background/surface` (gray/900) | link | 8,63 | 4,50 | ✓ |
| `color/text/brand` (roze/300) | `color/background/page` (gray/950) | link | 9,59 | 4,50 | ✓ |
| `color/text/brand` (roze/300) | `color/background/brand/subtle` (roze/900) | actief nav-item | 8,30 | 4,50 | ✓ |
| `color/text/inverse` (gray/950) | `color/background/brand/default` (roze/400) | knoptekst | 6,65 | 4,50 | ✓ |
| `color/text/inverse` (gray/950) | `color/background/brand/hovered` (roze/300) | knoptekst hover | 9,59 | 4,50 | ✓ |
| `color/text/inverse` (gray/950) | `color/background/brand/pressed` (roze/200) | knoptekst pressed | 13,47 | 4,50 | ✓ |
| `color/text/inverse` (gray/950) | `color/background/danger/default` (red/300) | danger-knop | 9,25 | 4,50 | ✓ |
| `color/text/inverse` (gray/950) | `color/background/danger/hovered` (red/100) | danger-knop hover | 16,53 | 4,50 | ✓ |
| `color/text/danger` (red/300) | `color/background/surface` (gray/900) | status | 8,32 | 4,50 | ✓ |
| `color/text/danger` (red/300) | `color/background/danger/subtle` (red/900) | badge | 7,30 | 4,50 | ✓ |
| `color/text/success` (green/300) | `color/background/surface` (gray/900) | status | 12,92 | 4,50 | ✓ |
| `color/text/success` (green/300) | `color/background/success/subtle` (green/900) | badge | 8,80 | 4,50 | ✓ |
| `color/text/warning` (orange/300) | `color/background/surface` (gray/900) | status | 11,09 | 4,50 | ✓ |
| `color/text/warning` (orange/300) | `color/background/warning/subtle` (orange/900) | badge | 8,04 | 4,50 | ✓ |
| `color/text/inverse` (gray/950) | `color/background/unread` (red/300) | teller ongelezen | 9,25 | 4,50 | ✓ |
| `color/background/unread` (red/300) | `color/background/surface` (gray/900) | bolletje ongelezen | 8,32 | 3,00 | ✓ |
| `color/background/unread` (red/300) | `color/background/sunken` (gray/800) | bolletje op hover | 6,77 | 3,00 | ✓ |
| `color/icon/default` (gray/300) | `color/background/surface` (gray/900) | icoon | 10,34 | 3,00 | ✓ |
| `color/icon/brand` (roze/400) | `color/background/surface` (gray/900) | icoon | 5,98 | 3,00 | ✓ |
| `color/icon/brand` (roze/400) | `color/background/brand/subtle` (roze/900) | icoon actief | 5,75 | 3,00 | ✓ |
| `color/border/input` (gray/500) | `color/background/surface` (gray/900) | UI-rand | 4,18 | 3,00 | ✓ |
| `color/border/focused` (roze/400) | `color/background/surface` (gray/900) | focus ring | 5,98 | 3,00 | ✓ |
| `color/border/focused` (roze/400) | `color/background/page` (gray/950) | focus ring | 6,65 | 3,00 | ✓ |
| `color/border/brand` (roze/400) | `color/background/surface` (gray/900) | indicator | 5,98 | 3,00 | ✓ |
| `color/background/brand/default` (roze/400) | `color/background/surface` (gray/900) | knopvorm | 5,98 | 3,00 | ✓ |
| `color/chart/accent` (roze/400) | `color/background/surface` (gray/900) | grafiek | 5,98 | 3,00 | ✓ |
| `color/chart/context` (gray/500) | `color/background/surface` (gray/900) | grafiek | 4,18 | 3,00 | ✓ |
| `color/chart/accent` (roze/400) | `color/chart/comparison` (roze/700) | grafiek: jij vs klas | 3,37 | 3,00 | ✓ |
| `color/chart/comparison` (roze/700) | `color/background/surface` (gray/900) | grafiek: klas vs kaart | 1,77 | 3,00 | ✗ |

**8 paar(en) halen de eis niet.**
