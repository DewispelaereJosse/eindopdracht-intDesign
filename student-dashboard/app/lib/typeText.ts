// Alle tekst op het scherm verschijnt letter per letter, alsof ze getypt
// wordt (na een ander lettertype, zie settings.ts).
//
// Hoe: de CSS Custom Highlight API. Die geeft stukken tekst (ranges) een
// stijl via ::highlight(naam) in global.css, zonder de DOM te veranderen:
// geen extra <span> per letter, dus React merkt er niets van. En enkel de
// letters veranderen: kaders, kleurstalen en iconen blijven gewoon staan.
//
// Elke letter vervaagt in 5 stapjes van onzichtbaar naar zijn eigen kleur
// (highlights 'typen-0' … 'typen-4'). Letter 2 begint iets na letter 1.
//
// De waarde ín een veld (de gekozen optie van een <select>, de tekst in
// een <input>) is geen tekst in de DOM: die typt niet. Ze verdwijnt ook
// niet: de view transition van de dialoog laat de oude waarde (oud
// lettertype) op dezelfde plek in de nieuwe overvloeien (global.css).

/** Stapjes in de fade, elk een ::highlight in global.css */
const STAGES = 5
/** Tijd tussen 2 letters: snel genoeg om niet te wachten */
const LETTER_MS = 18
/** Een lange tekst typt sneller: elk stuk tekst is hoogstens zo lang bezig */
const MAX_TYPING_MS = 700

/** Een duur uit de motion tokens (bv. '300ms'), zodat CSS en JS gelijk lopen */
function durationToken(name: string) {
  const value = getComputedStyle(document.documentElement).getPropertyValue(
    name,
  )
  return parseFloat(value) || 0
}

/** Is dit element te zien (niet verborgen, en op het scherm)? */
function isVisible(element: Element) {
  if (element.closest('script, style, noscript, template, title')) return false
  // Een component kan zeggen: mijn tekst niet (bv. de nieuwste melding)
  if (element.closest('[data-niet-typen]')) return false
  if (!element.checkVisibility()) return false
  const rect = element.getBoundingClientRect()
  return rect.bottom > 0 && rect.top < innerHeight && rect.width > 0
}

function isVisibleText(node: Text) {
  const parent = node.parentElement
  return parent !== null && node.data.trim() !== '' && isVisible(parent)
}

/** Alle zichtbare stukken tekst in de pagina (enkel lezen, niets wijzigen) */
function findVisibleText() {
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT)
  const nodes: Text[] = []
  while (walker.nextNode()) {
    const node = walker.currentNode as Text
    if (isVisibleText(node)) nodes.push(node)
  }
  return nodes
}

/**
 * Start het typen. Geeft een functie terug die het stopt en alle letters
 * meteen toont (voor de opruimfunctie van een effect).
 * Roep dit op in een layout effect: dan is de tekst al verborgen vóór de
 * browser het nieuwe beeld tekent (en vóór de view transition het vastlegt).
 */
export function typeText(): () => void {
  // Reduced motion of een oude browser: de tekst staat er gewoon meteen
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return () => {}
  if (!('highlights' in CSS)) return () => {}

  // Eerst maakt de dialoog plaats (view transition, duur 'normaal'),
  // daarna begint het typen. Elke letter vervaagt in 'snel'.
  const delay = durationToken('--motion-duration-normaal')
  const fade = durationToken('--motion-duration-snel')

  const stages = Array.from({ length: STAGES }, (_, index) => {
    const highlight = new Highlight()
    CSS.highlights.set(`typen-${index}`, highlight)
    return highlight
  })

  const texts = findVisibleText().map(node => ({
    node,
    letterMs: Math.min(LETTER_MS, MAX_TYPING_MS / node.length),
  }))
  const start = performance.now()
  let frame = 0

  // Elke frame: per stuk tekst berekenen welke letters in welk stapje
  // zitten. De letters ervoor zijn al helemaal zichtbaar (geen highlight).
  function paint(now: number) {
    const elapsed = now - start - delay
    stages.forEach(highlight => highlight.clear())
    let busy = false

    for (const { node, letterMs } of texts) {
      const length = node.length
      let rangeStart = 0
      let rangeStage = -1

      for (let index = 0; index <= length; index++) {
        // Hoe ver deze letter is: 0 = onzichtbaar, 1 = helemaal zichtbaar
        const progress = (elapsed - index * letterMs) / fade
        const stage =
          index === length
            ? -2 // einde: sluit de laatste range af
            : progress >= 1
              ? -1 // klaar: geen highlight
              : Math.max(0, Math.floor(progress * STAGES))
        if (stage !== rangeStage) {
          if (rangeStage >= 0) {
            stages[rangeStage].add(
              new StaticRange({
                startContainer: node,
                startOffset: rangeStart,
                endContainer: node,
                endOffset: index,
              }),
            )
            busy = true
          }
          rangeStart = index
          rangeStage = stage
        }
      }
    }

    if (busy) frame = requestAnimationFrame(paint)
    else stop()
  }

  function stop() {
    cancelAnimationFrame(frame)
    stages.forEach((_, index) => CSS.highlights.delete(`typen-${index}`))
  }

  paint(start)
  return stop
}
