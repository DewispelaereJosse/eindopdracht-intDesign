# Mijn studie: student dashboard

Eindopdracht Interaction design & Data visualisation (MCT), deel 2: de
frontend van het Figma-design in React.

Het dashboard is gemaakt voor een student die vakken uit verschillende jaren
combineert (combinatietraject) en vooral wil plannen. Alle data is fictief en
staat als JSON in [`app/data/`](app/data/). De app speelt zich af op
donderdag 19 november 2026 om 09:15 (zie [`app/lib/dates.ts`](app/lib/dates.ts)).

## Starten

Vereist Node 22.22 of hoger (zie `.nvmrc`).

```bash
npm install
npm run dev       # dev server op http://localhost:5173
npm run build     # productie-build in build/client
npm run preview   # de build testen
npm run typecheck # TypeScript-controle
```

Stack: React 19.3, React Router 8 in SPA-modus (`ssr: false`), TypeScript, Vite
en eigen CSS. Er is één extra package: `lucide-react` voor de iconen.

Gebruik een recente browser (Chrome/Edge 135+, Firefox 144+ of Safari 26+): de
dialogen openen met invoker commands (`command="show-modal"` + `commandfor`).

**Statisch, geen server.** De site toont het design en de principes; er gaat
niets naar een server. Indienen, opladen, delen en berichten sturen passen
enkel de mock data in het geheugen aan. Voorkeuren (thema, kaarten op Start)
blijven in `localStorage`. "Downloaden" maakt een kleine PDF in de browser
([`pdf.ts`](app/lib/pdf.ts)). "Inzending bekijken" downloadt een fictieve
inzending als tekstbestand ([`submission.ts`](app/lib/submission.ts)).

## Vereisten van de opdracht

Per vereiste uit de opdracht (deel 2): waar je het vindt, en uit welke les
de werkwijze komt.

| Vereiste                                            | Waar                                                                                                                                                                                                                                                                                                          | Les                                  |
| --------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------ |
| Eerst native (HTML/CSS), dan React                  | Dialogen met `command="show-modal"` + `commandfor` ([`Dialog.tsx`](app/components/ui/Dialog.tsx)), modules als `<details name>` ([`ModuleList.tsx`](app/components/courses/ModuleList.tsx)), panelen met `popover` ([`LayoutPanel.tsx`](app/components/dashboard/LayoutPanel.tsx)), `:has()`, scroll snapping | Accessibility, Focus on Forms        |
| Font-size van de gebruiker (rem)                    | Alle tekst en spacing in `rem` ([`tokens.css`](app/styles/tokens.css)); Instellingen → Tekstgrootte                                                                                                                                                                                                           | Accessibility, CSS Variables         |
| Contrast WCAG AA in beide thema's                   | Berekend in [`tokens/contrast.md`](../tokens/contrast.md); een eigen hoofdkleur wordt gecontroleerd ([`color.ts`](app/lib/color.ts))                                                                                                                                                                          | Design checklist, Accessibility      |
| Toetsenbord, zichtbare focus, logische tab-volgorde | Focusring op alles wat klikbaar is, skip link ([`AppLayout.tsx`](app/layouts/AppLayout.tsx)), focus naar de `<h1>` na een paginawissel ([`FocusHeading.tsx`](app/components/ui/FocusHeading.tsx))                                                                                                             | Accessibility, Routing               |
| Semantische HTML                                    | `header`, `nav` (met `aria-label`), `main`; koppen in volgorde; lijsten als `<ul>`/`<ol>`; tabellen met `<caption>` en `th scope`                                                                                                                                                                             | Accessibility                        |
| ARIA waar nodig                                     | `aria-current="page"` (navigatie), `aria-pressed` (Dag/Week, Grafiek/Tabel), `aria-invalid` + `aria-describedby` (formulieren), `aria-live` (meldingen, zoekresultaten)                                                                                                                                       | Accessibility                        |
| Tekstalternatief voor datavisualisatie              | Elke grafiek heeft een beschrijving met de boodschap en de waarden als tekst; Resultaten ook als tabel (Start → Resultaten → Tabel, [`ResultsCard.tsx`](app/components/dashboard/ResultsCard.tsx))                                                                                                            | Data visualisatie, SVG               |
| `prefers-reduced-motion`                            | Eén blok onderaan [`global.css`](app/styles/global.css); het typen van een lettertype start dan niet ([`typeText.ts`](app/lib/typeText.ts))                                                                                                                                                                   | Micro interactions, View transitions |
| CSS variables in 2 lagen                            | [`tokens.css`](app/styles/tokens.css): niveau 1 base tokens (`--gray-100`, `--brand-600`), niveau 2 design tokens (`--color-text-default`), plus component variables (`--c-card-padding`). Namen zoals de Figma variables                                                                                     | CSS Variables, Design Systems        |
| Light/dark volgens het besturingssysteem            | `light-dark()` + `color-scheme` in [`tokens.css`](app/styles/tokens.css); Instellingen → Thema (Licht/Donker/Systeem)                                                                                                                                                                                         | CSS Variables                        |
| Responsive (gsm en desktop)                         | Gsm: tabbalk onderaan ([`TabBar.tsx`](app/components/nav/TabBar.tsx)), desktop: zijnavigatie ([`SideNav.tsx`](app/components/nav/SideNav.tsx)); kaarten met container queries; agenda met scroll snapping                                                                                                     | Design checklist                     |
| 2 interacties met micro-animatie                    | Zie [De 2 interacties](#de-2-interacties)                                                                                                                                                                                                                                                                     | Micro interactions                   |
| 2 nieuwe CSS features                               | `@starting-style` en subgrid, zie [Nieuwe CSS features](#nieuwe-css-features)                                                                                                                                                                                                                                 | Future CSS features (Leho)           |
| Minstens 1 view transition                          | Zie [View transitions](#view-transitions)                                                                                                                                                                                                                                                                     | View transitions                     |
| Datavisualisatie als eigen SVG                      | [`components/charts/`](app/components/charts/): Resultaten per vak (Start), voortgang per jaar en studiepunten-donut (Studieoverzicht), cijferbalk (Vak)                                                                                                                                                      | Data visualisatie, SVG               |
| Mock data in een apart bestand                      | JSON in [`app/data/`](app/data/), geïmporteerd via [`data/index.ts`](app/data/index.ts)                                                                                                                                                                                                                       | React intro                          |
| Favicon dat ook in dark werkt                       | [`public/favicon.svg`](public/favicon.svg): een media query in de SVG zelf                                                                                                                                                                                                                                    | Accessibility                        |
| README                                              | Dit bestand: opstarten, interacties, CSS features, view transitions, afwijkingen                                                                                                                                                                                                                              |                                      |

## De 2 interacties

### 1. Een opdracht openen en indienen

Ga naar **Vakken → Frontend Development → Labo 6: Flexbox en Grid**
(`/vakken/fe/opdrachten/a04`).

- **Trigger**: klik op een opdracht in de lijst. Klik daarna op "Opdracht
  indienen" en kies een bestand. Eén knop opent de bestandskiezer van het
  systeem (een verborgen native `<input type="file">`), zonder kaal
  "Bestand kiezen"-veld.
- **Rules**:
  - Met een verkeerd bestandstype verschijnt een fout inline onder de knop
    (`aria-describedby`, live region).
  - Je kan maximaal 3 keer indienen; de laatste poging telt. Na een cijfer kan
    het niet meer.
- **Feedback**:
  - De rij groeit uit tot het detailpaneel. Dat is een _container transform_
    met een gedeelde `<ViewTransition name>`.
  - Na het indienen wisselt de statusbadge van "Te doen" naar "Ingediend" met
    een kleine pop.
  - De nieuwe poging schuift in de lijst (`@starting-style`).
  - Er verschijnt een melding met een vinkje. Die meldt een screen reader via
    `role="status"`.
  - Er valt confetti over het scherm, zoals op Leho
    ([`Confetti.tsx`](app/components/ui/Confetti.tsx)). Bij reduced motion
    niet.
- **Loops & modes**: na de 3e poging maakt het formulier plaats voor de melding
  "Je hebt alle 3 pogingen gebruikt". Sluiten kan met
  het kruisje of met Esc; de focus gaat dan terug naar de rij in de lijst.

Uitgeschreven volgens trigger → rules → feedback → loops & modes
(→ les Micro interactions). Code:
[`SubmitForm.tsx`](app/components/courses/SubmitForm.tsx),
[`AssignmentPanel.tsx`](app/components/courses/AssignmentPanel.tsx),
[`PanelLink.tsx`](app/components/courses/PanelLink.tsx),
[`Toast.tsx`](app/components/ui/Toast.tsx).

### 2. Een bericht lezen

Ga naar **Berichten** (`/berichten`).

- **Trigger**: klik op een ongelezen bericht. Ongelezen = bolletje, vette titel
  en de verborgen tekst "Ongelezen:".
- **Rules**: openen markeert het bericht als gelezen.
- **Feedback**:
  - Het bolletje krimpt weg en de titel wordt normaal.
  - De teller in de navigatie springt met een pop naar het nieuwe aantal.
  - Op gsm vervangt het bericht de lijst, met de gewone paginatransitie.
- **Loops & modes**: bij 0 ongelezen verdwijnt de teller.

Code:
[`MessageRow.tsx`](app/components/messages/MessageRow.tsx),
[`UnreadBadge.tsx`](app/components/nav/UnreadBadge.tsx).

Elke animatie heeft een `prefers-reduced-motion`-variant (zie
[`global.css`](app/styles/global.css)).

## Nieuwe CSS features

De opdracht vraagt er minstens 2 uit de lijst "Future CSS features" (Leho).
Nesting, `interpolate-size` en view transitions tellen niet mee.

1. **`@starting-style` + `transition-behavior: allow-discrete`**: animatie
   bij het verschijnen van een element en bij `display: none`. Gebruikt voor:
   - de dialogen in [`Dialog.css`](app/components/ui/Dialog.css);
   - de melding in [`Toast.css`](app/components/ui/Toast.css);
   - een nieuwe poging in
     [`AssignmentPanel.css`](app/components/courses/AssignmentPanel.css);
   - de pop van de ongelezen-teller in
     [`UnreadBadge.css`](app/components/nav/UnreadBadge.css).
2. **Subgrid**: in de Agenda is elke dag een echte lijst (`<li>` met een `<h2>`
   en een `<ul>`), maar alle dagen delen de rijen van één grid. Zo staan de
   uren op één lijn zonder de HTML-structuur op te geven. Zie
   [`WeekGrid.css`](app/components/agenda/WeekGrid.css).

Ook gebruikt:

- **Container queries**: kaarten passen zich aan hun eigen breedte aan.
- **`:has()`**: de grafiek dimt de andere bars bij hover of focus, en de
  kleurstalen in Instellingen tonen een ring.
- **`light-dark()`**: de design tokens volgen het OS-thema, zie
  [`tokens.css`](app/styles/tokens.css).
- **Cascade layers**: `@layer reset, base`.
- **`field-sizing: content`**: een tekstvak groeit mee met de tekst.
- **`:user-invalid`**: een veld wordt pas rood nadat de student iets deed.
- **`::details-content`**: de modules van een vak klappen open en dicht.
- **Scroll snapping**: in de agenda op gsm.
- **`closedby="any"`**: een dialoog sluit ook bij een klik ernaast.
- **`@property`**: de spacing-tokens zijn geregistreerd als `<length>`, zodat
  Compacte weergave vloeiend overgaat in plaats van te springen
  ([`tokens.css`](app/styles/tokens.css)).
- **Relative color syntax (`oklch(from …)`) en `color-mix()`**: een eigen
  hoofdkleur wordt een hele schaal `brand-100 … brand-900`
  ([`tokens.css`](app/styles/tokens.css)).
- **Popover API**: de panelen bij Kaarten aanpassen en de meldingen.

## View transitions

Met `<ViewTransition>` uit React 19.3:

| Waar                                                                                                                                             | Wat                                                                                                     |
| ------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------- |
| Elke paginawissel ([`AppLayout.tsx`](app/layouts/AppLayout.tsx))                                                                                 | De inhoud van `<main>` vervaagt en schuift.                                                             |
| Opdracht of toets openen ([`PanelLink.tsx`](app/components/courses/PanelLink.tsx) → [`DetailPanel.tsx`](app/components/courses/DetailPanel.tsx)) | Container transform: de rij groeit uit tot het paneel.                                                  |
| Start → Lesrooster: Dag/Week en vorige/volgende ([`ScheduleCard.tsx`](app/components/dashboard/ScheduleCard.tsx))                                | Schuift links of rechts, afhankelijk van de richting (`addTransitionType`).                             |
| Start → Resultaten: Grafiek/Tabel ([`ResultsCard.tsx`](app/components/dashboard/ResultsCard.tsx))                                                | Cross-fade.                                                                                             |
| Agenda: vorige/volgende periode ([`agenda.tsx`](app/routes/agenda.tsx))                                                                          | Schuift links of rechts.                                                                                |
| Start → Kaarten aanpassen ([`start.tsx`](app/routes/start.tsx))                                                                                  | Twee kaarten wisselen van plaats (een `<ViewTransition name>` per kaart); de bewerkbalk schuift binnen. |
| Berichten, Vak, Studieoverzicht                                                                                                                  | Geneste `<ViewTransition default="none">`: een wissel binnen de pagina animeert niet de hele `<main>`.  |

## Ook gebouwd (uit Figma)

- **Kaarten aanpassen** op Start: een kaart kiezen (klik op de kaart, nog
  eens klikken = niet meer gekozen; gekozen = volle rand + hoekpunten),
  verplaatsen (sleep de kaart naar een andere plaats) en schalen (trek aan
  een hoekpunt links, rechts, onder of in een hoek onderaan, zoals in Figma: breedte ⅓ ½ ⅔ of
  alles, hoogte 1, 2 of 3 rijen). Tijdens het trekken volgt de kaart zelf de muis; na het loslaten glijdt
  ze naar het dichtstbijzijnde formaat. Zonder slepen kan het ook: "Formaat" in de
  bewerkbalk opent een paneel met breedte, hoogte en plaats (Eerder/Later); op
  gsm Klein of Groot. Verder indeling en versiering. De bewerkbalk sleep je
  vrij over het scherm (of met de pijltjestoetsen op de greep).
- **Resultaten per vak** op Start toont wat past in het gekozen formaat
  ([`useFitCount.ts`](app/lib/useFitCount.ts)). Meestal is dat alles. Past
  het niet, dan vallen de hoogste gemiddelden weg (de vakken staan van laag
  naar hoog) en staat er "+2 vakken in Tabel" in de regel van de legende.
  Zo rekt de grafiek geen andere kaarten meer uit.
- **Agenda**: lessen en afspraken die tegelijk vallen, staan naast elkaar
  ([`overlap.ts`](app/lib/overlap.ts)). Klik op een item voor alle details
  (handig als het blok te klein is). Je eigen afspraken kan je daar ook
  aanpassen of verwijderen (met een bevestiging). Een afspraak kan de hele dag duren: die staat dan bovenaan,
  bij de deadlines.
- **Agenda delen**: 4 dialogen. "Delen met iemand" gebruikt checkboxes (je
  bevestigt met een knop), "Delen aanpassen" switches (geldt meteen),
  intrekken vraagt een bevestiging.
- **Dagen in de agenda** (Instellingen): 1–4 dagen starten vandaag, 5–7
  dagen starten op maandag.
- **Contracten**: ondertekenen, bekijken, downloaden, opladen en verwijderen.
- **Voorlezen**: met de stemmen van het toestel (Web Speech API), zin per
  zin. Meelezen zoals op Leho: de zin die gelezen wordt krijgt een lichte
  accentkleur, het woord dat klinkt een volle (CSS Custom Highlight API, geen
  extra elementen in de DOM).
- **Instellingen**: thema, hoofdkleur (ook een eigen kleur), compacte
  weergave, tekstgrootte, lettertype, voorlezen. Elke wijziging geeft een
  melding; meldingen stapelen op (hoogstens 4, de oudere vervagen). Een ander
  lettertype: de dialoog maakt eerst vloeiend plaats, daarna verschijnt alle
  tekst letter per letter ([`typeText.ts`](app/lib/typeText.ts), CSS Custom
  Highlight API: enkel de letters, de DOM verandert niet). Atkinson
  Hyperlegible is er voor wie makkelijker leest met duidelijk verschillende
  tekens (I/l/1, O/0).
- **Bewegende nav-iconen** ([`components/nav/icons/`](app/components/nav/icons/)):
  bij hover, toetsenbordfocus of indrukken gaat de deur van Start open, scheurt
  het kalenderblad los en valt, komt er een bericht bij en verdwijnt het
  bovenste, slaat het boek een bladzijde om, wordt het kwastje van de hoed
  langs de voorkant naar de andere kant gelegd, gaan de personen naast elkaar
  staan, draait het tandwiel één tand en schuift de pijl van Uitloggen verder.
  Enkel CSS (transitions op translate, rotate, scale en opacity), gestuurd
  door één variabele `--c-nav-icon-progress` (0 → 1) die de link zet. De
  paden komen uit Lucide (ISC). Bij reduced motion staan de iconen stil.
  Ook buiten de navigatie: het potlood van "Kaarten aanpassen" trekt een lijn
  en staat daarna gespiegeld, en bij Voorlezen gaan de geluidsgolven naar
  buiten terwijl er twee nieuwe uit de luidspreker komen (zonder terugspoelen).
  Elk icoon met een pijl (Uitloggen, Uploaden/Opdracht indienen, Downloaden,
  Versturen, pijl links/rechts, Foto kiezen) doet hetzelfde: de pijl schuift
  verder in haar richting.

## Toegankelijkheid

- WCAG AA-contrast in licht en donker. Licht of donker volgt het OS; via
  Instellingen kan je het ook zelf kiezen.
- Tekst en spacing in `rem`. De tekstgrootte is ook aan te passen in
  Instellingen.
- Alles werkt met het toetsenbord en heeft een zichtbare focusring. Er is een
  skip link naar de inhoud. Na een paginawissel krijgt de `<h1>` de focus.
- Elke grafiek heeft een beschrijving met de boodschap, en de data staat er ook
  als tekst of tabel bij.
- Een status is nooit enkel kleur: altijd icoon + tekst + kleur.

## Afwijkingen van het design

- **Lettertype**: Sama Latin komt van Adobe Fonts (webproject in
  [`root.tsx`](app/root.tsx)). Dat project heeft enkel Regular (400) en Bold
  (700); waar het design Medium (500) gebruikt, toont de browser Regular.
  Zonder internet valt de app terug op het sans-serif-lettertype van het
  systeem.
- **Niet gebouwd**: "Gegevens aanpassen" op Mijn profiel (er is geen
  dialog voor in Figma). Taal: English staat er, maar is uitgeschakeld.
- **Bestanden**: de opgave is een echte, kleine PDF (1 kB, 1 pagina) in plaats
  van de 240 kB uit Figma. Zo klopt het label.
- **Kaart Opdrachten** op Start linkt naar Vakken: de agenda toont geen
  lijst met opdrachten.
- **Resultaten-grafiek**: in rust liggen jouw bar en de klasbar op dezelfde
  lijn; wijs je een vak aan, dan schuiven ze uit elkaar (zonder dat de rest
  verschuift). 'Geslaagd' is een kort streepje per rij. Op een brede kaart
  staan naam, bar en score op één regel; de kaart scrollt nooit zelf.
- **Iconen**: alles komt uit Lucide (ISC). De nav-iconen zijn Lucide-paden in
  losse stukken om ze te kunnen animeren; de andere Lucide-iconen krijgen een
  kleine hover-beweging in [`lucide-icons.css`](app/styles/lucide-icons.css).
