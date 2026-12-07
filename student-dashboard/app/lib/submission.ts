import type { Assignment, Attempt } from '~/data/types'
import { dayOf, formatShortDate, timeOf } from './dates'

// 'Inzending downloaden' moet iets doen, maar er is geen server en dus geen
// echt bestand (mock data). We maken in de browser een tekstbestand dat op
// een inzending lijkt en laten de browser het opslaan.

interface SubmissionText {
  assignment: Assignment
  attempt: Attempt
  courseName: string
  studentName: string
  group: string
}

/** Een fictieve inzending: kop met de gegevens, dan een korte 'opdracht' */
function buildText({
  assignment,
  attempt,
  courseName,
  studentName,
  group,
}: SubmissionText) {
  const line = '─'.repeat(60)
  return [
    assignment.title.toUpperCase(),
    line,
    `Vak:        ${courseName}`,
    `Student:    ${studentName} (${group})`,
    `Bestand:    ${attempt.file}`,
    `Poging:     ${attempt.nr}`,
    `Ingediend:  ${formatShortDate(dayOf(attempt.submittedAt))} om ${timeOf(attempt.submittedAt)}`,
    line,
    '',
    '1. Opdracht',
    assignment.description,
    '',
    '2. Aanpak',
    'Eerst heb ik de opdracht opgesplitst in kleine stappen en per stap',
    'genoteerd wat klaar moest zijn. Daarna heb ik een eerste versie gemaakt',
    'en die getest met twee medestudenten. Hun opmerkingen staan hieronder.',
    '',
    '3. Feedback van medestudenten',
    '- "De volgorde is logisch, maar de titels mogen duidelijker."',
    '- "Ik zocht even naar de belangrijkste knop."',
    '',
    '4. Aanpassingen',
    '- Titels herschreven zodat ze zeggen wat je er vindt.',
    '- De belangrijkste actie staat nu bovenaan en valt meer op.',
    '',
    '5. Reflectie',
    'Wat goed ging: plannen in kleine stappen. Volgende keer test ik vroeger,',
    'want de feedback van medestudenten leverde de grootste verbeteringen op.',
    '',
    line,
    'Voorbeeldbestand: fictieve inhoud, gemaakt in de browser (geen server).',
  ].join('\n')
}

/**
 * Downloadt de inzending als .txt-bestand, zoals een echte bijlage: geen
 * nieuw tabblad en geen blob:-adres in de adresbalk. De naam volgt het
 * ingediende bestand (wireframes-v2.pdf → wireframes-v2.txt).
 */
export function downloadSubmission(details: SubmissionText) {
  const blob = new Blob([buildText(details)], {
    type: 'text/plain;charset=utf-8',
  })
  const url = URL.createObjectURL(blob)
  // Een tijdelijke link buiten de pagina (niet in de DOM van React): het
  // download-attribuut laat de browser het bestand opslaan in plaats van
  // het te openen
  const link = document.createElement('a')
  link.href = url
  link.download = details.attempt.file.replace(/\.\w+$/, '.txt')
  link.click()
  // De download is gestart: het adres mag meteen weer vrij
  URL.revokeObjectURL(url)
}
