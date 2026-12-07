// Voorlezen met de Web Speech API van de browser (geen package nodig).
// Privacy: enkel een stem die lokaal draait (localService). Sommige stemmen
// sturen de tekst naar een server; die slaan we over.
//
// Meelezen (zoals de voorleesfunctie op Leho): de zin die gelezen wordt
// krijgt een lichte accentkleur, het woord dat nu klinkt een volle. Dat
// gebeurt met de CSS Custom Highlight API: de browser kleurt een stuk
// tekst (een Range) zonder dat er een <span> in de DOM komt. React merkt
// er dus niets van. De kleuren staan in global.css (::highlight).

const SENTENCE = 'voorlezen-zin'
const WORD = 'voorlezen-woord'

/** Telt elke voorlezing: zo weten we welke nog de huidige is */
let currentReading = 0

/** Geschat spreektempo (± 15 letters per seconde) en de timers die het
    volgende woord aanduiden als de stem geen grens per woord geeft */
const MS_PER_CHAR = 65
let wordTimers: number[] = []

function stopWordTimers() {
  wordTimers.forEach(id => window.clearTimeout(id))
  wordTimers = []
}

export function canSpeak() {
  return typeof window !== 'undefined' && 'speechSynthesis' in window
}

function localDutchVoice() {
  const voices = window.speechSynthesis.getVoices().filter(v => v.localService)
  return (
    voices.find(v => v.lang.toLowerCase().startsWith('nl')) ??
    voices.find(v => v.default) ??
    voices[0]
  )
}

/** Een stuk tekst uit de pagina: de tekstnode en waar hij begint in de
    voorgelezen tekst */
interface Piece {
  node: Text
  start: number
  end: number
}

/** Tekst die je niet ziet, lezen we ook niet voor (zoals innerText) */
function isVisible(node: Text) {
  const parent = node.parentElement
  if (!parent || parent.closest('script, style, [aria-hidden="true"]')) {
    return false
  }
  return parent.checkVisibility?.({ visibilityProperty: true }) ?? true
}

/** Het blok (p, li, h2 …) waarin de tekst staat: tussen twee blokken
    komt een nieuwe regel, binnen een blok plakt de tekst gewoon aan */
function blockOf(node: Text) {
  let element = node.parentElement
  while (element && getComputedStyle(element).display.startsWith('inline')) {
    element = element.parentElement
  }
  return element
}

/**
 * Alle zichtbare tekst van het element, als één string, plus waar elk stuk
 * vandaan komt. Zo kunnen we een positie in de gesproken tekst terugvinden
 * in de pagina.
 */
function collectText(root: Element) {
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT)
  const pieces: Piece[] = []
  let text = ''
  let previousBlock: Element | null = null

  for (let node = walker.nextNode(); node; node = walker.nextNode()) {
    const textNode = node as Text
    if (!textNode.data.trim() || !isVisible(textNode)) continue
    const block = blockOf(textNode)
    if (text && block !== previousBlock) text += '\n'
    previousBlock = block
    pieces.push({
      node: textNode,
      start: text.length,
      end: text.length + textNode.data.length,
    })
    text += textNode.data
  }
  return { text, pieces }
}

/** Positie in de voorgelezen tekst → plek in een tekstnode */
function pointAt(pieces: Piece[], offset: number, isEnd: boolean) {
  for (const piece of pieces) {
    // Een positie op het einde van een stuk hoort bij dat stuk als het
    // het einde van een Range is, anders bij het volgende stuk
    if (offset < piece.end || (isEnd && offset === piece.end)) {
      return {
        node: piece.node,
        offset: Math.max(0, offset - piece.start),
      }
    }
  }
  return null
}

function rangeOf(pieces: Piece[], start: number, end: number) {
  const from = pointAt(pieces, start, false)
  const to = pointAt(pieces, end, true)
  if (!from || !to) return null
  const range = new Range()
  range.setStart(from.node, from.offset)
  range.setEnd(to.node, to.offset)
  return range
}

/**
 * De zinnen van de tekst. Intl.Segmenter kent de Nederlandse zinsgrenzen;
 * een nieuwe regel (een ander blok, bv. een titel zonder punt) is ook een
 * grens. Elke zin wordt een aparte uitspraak: zo weten we altijd welke
 * zin gelezen wordt, ook als de stem geen woordposities doorgeeft.
 */
function sentencesOf(text: string) {
  const segmenter = new Intl.Segmenter('nl', { granularity: 'sentence' })
  const sentences: { start: number; end: number }[] = []
  for (const { segment, index } of segmenter.segment(text)) {
    let start = index
    for (const line of segment.split('\n')) {
      const trimmed = line.trim()
      if (trimmed) {
        const lineStart = start + line.indexOf(trimmed)
        sentences.push({ start: lineStart, end: lineStart + trimmed.length })
      }
      start += line.length + 1
    }
  }
  return sentences
}

function canHighlight() {
  return typeof CSS !== 'undefined' && 'highlights' in CSS
}

function mark(name: string, range: Range | null) {
  if (!canHighlight()) return
  if (range) CSS.highlights.set(name, new Highlight(range))
  else CSS.highlights.delete(name)
}

function clearMarks() {
  stopWordTimers()
  mark(SENTENCE, null)
  mark(WORD, null)
}

/** De zin in beeld houden als hij in een scrollende lijst staat */
function keepInView(range: Range) {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  range.startContainer.parentElement?.scrollIntoView({
    block: 'nearest',
    behavior: reduce ? 'auto' : 'smooth',
  })
}

/**
 * Leest de tekst van een element voor en duidt intussen aan wat er gelezen
 * wordt. onEnd volgt als het voorlezen klaar is of stopt.
 * Geeft false terug als er geen lokale stem is: dan lezen we niet voor,
 * in plaats van een online stem te gebruiken.
 */
export function speakElement(root: Element, onEnd?: () => void) {
  if (!canSpeak()) return false
  stopSpeaking()
  const voice = localDutchVoice()
  if (!voice) return false

  const { text, pieces } = collectText(root)
  const sentences = sentencesOf(text)
  if (sentences.length === 0) return false

  // Welke voorlezing is de huidige? Stop je de vorige om een nieuwe te
  // starten, dan komt haar 'gestopt'-event pas later binnen: dat mag de
  // markering van de nieuwe niet wissen.
  const reading = ++currentReading
  const isCurrent = () => reading === currentReading

  // Eén keer onEnd, ook als stoppen meerdere events geeft
  let finished = false
  function finish() {
    if (finished) return
    finished = true
    if (isCurrent()) clearMarks()
    onEnd?.()
  }

  sentences.forEach((sentence, i) => {
    const utterance = new SpeechSynthesisUtterance(
      text.slice(sentence.start, sentence.end),
    )
    utterance.lang = voice.lang
    utterance.voice = voice

    utterance.onstart = () => {
      if (!isCurrent()) return
      const range = rangeOf(pieces, sentence.start, sentence.end)
      stopWordTimers()
      mark(SENTENCE, range)
      mark(WORD, null)
      if (range) keepInView(range)
    }

    // Het woord dat nu klinkt (als de stem woordposities doorgeeft)
    utterance.onboundary = event => {
      if (event.name !== 'word' || !isCurrent()) return
      const start = sentence.start + event.charIndex
      const span = text.slice(start, start + (event.charLength || 0))
      // Sommige stemmen geven bij een datum of getal ('Donderdag 19
      // november') één grens door voor alle woorden samen. Dan schuiven we
      // zelf van woord naar woord, op een geschat tempo per letter.
      const words = [
        ...(span.trim() ? span : text.slice(start)).matchAll(/\S+/g),
      ]
      const group = span.trim() ? words : words.slice(0, 1)
      stopWordTimers()
      group.forEach(word => {
        const from = start + (word.index ?? 0)
        const show = () =>
          mark(WORD, rangeOf(pieces, from, from + word[0].length))
        if (word.index === 0) show()
        else
          wordTimers.push(
            window.setTimeout(show, (word.index ?? 0) * MS_PER_CHAR),
          )
      })
    }

    utterance.onerror = finish
    if (i === sentences.length - 1) utterance.onend = finish
    window.speechSynthesis.speak(utterance)
  })
  return true
}

export function stopSpeaking() {
  currentReading++
  if (canSpeak()) window.speechSynthesis.cancel()
  clearMarks()
}
