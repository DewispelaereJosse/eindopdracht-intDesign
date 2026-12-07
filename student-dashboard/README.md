# Mijn studie: student dashboard

Eindopdracht Interaction design & Data visualisation (MCT), deel 2: de
frontend van het Figma-design in React.

Het dashboard is voor een student die vakken uit verschillende jaren
combineert (combinatietraject) en vooral wil plannen. Alle data is fictief en
staat als JSON in [`app/data/`](app/data/). De app speelt zich af op
donderdag 19 november 2026 om 09:15 ([`dates.ts`](app/lib/dates.ts)).

Elke link in dit bestand springt naar de regel waar het toegepast wordt (in
VS Code en op GitHub).

**Wat de opdracht vraagt in deze README** ("hoe opstarten, welke 2
interacties, welke 2 CSS features en welke view transition je gebruikt (en
waar), en afwijkingen van het design"):

1. [Starten](#starten)
2. [De 2 interacties](#de-2-interacties)
3. [Nieuwe CSS features](#nieuwe-css-features)
4. [View transitions](#view-transitions)
5. [Afwijkingen van het design](#afwijkingen-van-het-design)

Daarna volgt [de opdracht punt per punt](#de-opdracht-punt-per-punt): per kop
uit de opdracht en per criterium uit de rubric wat het project antwoordt en
waar je het vindt.

## Starten

Vereist Node 22.22 of hoger (zie `.nvmrc`).

```bash
npm install
npm run dev       # dev server op http://localhost:5173
npm run build     # productie-build in build/client
npm run preview   # de build testen
npm run typecheck # TypeScript-controle
```

Stack: React 19.3, React Router 8 in SPA-modus (`ssr: false` in
[`react-router.config.ts`](react-router.config.ts)), TypeScript, Vite en eigen
CSS (native nesting, geen preprocessor). Eén extra package: `lucide-react`
voor de iconen.

Gebruik een recente browser (Chrome/Edge 135+, Firefox 144+ of Safari 26+):
de dialogen openen met invoker commands (`command="show-modal"` +
`commandfor`), zonder JavaScript.

**Statisch, geen server.** Indienen, opladen, delen en berichten sturen
passen enkel de mock data in het geheugen aan (React state in
[`StudyContext.tsx`](app/context/StudyContext.tsx)). Voorkeuren blijven in
`localStorage` via een kleine store met `useSyncExternalStore`
([`store.ts`](app/lib/store.ts#L7)). "Downloaden" maakt een echte PDF in de
browser ([`downloadPdf`](app/lib/pdf.ts#L51)). "Inzending bekijken" downloadt
een tekstbestand ([`downloadSubmission`](app/lib/submission.ts#L65)).

## De 2 interacties

Beide uitgeschreven als trigger → rules → feedback → loops & modes (→ les
Micro interactions). In React: state → attribuut → CSS doet de feedback.

### 1. Een opdracht openen en indienen

Ga naar **Vakken → Frontend Development → Labo 6: Flexbox en Grid**
(`/vakken/fe/opdrachten/a04`).

- **Trigger**: klik op een opdracht, daarna op "Opdracht indienen". De knop
  opent de bestandskiezer van het systeem via een verborgen native
  `<input type="file" accept>` ([`SubmitForm.tsx`](app/components/courses/SubmitForm.tsx#L92)).
- **Rules**:
  - Enkel het gevraagde bestandstype. Anders verschijnt de fout inline onder
    de knop: `aria-describedby` wijst naar de boodschap, die in een
    `aria-live="polite"`-regio staat ([`SubmitForm.tsx`](app/components/courses/SubmitForm.tsx#L56),
    [regio](app/components/courses/SubmitForm.tsx#L128)).
  - Hoogstens 3 pogingen, de laatste telt; na een cijfer kan het niet meer
    ([`AssignmentPanel.tsx`](app/components/courses/AssignmentPanel.tsx#L14)).
- **Feedback**:
  - De rij groeit uit tot het detailpaneel: een container transform. Rij en
    paneel delen dezelfde `<ViewTransition name share="uitklappen">`
    ([rij](app/components/courses/PanelLink.tsx#L29),
    [paneel](app/components/courses/DetailPanel.tsx#L46)).
  - De statusbadge wisselt van "Te doen" naar "Ingediend" met een pop:
    `scale` 0.6 → 1 via `@starting-style` en een terugveer-easing
    ([`DetailPanel.css`](app/components/courses/DetailPanel.css#L31)).
  - De nieuwe poging schuift in de lijst: `opacity` + `translate` vanuit
    `@starting-style` ([`AssignmentPanel.css`](app/components/courses/AssignmentPanel.css#L21)).
  - Een melding met vinkje ([`showToast`](app/components/courses/SubmitForm.tsx#L65)).
    De stapel is een `popover="manual"` met `role="status"`, dus een screen
    reader leest ze voor ([`ToastRegion.tsx`](app/components/ui/ToastRegion.tsx#L37)).
  - Confetti zoals op Leho ([`Confetti.tsx`](app/components/ui/Confetti.tsx#L58)),
    niet bij reduced motion.
- **Loops & modes**: na de 3e poging maakt het formulier plaats voor "Je hebt
  alle 3 pogingen gebruikt". Sluiten met het kruisje of Esc; de focus gaat
  terug naar de rij in de lijst.

### 2. Een bericht lezen

Ga naar **Berichten** (`/berichten`).

- **Trigger**: klik op een ongelezen bericht (een `NavLink`,
  [`MessageRow.tsx`](app/components/messages/MessageRow.tsx#L45)).
- **Rules**: openen markeert het als gelezen: `onClick={() => markRead(id)}`
  past de state aan ([`MessageRow.tsx`](app/components/messages/MessageRow.tsx#L49)).
  Ongelezen is nooit enkel kleur: bolletje + vette titel + verborgen tekst
  "Ongelezen:" ([`MessageRow.tsx`](app/components/messages/MessageRow.tsx#L57)).
- **Feedback**:
  - Het bolletje staat altijd in de DOM en krimpt weg met een transition op
    `scale` 1 → 0. Een element dat verdwijnt kan geen animatie meer spelen,
    daarom blijft het staan ([`MessageRow.css`](app/components/messages/MessageRow.css#L46)).
  - De teller in de navigatie springt met een pop naar het nieuwe aantal. De
    `key={count}` maakt bij elk nieuw aantal een nieuw element, dat dan
    vanuit `@starting-style` (`scale: 1.5`) naar 1 gaat
    ([`UnreadBadge.tsx`](app/components/nav/UnreadBadge.tsx#L12),
    [`UnreadBadge.css`](app/components/nav/UnreadBadge.css#L15)).
  - Op gsm vervangt het bericht de lijst, met de gewone paginatransitie.
- **Loops & modes**: bij 0 ongelezen verdwijnt de teller
  ([`UnreadBadge.tsx`](app/components/nav/UnreadBadge.tsx#L9)).

## Nieuwe CSS features

Minstens 2 uit de lijst "Future CSS features" (Leho). Nesting,
`interpolate-size` en view transitions tellen niet mee.

### 1. `@starting-style` + `transition-behavior: allow-discrete`

**Het probleem**: een transition heeft een vorige waarde nodig. Een element
dat net verschijnt (of van `display: none` komt) heeft er geen, dus het
springt meteen naar zijn eindstand. `@starting-style` geeft die vorige waarde.
`allow-discrete` laat `display` en `overlay` (de top layer) pas omslaan
nádat de uitgaande animatie klaar is, zodat ook het verdwijnen te zien is.

Toegepast:

- **Dialogen** ([`Dialog.css`](app/components/ui/Dialog.css#L18)):
  - in rust `opacity: 0; translate: 0 1rem` + transitions op `display` en
    `overlay` met `allow-discrete` ([regel 24](app/components/ui/Dialog.css#L24));
  - `&[open]` gaat naar 1 en 0, vanuit `@starting-style` ([regel 33](app/components/ui/Dialog.css#L33));
  - de `::backdrop` vervaagt van 0% naar 40% met `color-mix()` ([regel 48](app/components/ui/Dialog.css#L48)).
- **Popovers** bij Kaarten aanpassen: `:popover-open` + `@starting-style`
  ([`LayoutPanel.css`](app/components/dashboard/LayoutPanel.css#L20),
  [`SizePanel.css`](app/components/dashboard/SizePanel.css#L29)).
- **Nieuwe poging** bij een opdracht ([`AssignmentPanel.css`](app/components/courses/AssignmentPanel.css#L21))
  en **nieuwe statusbadge** ([`DetailPanel.css`](app/components/courses/DetailPanel.css#L35)).
- **Ongelezen-teller**: een nieuw element per aantal begint op `scale: 1.5`
  ([`UnreadBadge.css`](app/components/nav/UnreadBadge.css#L15)).
- **Hoekpunten** van een gekozen kaart ([`ResizeEdges.css`](app/components/dashboard/ResizeEdges.css#L89)).

### 2. Subgrid

**Het probleem**: in de Agenda is elke dag een echte lijst (`<li>` met een
`<h2>` en een `<ul>` met lessen). Maar dan is elke dag een eigen grid, en
staan de uren van maandag niet op dezelfde hoogte als die van dinsdag.

**De oplossing**: één buitenste grid bepaalt de rijen (de uren). Elke laag
ertussen neemt ze over met `grid-template-rows: subgrid`, zodat een les in
een `<li>` diep in de HTML toch op de rij van haar uur staat:

- de urenkolom ([`WeekGrid.css`](app/components/agenda/WeekGrid.css#L35));
- de dagen samen: kolommen én rijen ([`WeekGrid.css`](app/components/agenda/WeekGrid.css#L75));
- elke dag ([`WeekGrid.css`](app/components/agenda/WeekGrid.css#L82)).

Ook in de grafiek Resultaten per vak: alle rijen delen de kolommen van de
lijst, zodat naam, bar en score op één lijn staan
([`ResultsChart.css`](app/components/charts/ResultsChart.css#L72)).

### Ook gebruikt

| Feature                               | Waar en waarom                                                                                                                                                                                                                                                                                                          |
| ------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Container queries                     | `container-type: inline-size` op elke kaart ([`Card.css`](app/components/ui/Card.css#L8)); de inhoud reageert op de breedte van de kaart, niet van het scherm, bv. `@container (width >= 40rem)` ([`LessonWeek.css`](app/components/dashboard/LessonWeek.css#L10))                                                      |
| `:has()`                              | Grafiek: wijs je een vak aan, dan dimmen de andere rijen ([`ResultsChart.css`](app/components/charts/ResultsChart.css#L90)). Kleurstalen lezen de state van de verborgen radio ([`SwatchPicker.css`](app/components/ui/SwatchPicker.css#L22))                                                                           |
| `light-dark()`                        | Elk kleurtoken heeft zijn twee waarden in één regel ([`tokens.css`](app/styles/tokens.css#L233))                                                                                                                                                                                                                        |
| Cascade layers                        | `@layer reset, base`: de reset wint nooit van een component, zonder specificity-trucs ([`global.css`](app/styles/global.css#L7))                                                                                                                                                                                        |
| `field-sizing: content`               | Het tekstvak van een bericht groeit mee met de tekst, zonder JavaScript ([`form.css`](app/components/ui/form.css#L122))                                                                                                                                                                                                 |
| `:user-invalid`                       | Een veld wordt pas rood nadat de student iets ingaf, niet bij het openen ([`form.css`](app/components/ui/form.css#L92))                                                                                                                                                                                                 |
| `::details-content`                   | De modules van een vak klappen vloeiend open en dicht ([`ModuleList.css`](app/components/courses/ModuleList.css#L15))                                                                                                                                                                                                   |
| Scroll snapping                       | Agenda op gsm: `scroll-snap-type: x mandatory`, elke dag `scroll-snap-align: start` ([`WeekGrid.css`](app/components/agenda/WeekGrid.css#L6), [regel 85](app/components/agenda/WeekGrid.css#L85))                                                                                                                       |
| `closedby="any"`                      | Een dialoog sluit ook bij een klik ernaast (light dismiss), zonder eigen listener ([`Dialog.tsx`](app/components/ui/Dialog.tsx#L44))                                                                                                                                                                                    |
| `@property`                           | Spacing-tokens geregistreerd als `<length>`: Compacte weergave glijdt in plaats van te springen ([`tokens.css`](app/styles/tokens.css#L357)). Ook de tellers van de bewegende iconen ([`NavIcon.css`](app/components/nav/icons/NavIcon.css#L14), [`RotateCcwIcon.css`](app/components/nav/icons/RotateCcwIcon.css#L15)) |
| Relative color syntax + `color-mix()` | `oklch(from var(--eigen-kleur) 0.95 calc(c * 0.2) h)`: een eigen hoofdkleur wordt een schaal `brand-100 … 900` met vaste helderheid per stap, zodat het contrast AA blijft ([`tokens.css`](app/styles/tokens.css#L198))                                                                                                 |
| Popover API                           | Panelen bij Kaarten aanpassen (`popover="auto"`, Esc en light dismiss gratis, [`LayoutPanel.tsx`](app/components/dashboard/LayoutPanel.tsx#L48)) en de meldingen (`popover="manual"`, [`ToastRegion.tsx`](app/components/ui/ToastRegion.tsx#L37))                                                                       |
| `reading-flow: grid-rows`             | Start: de Tab-volgorde volgt de rijen op het scherm, ook als `dense` een kaart naar voren haalt ([`start.css`](app/routes/start.css#L95))                                                                                                                                                                               |
| CSS Custom Highlight API              | Voorlezen markeert zin en woord, en een nieuw lettertype typt letter per letter, zonder extra elementen in de DOM ([`speech.ts`](app/lib/speech.ts#L148), [`typeText.ts`](app/lib/typeText.ts#L76))                                                                                                                     |

## View transitions

Met `<ViewTransition>` uit React 19.3. Een wijziging animeert enkel als ze in
`startTransition` gebeurt; React Router doet dat zelf bij navigeren.
`addTransitionType` geeft mee wélke animatie (bv. de richting).

| Waar                            | Hoe                                                                                                                                                                                                                                                                                                                                                                                                               |
| ------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Elke paginawissel               | Eén boundary rond `<main>` in de layout ([`AppLayout.tsx`](app/layouts/AppLayout.tsx#L40)). Type `in-kaart` zet die uit voor wissels binnen een pagina                                                                                                                                                                                                                                                            |
| Opdracht of toets openen        | Container transform: [rij](app/components/courses/PanelLink.tsx#L29) en [paneel](app/components/courses/DetailPanel.tsx#L46) hebben dezelfde `name`, React laat de ene in de andere overgaan                                                                                                                                                                                                                      |
| Start → Lesrooster              | Dag/Week en vorige/volgende: `addTransitionType('rooster-wissel')` + richting, het rooster schuift links of rechts ([`ScheduleCard.tsx`](app/components/dashboard/ScheduleCard.tsx#L50))                                                                                                                                                                                                                          |
| Start → Resultaten              | Grafiek/Tabel: cross-fade ([`ResultsCard.tsx`](app/components/dashboard/ResultsCard.tsx#L49), [boundary](app/components/dashboard/ResultsCard.tsx#L74))                                                                                                                                                                                                                                                           |
| Agenda                          | Vorige/volgende periode: `addTransitionType('naar-vorige' / 'naar-volgende')` ([`agenda.tsx`](app/routes/agenda.tsx#L139)); elke richting heeft een eigen class ([`agenda.tsx`](app/routes/agenda.tsx#L258))                                                                                                                                                                                                      |
| Start → Kaarten aanpassen       | Aanpasmodus aan/uit ([`start.tsx`](app/routes/start.tsx#L96)); twee kaarten wisselen van plaats met een `<ViewTransition name>` per kaart ([`start.tsx`](app/routes/start.tsx#L190)). De gekozen kaart schuift boven de andere, en de bewerkbalk en de panelen blijven erboven: eigen naam enkel tijdens `wissel-kaart` + `z-index` op hun `::view-transition-group` ([`global.css`](app/styles/global.css#L399)) |
| Meldingen                       | Een nieuwe melding schuift binnen, de rest schuift mee ([`ToastItem.tsx`](app/components/ui/ToastItem.tsx#L76))                                                                                                                                                                                                                                                                                                   |
| Instellingen → Lettertype       | Enkel de dialoog animeert, niet de pagina erachter: anders tekent de browser de pagina even boven de `::backdrop` ([`SettingsDialog.tsx`](app/components/settings/SettingsDialog.tsx#L166))                                                                                                                                                                                                                       |
| Berichten, Vak, Studieoverzicht | Geneste `<ViewTransition default="none">`: een wissel binnen de pagina animeert niet de hele `<main>` ([`vak.tsx`](app/routes/vak.tsx#L77), [`studieoverzicht.tsx`](app/routes/studieoverzicht.tsx#L29), [`berichten.tsx`](app/routes/berichten.tsx#L135))                                                                                                                                                        |

De animaties zelf staan in CSS op `::view-transition-old/new(.klasse)`, en
bij reduced motion staan ze uit ([`global.css`](app/styles/global.css#L797)).

## Afwijkingen van het design

- **Lettertype**: Sama Latin komt van Adobe Fonts (webproject in
  [`root.tsx`](app/root.tsx)). Dat project heeft enkel Regular (400) en Bold
  (700); waar het design Medium (500) gebruikt, toont de browser Regular.
  Zonder internet valt de app terug op het sans-serif-lettertype van het
  systeem.
- **Niet gebouwd**: "Gegevens aanpassen" op Mijn profiel (er is geen
  dialoog voor in Figma). Taal: English staat er, maar is uitgeschakeld.
- **Bestanden**: de opgave is een echte, kleine PDF (1 kB, 1 pagina) in plaats
  van de 240 kB uit Figma. Zo klopt het label.
- **Kaart Opdrachten** op Start linkt naar Vakken: de agenda toont geen
  lijst met opdrachten.
- **Resultaten-grafiek**: in rust liggen jouw bar en de klasbar op dezelfde
  lijn; wijs je een vak aan, dan schuiven ze uit elkaar (zonder dat de rest
  verschuift). 'Geslaagd' is een kort streepje per rij. Op een brede kaart
  staan naam, bar en score op één regel; de kaart scrollt nooit zelf.
- **Berichten op een laptop**: de lijstkolom is daar maar ±300px breed. De
  maptabs (Ontvangen, Verzonden, Concepten) staan dan zoals op gsm, met het
  icoon boven het label: naast elkaar vielen ze buiten de kaart. Dat beslist
  een container query op de breedte van de kaart
  ([`ToggleGroup.css`](app/components/ui/ToggleGroup.css#L89)); vanaf ±1670px
  staan ze weer naast elkaar. De kolom is minstens 21.5rem, zodat de filters
  op één regel passen ([`berichten.css`](app/routes/berichten.css#L7)).
- **Iconen**: alles komt uit Lucide (ISC). De bewegende iconen zijn
  Lucide-paden in losse stukken; de andere Lucide-iconen krijgen een kleine
  hover-beweging in [`lucide-icons.css`](app/styles/lucide-icons.css).

## De opdracht, punt per punt

Dezelfde koppen als in de opdracht. Per punt: wat het project antwoordt, en
waar je het vindt.

### Doelgroep en doel

De volledige tekst staat op de **Cover** van het Figma-bestand. Kort:

- **Welk soort student?** Een student voor wie het standaardtraject niet
  past: vakken uit verschillende jaren combineren, of een leer- of
  leesstoornis (dyslexie, ADHD). Daarom:
  - elk vak toont zijn jaar ([`YearBadge.tsx`](app/components/courses/YearBadge.tsx#L4)),
    en Vakken filtert op jaar ([`vakken.tsx`](app/routes/vakken.tsx#L68));
  - de student vormt het dashboard zelf: indeling en versiering van Start
    ([`start.tsx`](app/routes/start.tsx#L75)), kleur, lettertype
    (Atkinson Hyperlegible), tekstgrootte en voorlezen
    ([`SettingsDialog.tsx`](app/components/settings/SettingsDialog.tsx#L139)).
- **3 vragen in 5 seconden**, elk met een eigen kaart op Start:

  | Vraag                       | Kaart en waar                                                                                                                                                                                                                                               |
  | --------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
  | Waar moet ik nu zijn?       | **Lesrooster**: de volgende les met lokaal en type, de les van nu met de badge "Nu bezig" ([`LessonItem.tsx`](app/components/dashboard/LessonItem.tsx#L13), [badge](app/components/dashboard/LessonItem.tsx#L40))                                           |
  | Wat moet ik eerst indienen? | **Opdrachten**: gesorteerd op deadline, met status te doen / ingediend / te laat ([`AssignmentsCard.tsx`](app/components/dashboard/AssignmentsCard.tsx#L20))                                                                                                |
  | Zit ik op schema?           | **Resultaten per vak**: jouw cijfer tegenover het klasgemiddelde, vakken onder 10 gemarkeerd ([`ResultsChart.tsx`](app/components/charts/ResultsChart.tsx#L60)). De studiepunten staan op Studieoverzicht ([`voortgang.tsx`](app/routes/voortgang.tsx#L69)) |

- **Waarom deze rangschikking?** De standaardvolgorde is Lesrooster,
  Opdrachten, Resultaten, Berichten ([`DEFAULT_DASHBOARD`](app/lib/dashboard.ts#L70)).
  Het lesrooster staat linksboven en is het grootst: weten waar je vandaag
  moet zijn is het dringendst. De deadlines staan ernaast, want ze horen bij
  dezelfde planning. Voortgang en berichten volgen: belangrijk, maar niet
  elke dag dringend. Wie anders werkt, past het zelf aan (Kaarten aanpassen).

### Inhoud

Gekozen uit de inspiratielijst, op maat van de doelgroep:

| Onderwerp uit de opdracht | Waar in het project                                                                                                                                                                                            |
| ------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Deadlines en opdrachten   | Start → Opdrachten ([`AssignmentsCard.tsx`](app/components/dashboard/AssignmentsCard.tsx)); per vak de opdrachten en indienen ([`AssignmentPanel.tsx`](app/components/courses/AssignmentPanel.tsx))            |
| Voortgang en punten       | Start → Resultaten per vak; Studieoverzicht → studiepunten (donut) en evolutie per jaar ([`voortgang.tsx`](app/routes/voortgang.tsx#L69), [per jaar](app/routes/voortgang.tsx#L83))                            |
| Vakkenoverzicht           | Vakken: tegels met docent en jaar, zoeken en filteren ([`vakken.tsx`](app/routes/vakken.tsx#L44)); Vak: modules, opdrachten, toetsen ([`vak.tsx`](app/routes/vak.tsx))                                         |
| Agenda of lesrooster      | Start → Lesrooster met Dag/Week ([`ScheduleCard.tsx`](app/components/dashboard/ScheduleCard.tsx)); Agenda met lokaal en type les/labo/examen, eigen afspraken en delen ([`agenda.tsx`](app/routes/agenda.tsx)) |
| Mededelingen en berichten | Start → Berichten; Berichten met gelezen/ongelezen en een filter ([`berichten.tsx`](app/routes/berichten.tsx#L159))                                                                                            |
| Profiel en instellingen   | Mijn profiel ([`profiel.tsx`](app/routes/profiel.tsx)); Instellingen: thema licht/donker/systeem, compacte weergave, taal ([`SettingsDialog.tsx`](app/components/settings/SettingsDialog.tsx#L139))            |
| Eigen toevoegingen        | Contracten ([`contracten.tsx`](app/routes/contracten.tsx#L20)), Klas ([`klas.tsx`](app/routes/klas.tsx)), voorlezen ([`speech.ts`](app/lib/speech.ts#L173))                                                    |

Mock data met echte vaknamen, datums en cijfers, en verzonnen personen
([`app/data/`](app/data/)).

### Verplichte onderdelen

| Onderdeel                                     | Waar en hoe                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| --------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Navigatie met actieve staat + mobiele variant | Desktop: zijnavigatie. De actieve link (`aria-current="page"` van `NavLink`) krijgt een indicatorbalk, een andere weight, een achtergrond én de hoofdkleur, dus nooit enkel kleur ([`SideNav.css`](app/components/nav/SideNav.css#L90)). Gsm: een tabbalk onderaan met een pil achter het actieve icoon ([`TabBar.tsx`](app/components/nav/TabBar.tsx#L31), [`TabBar.css`](app/components/nav/TabBar.css#L33)). De wissel gebeurt op `64rem` ([`AppLayout.css`](app/layouts/AppLayout.css#L5))                                                      |
| Form element dat echt iets doet               | Vakken: een `<form role="search">` met `type="search"` en een radiogroep Jaar. De lijst filtert tijdens het typen (berekend tijdens de render, geen extra state) en een live region meldt het aantal ([`vakken.tsx`](app/routes/vakken.tsx#L44), [filter](app/routes/vakken.tsx#L27), [live region](app/routes/vakken.tsx#L87)). Ook: berichtenfilter ([`berichten.tsx`](app/routes/berichten.tsx#L159)), date en time pickers bij Nieuwe afspraak ([`NewEventDialog.tsx`](app/components/agenda/NewEventDialog.tsx#L166)), selects in Instellingen |
| Datavisualisaties                             | Resultaten per vak ([`ResultsChart.tsx`](app/components/charts/ResultsChart.tsx#L60)), studiepunten-donut ([`DonutChart.tsx`](app/components/charts/DonutChart.tsx#L14)), studiepunten per jaar ([`YearProgressChart.tsx`](app/components/charts/YearProgressChart.tsx#L17)), cijferbalk ([`GradeBar.tsx`](app/components/charts/GradeBar.tsx#L17))                                                                                                                                                                                                 |
| Grid met verschillende soorten inhoud         | Start is een grid van 6 kolommen met `grid-auto-flow: row dense` ([`start.css`](app/routes/start.css#L90)). Er staan 4 verschillende kaarten in ([`start.tsx`](app/routes/start.tsx#L45)): een rooster (Dag) of kalender (Week), een lijst met statussen, een grafiek en een berichtenlijst                                                                                                                                                                                                                                                         |

### Deel 1: Design (Figma)

| Uit de opdracht                              | Waar in het Figma-bestand                                                                                                                                                              |
| -------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Inspiratie eerst, geen UI kit                | Pagina's **Inspiratie** en **Moodboard**                                                                                                                                               |
| Local variables, kleur in 2 lagen            | Collectie **Base** (palet) → collectie **Tokens** (semantisch). Verder Dimensions (spacing, radius), Hoofdkleur, Ruimte en Vak                                                         |
| Light/dark via variable modes                | Tokens heeft de modes **Light** en **Dark**; Hoofdkleur heeft Paars/Blauw/Turquoise/Roze, Ruimte heeft Normaal/Compact                                                                 |
| Components met variants en properties        | Pagina **Componenten**, bv. Knop (variant × state), Tabbalk (state × formaat Desktop/Mobiel)                                                                                           |
| Local text styles op een type scale          | 8 stijlen: `heading/32`, `heading/24`, `heading/20`, `heading/16`, `body/16`, `body/14`, `label/14`, `label/12`. In CSS dezelfde schaal ([`tokens.css`](app/styles/tokens.css#L12))    |
| Auto layout                                  | Alle schermen en componenten, behalve de balken in de grafieken (die staan op een vaste positie)                                                                                       |
| Layers en pagina's                           | Cover, Inspiratie, Moodboard, Componenten (= design system), Desktop                                                                                                                   |
| Accessibility in het design                  | Contrast per paar berekend ([`contrast.md`](../tokens/contrast.md)); status = icoon + tekst + kleur; elk interactief component heeft een Focus-state (bv. Knop, Icoonknop)             |
| Te tonen: light en dark, states, interacties | Pagina **Desktop**: elk scherm in Light en Dark, states als variants (Default, Hover, Focus, Pressed, Disabled), en de 2 interacties als aparte frames (Vak · Opdracht 1–3, Berichten) |

### Deel 2: Frontend

"Kijk altijd eerst of iets native kan": zie de eerste rij van de tabel.

| Vereiste                        | Hoe en waar                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | Les                             |
| ------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------- |
| Eerst native, dan React         | Dialogen: native `<dialog>` geopend met `command="show-modal"` ([`Dialog.tsx`](app/components/ui/Dialog.tsx#L38)). Accordion: `<details name>` ([`ModuleList.css`](app/components/courses/ModuleList.css#L15)). Panelen: `popover="auto"` ([`LayoutPanel.tsx`](app/components/dashboard/LayoutPanel.tsx#L48)). State tonen met `:has()` in plaats van extra classes ([`SwatchPicker.css`](app/components/ui/SwatchPicker.css#L22))                                                                                                                                                                                                                                                                                                                                                                                   | Accessibility, Focus on Forms   |
| Font-size van de gebruiker      | Alle font-sizes en spacing zijn tokens in `rem` ([`tokens.css`](app/styles/tokens.css#L12)), nergens `px` voor tekst. Instellingen → Tekstgrootte zet `font-size: 112.5%` of `125%` op `:root` ([`tokens.css`](app/styles/tokens.css#L447)): een percentage van de browserinstelling, dus die blijft gelden en alles in `rem` schaalt mee                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | Accessibility, CSS Variables    |
| Contrast AA in beide thema's    | Elk tekst- en UI-paar berekend met de WCAG-formule in [`tokens/contrast.md`](../tokens/contrast.md) (in de repo, naast de frontendmap). Een eigen hoofdkleur wordt bij het kiezen getest tegen wit en de achtergrond ([`checkBrandColor`](app/lib/color.ts#L31))                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | Design checklist, Accessibility |
| Toetsenbord en focus            | Skip link naar `<main id="inhoud">` ([`AppLayout.tsx`](app/layouts/AppLayout.tsx#L26)). Globale focusring met `:focus-visible` ([`global.css`](app/styles/global.css#L86)). Na een paginawissel krijgt de `<h1>` de focus met `tabIndex={-1}` ([`FocusHeading.tsx`](app/components/ui/FocusHeading.tsx#L29)), niet bij de eerste keer laden. Start gebruikt `grid-auto-flow: dense`, dat de volgorde op het scherm kan veranderen; `reading-flow: grid-rows` laat de Tab-volgorde dan de rijen op het scherm volgen ([`start.css`](app/routes/start.css#L95))                                                                                                                                                                                                                                                        | Accessibility, Routing          |
| Semantische HTML                | `header`, `nav` met `aria-label` ([`SideNav.tsx`](app/components/nav/SideNav.tsx#L37)), één `main`, per pagina één `<h1>` en een eigen `<title>`. Lijsten zijn `<ul>`/`<ol>`, ook in de grafieken ([`ResultsChart.tsx`](app/components/charts/ResultsChart.tsx#L100)). Tabellen met `<caption>` ([`ResultsCard.tsx`](app/components/dashboard/ResultsCard.tsx#L98))                                                                                                                                                                                                                                                                                                                                                                                                                                                  | Accessibility                   |
| ARIA waar nodig                 | `aria-current="page"` komt van `NavLink` ([`SideNav.tsx`](app/components/nav/SideNav.tsx#L46)) en de CSS stijlt erop ([`SideNav.css`](app/components/nav/SideNav.css#L90)). `aria-pressed` op toggle buttons ([`ToggleGroup.tsx`](app/components/ui/ToggleGroup.tsx#L54)). `aria-invalid` + `aria-describedby` op velden met een fout ([`NewEventDialog.tsx`](app/components/agenda/NewEventDialog.tsx#L133)). `aria-live="polite"` voor zoekresultaten ([`ShareWithDialog.tsx`](app/components/agenda/ShareWithDialog.tsx#L131)). Geen eigen `aria-expanded`: `<details>` ([`ModuleList.tsx`](app/components/courses/ModuleList.tsx#L35)) en een knop met `popovertarget` ([`EditBar.tsx`](app/components/dashboard/EditBar.tsx#L196)) geven open/dicht zelf door aan de accessibility tree (eerste regel van ARIA) | Accessibility                   |
| Tekstalternatief voor grafieken | De SVG zelf is `aria-hidden="true"`, de data staat als HTML-lijst ernaast. `<figure aria-label>` met een `<figcaption>` die de boodschap zegt ([`ResultsChart.tsx`](app/components/charts/ResultsChart.tsx#L72)). Resultaten ook als `<table>` (Start → Resultaten → Tabel, [`ResultsCard.tsx`](app/components/dashboard/ResultsCard.tsx#L97))                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | Data visualisatie, SVG          |
| `prefers-reduced-motion`        | Eén blok zet alle animaties, transitions en view transitions uit ([`global.css`](app/styles/global.css#L797)). Bewegende iconen zetten hun progress op 0 ([`NavIcon.css`](app/components/nav/icons/NavIcon.css#L58)). Het letter-per-letter typen start niet ([`typeText.ts`](app/lib/typeText.ts#L66))                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | Micro interactions              |
| CSS variables in 2 lagen        | Niveau 1, base tokens (`--gray-100`, `--brand-600`): [`tokens.css`](app/styles/tokens.css#L12). Niveau 2, design tokens (`--color-text-default`): [`tokens.css`](app/styles/tokens.css#L224). Niveau 3, component variables die altijd naar een design token wijzen (`--c-card-padding`): [`Card.css`](app/components/ui/Card.css#L3). Namen 1-op-1 gelijk aan de Figma variables (`color/text/default` = `--color-text-default`)                                                                                                                                                                                                                                                                                                                                                                                    | CSS Variables, Design Systems   |
| Light/dark volgens het OS       | `color-scheme: light dark` op `:root` ([`tokens.css`](app/styles/tokens.css#L231)), en elk kleurtoken is `light-dark(licht, donker)` ([`tokens.css`](app/styles/tokens.css#L233)). Instellingen → Thema overschrijft enkel `color-scheme` ([`tokens.css`](app/styles/tokens.css#L331))                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | CSS Variables                   |
| Responsive                      | Desktop: zijnavigatie ([`SideNav.tsx`](app/components/nav/SideNav.tsx)). Gsm: tabbalk onderaan ([`TabBar.tsx`](app/components/nav/TabBar.tsx)). Kaarten passen zich aan hun eigen breedte aan met container queries ([`Card.css`](app/components/ui/Card.css#L8)). Agenda op gsm: horizontaal scrollen per dag met scroll snapping ([`WeekGrid.css`](app/components/agenda/WeekGrid.css#L6))                                                                                                                                                                                                                                                                                                                                                                                                                         | Design checklist                |
| 2 interacties                   | Zie [De 2 interacties](#de-2-interacties)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | Micro interactions              |
| 2 nieuwe CSS features           | `@starting-style` en subgrid, zie [Nieuwe CSS features](#nieuwe-css-features)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | Future CSS features (Leho)      |
| Minstens 1 view transition      | Zie [View transitions](#view-transitions)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | View transitions                |
| Datavisualisatie als eigen SVG  | Zelf getekend in inline SVG, zonder library ([`components/charts/`](app/components/charts/)): Resultaten per vak (Start), studiepunten per jaar en een donut (Studieoverzicht), een cijferbalk (Vak)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | Data visualisatie, SVG          |
| Mock data in een apart bestand  | JSON in [`app/data/`](app/data/), één keer ingelezen en getypeerd in [`data/index.ts`](app/data/index.ts#L3)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | React intro                     |
| Favicon dat ook in dark werkt   | Een SVG met een eigen `@media (prefers-color-scheme: dark)` binnenin ([`favicon.svg`](public/favicon.svg#L10))                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | Accessibility                   |

### Beoordeling (rubric)

| Criterium        | Waar                                                                                                                                                                                                                                                                                                                                                    |
| ---------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Design checklist | Figma. Hoofdkleur paars, nooit groen/rood/oranje (dat zijn system colors); grijzen met een vleugje van de hoofdkleur; type scale en spacing op een 4/8-grid ([`tokens.css`](app/styles/tokens.css#L12)); één icon set (Lucide)                                                                                                                          |
| Local variables  | Figma: Base → Tokens met modes Light/Dark (zie [Deel 1](#deel-1-design-figma))                                                                                                                                                                                                                                                                          |
| Figma file       | Pagina's, components met variants, 8 local text styles (zie [Deel 1](#deel-1-design-figma))                                                                                                                                                                                                                                                             |
| Auto layouts     | Figma (zie [Deel 1](#deel-1-design-figma))                                                                                                                                                                                                                                                                                                              |
| Afwerking        | Niets verspringt: lettertypen worden eerst geladen ([`changeFont`](app/components/settings/SettingsDialog.tsx#L166)), Compacte weergave glijdt (`@property`, [`tokens.css`](app/styles/tokens.css#L357)), elk icoon beweegt bij hover en focus. Zie ook [Ook gebouwd](#ook-gebouwd-uit-figma)                                                           |
| Accessibility    | Zie de tabel bij [Deel 2](#deel-2-frontend)                                                                                                                                                                                                                                                                                                             |
| CSS variables    | 3 niveaus in [`tokens.css`](app/styles/tokens.css#L12), namen gelijk aan Figma; light/dark wisselt enkel de design tokens ([`tokens.css`](app/styles/tokens.css#L231))                                                                                                                                                                                  |
| Code quality     | Eén component per bestand met zijn CSS ernaast, per domein in [`components/`](app/components/); een route per pagina ([`routes.ts`](app/routes.ts)); TypeScript; afgeleide waarden berekend tijdens de render. CSS grid: Start ([`start.css`](app/routes/start.css#L90)), Agenda met subgrid ([`WeekGrid.css`](app/components/agenda/WeekGrid.css#L75)) |
| Interactions     | [De 2 interacties](#de-2-interacties)                                                                                                                                                                                                                                                                                                                   |
| CSS features     | [Nieuwe CSS features](#nieuwe-css-features)                                                                                                                                                                                                                                                                                                             |

### Indienen

- Figma: File → Save As .fig.
- Frontend: een zip van deze map **zonder** `node_modules` (en zonder
  `build`). Opnieuw installeren: `npm install`.
- GitHub: [DewispelaereJosse/eindopdracht-intDesign](https://github.com/DewispelaereJosse/eindopdracht-intDesign).

## Instellingen: wat ze doen en waarom

De doelgroep (zie [Doelgroep en doel](#doelgroep-en-doel)) leest en werkt
niet allemaal op dezelfde manier. Daarom past de student het dashboard
aan zichzelf aan in plaats van omgekeerd. Elke instelling zet één
data-attribuut op `<html>` ([`root.tsx`](app/root.tsx#L44)), en de CSS wisselt
enkel design tokens (→ les CSS Variables). Bewaard in `localStorage`
([`settings.ts`](app/lib/settings.ts#L62)); elke wijziging geldt meteen en
geeft een melding.

| Instelling                            | Wat het doet                                                                                                                                                                                                                                       | Waarom, voor wie                                                                                                                                 |
| ------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| Thema: licht / donker / systeem       | Zet `color-scheme`; elk kleurtoken is `light-dark()` ([`tokens.css`](app/styles/tokens.css#L330)). Systeem volgt het toestel                                                                                                                       | Donker is rustiger 's avonds en voor wie gevoelig is voor fel licht. 3 opties = een radiogroep, geen switch (→ les Focus on Forms)               |
| Hoofdkleur (ook een eigen kleurcode)  | Paars, blauw, turquoise, roze of eigen. Een eigen kleur wordt een hele schaal `brand-100 … 900` met vaste helderheid per stap ([`tokens.css`](app/styles/tokens.css#L198)) en wordt getest op contrast ([`checkBrandColor`](app/lib/color.ts#L31)) | Een eigen dashboard voelt als het jouwe. Nooit groen, rood, oranje of geel: dat zijn system colors (→ les Design checklist)                      |
| Neutrale grijzen                      | De grijzen verliezen hun vleugje hoofdkleur ([`tokens.css`](app/styles/tokens.css#L210))                                                                                                                                                           | Voor wie de getinte grijzen storend vindt, of een kleur slecht ziet                                                                              |
| Hoog contrast (Kleurenschema)         | Subtiele tekst, iconen en randen worden donkerder (licht) of lichter (donker) ([`tokens.css`](app/styles/tokens.css#L395))                                                                                                                         | De standaard haalt AA; dit gaat verder voor slechtziende studenten of een scherm in de zon                                                       |
| Compacte weergave                     | Kleinere witruimte, zie de tabel hieronder ([`tokens.css`](app/styles/tokens.css#L338))                                                                                                                                                            | Meer op één scherm (een klein laptopscherm, of wie liever alles in één blik ziet). Een switch: binair en het geldt meteen (→ les Focus on Forms) |
| Dagen in de agenda (1–7)              | 1–4 dagen starten vandaag, 5–7 op maandag ([`agenda.tsx`](app/routes/agenda.tsx#L104)). Standaard 1 op gsm, 5 op een groter scherm                                                                                                                 | Wie zich snel overweldigd voelt (ADHD), ziet enkel vandaag en morgen; wie vooruit plant, de hele week                                            |
| Lettertype                            | Sama (standaard), Atkinson Hyperlegible, en 3 extra's ([`tokens.css`](app/styles/tokens.css#L408)). Eerst geladen, dan pas gewisseld: niets springt                                                                                                | Atkinson Hyperlegible is gemaakt om letters die op elkaar lijken (I/l/1, O/0) uit elkaar te houden: helpt bij dyslexie en slechtziendheid        |
| Tekstgrootte: normaal / groot / extra | `font-size` 100 %, 112,5 % of 125 % op `:root` ([`tokens.css`](app/styles/tokens.css#L447)). Alles in `rem` schaalt mee, ook de witruimte                                                                                                          | Een percentage, geen px: de lettergrootte van de browser blijft gelden (→ les Accessibility)                                                     |
| Voorleesmodus                         | Bij elke kaart een knop Voorlezen; de zin en het woord dat klinkt worden gemarkeerd ([`speech.ts`](app/lib/speech.ts#L173))                                                                                                                        | Luisteren én meelezen helpt bij dyslexie en vermoeide ogen. Een knop per kaart, geen automatisch geluid                                          |
| Taal                                  | Wordt bewaard, maar de app is enkel in het Nederlands (de vertaling is niet gebouwd)                                                                                                                                                               | Toont waar de keuze hoort (Figma); `lang="nl"` blijft juist voor een screenreader                                                                |
| Standaardinstellingen herstellen      | Alles terug naar de standaard, ook de indeling van Start, na een bevestiging                                                                                                                                                                       | Wie te veel aanpaste of iets uitprobeerde, raakt nooit vast                                                                                      |

**Compacte weergave in cijfers.** Elke laag witruimte heeft een eigen token
(gestalt: wat samenhoort staat dichter bij elkaar, → les Design herhaling).
Compact maakt ze allemaal kleiner, maar de verhouding blijft: elke laag is
nog altijd minstens het dubbele van de laag erin, dus de groepen blijven
herkenbaar.

| Token             | Waarvoor                            | Normaal | Compact | Factor |
| ----------------- | ----------------------------------- | ------: | ------: | -----: |
| `--space-field`   | label en zijn veld                  |     8px |     4px |      ½ |
| `--space-stack`   | items in één groep                  |    24px |    16px |      ⅔ |
| `--space-section` | groepen met een eigen titel         |    48px |    32px |      ⅔ |
| `--space-card`    | binnenkant van een kaart            |    24px |    16px |      ⅔ |
| `--space-layout`  | tussen kaarten en tot de schermrand |    24px |    16px |      ⅔ |

De overgang glijdt (`@property`, [`tokens.css`](app/styles/tokens.css#L357)).
Instellingen zelf doet niet mee: anders verschuift de schakelaar onder je
cursor op het moment dat je hem omzet
([`SettingsDialog.css`](app/components/settings/SettingsDialog.css#L1)).

## Ook gebouwd (uit Figma)

- **Kaarten aanpassen** op Start
  ([`start.tsx`](app/routes/start.tsx#L75)):
  - Een kaart kiezen: klik erop; nog eens klikken heft de keuze op. Gekozen =
    volle rand + hoekpunten.
  - Verplaatsen: sleep de kaart naar een andere plaats.
  - Schalen: trek aan een hoekpunt, zoals in Figma
    ([`ResizeEdges.tsx`](app/components/dashboard/ResizeEdges.tsx#L109)).
    Breedte ⅓, ½, ⅔ of alles; hoogte 1, 2 of 3 rijen. Tijdens het trekken
    volgt de kaart de pointer, na het loslaten glijdt ze naar het
    dichtstbijzijnde formaat.
  - Zonder slepen: "Formaat" in de bewerkbalk opent een paneel met breedte,
    hoogte en plaats (Eerder/Later); op gsm Klein of Groot.
  - Gsm en tablet: geen scrollvak in een kaart (op touch scrolt je duim
    dan de lijst in plaats van de pagina). Opdrachten op Klein (standaard
    via de indeling Compact): dicht, enkel de kop en "Toon alle 6
    opdrachten", die de kaart als een lade openklapt (`aria-expanded`,
    [`ShowAllButton.tsx`](app/components/dashboard/ShowAllButton.tsx)).
    Lesrooster toont altijd de hele dag (geen Week), Resultaten enkel de
    tabel (geen balken), Berichten enkel de ongelezen berichten.
  - De bewerkbalk sleep je vrij over het scherm, of verschuif je met de
    pijltjestoetsen op de greep ([`EditBar.tsx`](app/components/dashboard/EditBar.tsx#L126)).
- **Resultaten per vak** toont wat past in het gekozen formaat
  ([`useFitCount.ts`](app/lib/useFitCount.ts#L19)). Past het niet, dan vallen
  de hoogste gemiddelden weg en staat er "+2 vakken in Tabel".
- **Agenda**: wat tegelijk valt, staat naast elkaar
  ([`placeSideBySide`](app/lib/overlap.ts#L29)). Klik op een item voor de
  details; eigen afspraken kan je aanpassen of verwijderen (met bevestiging).
  Een afspraak voor de hele dag staat bovenaan, bij de deadlines.
- **Dagen in de agenda** (Instellingen): 1–4 dagen starten vandaag, 5–7 op
  maandag ([`agenda.tsx`](app/routes/agenda.tsx#L104)). Niet zelf gekozen:
  1 dag op gsm, 5 op een groter scherm ([`agendaDays.ts`](app/lib/agendaDays.ts)).
- **Agenda delen**: 4 dialogen ([`ShareAgenda.tsx`](app/components/agenda/ShareAgenda.tsx#L20)).
  "Delen met iemand" gebruikt checkboxes, want je bevestigt met een knop
  ([`ShareWithDialog.tsx`](app/components/agenda/ShareWithDialog.tsx#L37)).
  "Delen aanpassen" gebruikt switches, want dat geldt meteen
  ([`ShareEditDialog.tsx`](app/components/agenda/ShareEditDialog.tsx#L65)).
  Intrekken vraagt een bevestiging (→ les Focus on Forms).
- **Contracten**: ondertekenen, bekijken, downloaden, opladen en verwijderen
  ([`contracten.tsx`](app/routes/contracten.tsx#L20)).
- **Voorlezen**: de stemmen van het toestel (Web Speech API), zin per zin
  ([`speakElement`](app/lib/speech.ts#L173)). Meelezen zoals op Leho: de zin
  krijgt een lichte accentkleur, het woord dat klinkt een volle
  ([CSS Custom Highlight API](app/lib/speech.ts#L148)).
- **Instellingen** (wat en waarom: zie [hierboven](#instellingen-wat-ze-doen-en-waarom)):
  thema, hoofdkleur (ook een eigen kleur), compacte
  weergave, tekstgrootte, lettertype en voorlezen. Elke wijziging geeft een
  melding; hoogstens 4 tegelijk, de oudere vervagen
  ([`MAX_TOASTS`](app/context/ToastContext.tsx#L17)). Een ander lettertype:
  het wordt eerst geladen, de dialoog maakt vloeiend plaats en daarna
  verschijnt alle tekst letter per letter
  ([`changeFont`](app/components/settings/SettingsDialog.tsx#L166),
  [`typeText.ts`](app/lib/typeText.ts#L64)).
- **Standaardinstellingen herstellen** onderaan Instellingen
  ([knop](app/components/settings/SettingsDialog.tsx#L478)). Eerst
  bevestigen; daarna gaan de instellingen ([`DEFAULT_SETTINGS`](app/lib/settings.ts#L47))
  én de indeling van Start ([`DEFAULT_DASHBOARD`](app/lib/dashboard.ts#L70))
  terug naar de standaard ([`resetSettings`](app/components/settings/SettingsDialog.tsx#L215)).
- **Bewegende iconen** ([`components/nav/icons/`](app/components/nav/icons/)):
  bij hover, toetsenbordfocus of indrukken gaat de deur van Start open, valt
  het kalenderblad, draait het tandwiel één tand … Enkel CSS: de link zet één
  variabele `--c-nav-icon-progress` op 1, elk stuk rekent daarmee zijn
  `translate`/`rotate`/`scale` uit ([`NavIcon.css`](app/components/nav/icons/NavIcon.css#L14)).
  Het herstel-icoon maakt een zweepslag: twee `@property`-tellers met elk een
  eigen easing, de staart loopt voor op de punt
  ([`RotateCcwIcon.css`](app/components/nav/icons/RotateCcwIcon.css#L27)).
