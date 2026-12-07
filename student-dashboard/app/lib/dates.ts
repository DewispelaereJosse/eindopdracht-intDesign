// Datums en tijden in het Nederlands.
// De mock data speelt zich af op donderdag 19 november 2026 om 09:15, dus
// "vandaag" en "nu" komen hier vandaan en niet van de klok van de computer.
// Datums in de data zijn lokale tijd ("2026-11-19T08:30:00+01:00"): we lezen
// datum en uur rechtstreeks uit de tekst. Zo is het overal hetzelfde,
// ook bij een andere tijdzone.

export const TODAY = '2026-11-19'
export const NOW = '2026-11-19T09:15:00+01:00'

const DAYS_SHORT = ['zo', 'ma', 'di', 'wo', 'do', 'vr', 'za']
const DAYS_LONG = [
  'zondag',
  'maandag',
  'dinsdag',
  'woensdag',
  'donderdag',
  'vrijdag',
  'zaterdag',
]
const MONTHS_SHORT = [
  'jan',
  'feb',
  'mrt',
  'apr',
  'mei',
  'jun',
  'jul',
  'aug',
  'sep',
  'okt',
  'nov',
  'dec',
]
const MONTHS_LONG = [
  'januari',
  'februari',
  'maart',
  'april',
  'mei',
  'juni',
  'juli',
  'augustus',
  'september',
  'oktober',
  'november',
  'december',
]

/** "2026-11-19T08:30:00+01:00" → "2026-11-19" */
export function dayOf(iso: string) {
  return iso.slice(0, 10)
}

/** "2026-11-19T08:30:00+01:00" → "08:30" */
export function timeOf(iso: string) {
  return iso.slice(11, 16)
}

/** Minuten sinds middernacht, om items in de agenda te plaatsen */
export function minutesOf(iso: string) {
  const [hours, minutes] = timeOf(iso).split(':').map(Number)
  return hours * 60 + minutes
}

function parts(day: string) {
  const [year, month, date] = day.split('-').map(Number)
  return { year, month, date }
}

function toUtc(day: string) {
  const { year, month, date } = parts(day)
  return new Date(Date.UTC(year, month - 1, date))
}

export function addDays(day: string, amount: number) {
  const result = toUtc(day)
  result.setUTCDate(result.getUTCDate() + amount)
  return result.toISOString().slice(0, 10)
}

/** 0 = zondag … 6 = zaterdag */
export function weekdayOf(day: string) {
  return toUtc(day).getUTCDay()
}

export function mondayOf(day: string) {
  const weekday = weekdayOf(day)
  return addDays(day, weekday === 0 ? -6 : 1 - weekday)
}

/** ISO-weeknummer (week 1 = de week met de eerste donderdag van het jaar) */
export function isoWeek(day: string) {
  const date = toUtc(day)
  const weekday = (date.getUTCDay() + 6) % 7 // ma = 0
  date.setUTCDate(date.getUTCDate() - weekday + 3) // donderdag van die week
  const firstThursday = new Date(Date.UTC(date.getUTCFullYear(), 0, 4))
  const diffDays = (date.getTime() - firstThursday.getTime()) / 86_400_000
  return 1 + Math.round((diffDays - 3 + ((firstThursday.getUTCDay() + 6) % 7)) / 7)
}

export function capitalize(text: string) {
  return text.charAt(0).toUpperCase() + text.slice(1)
}

/** "2026-11-20" → "vr 20 nov" */
export function formatShortDate(day: string) {
  const { month, date } = parts(day)
  return `${DAYS_SHORT[weekdayOf(day)]} ${date} ${MONTHS_SHORT[month - 1]}`
}

/** "2026-10-12" → "12 okt 2026" (Figma 'Contractrij') */
export function formatDayMonthYear(day: string) {
  const { year, month, date } = parts(day)
  return `${date} ${MONTHS_SHORT[month - 1]} ${year}`
}

/** "2026-11-19" → "donderdag 19 november" */
export function formatLongDate(day: string) {
  const { month, date } = parts(day)
  return `${DAYS_LONG[weekdayOf(day)]} ${date} ${MONTHS_LONG[month - 1]}`
}

export function formatMonth(day: string) {
  return MONTHS_LONG[parts(day).month - 1]
}

/** "2026-11-19" → "nov" (waar weinig plaats is, bv. de agenda op gsm) */
export function formatMonthShort(day: string) {
  return MONTHS_SHORT[parts(day).month - 1]
}

export function formatWeekdayShort(day: string) {
  return capitalize(DAYS_SHORT[weekdayOf(day)])
}

export function dayOfMonth(day: string) {
  return parts(day).date
}

/** "Vandaag", "Morgen" of "Gisteren", anders null */
export function relativeDay(day: string) {
  if (day === TODAY) return 'Vandaag'
  if (day === addDays(TODAY, 1)) return 'Morgen'
  if (day === addDays(TODAY, -1)) return 'Gisteren'
  return null
}

/**
 * "Morgen · vr 20 nov · 08:30" of "Wo 18 nov · 12:00".
 * Enkel Vandaag en Morgen (Figma 'Opdracht'): een gemiste deadline toont
 * gewoon de datum, de badge "Te laat" zegt al dat ze voorbij is.
 */
export function formatDeadline(iso: string) {
  const day = dayOf(iso)
  const relative = day >= TODAY ? relativeDay(day) : null
  const date = `${formatShortDate(day)} · ${timeOf(iso)}`
  return relative ? `${relative} · ${date}` : capitalize(date)
}

/** "Vandaag · 10:45" of "Di 24 nov · 08:30" */
export function formatMoment(iso: string) {
  const day = dayOf(iso)
  const label = relativeDay(day) ?? capitalize(formatShortDate(day))
  return `${label} · ${timeOf(iso)}`
}

/** Tijd in een berichtenlijst: "07:45", "Gisteren" of "Di 17 nov" */
export function formatMessageTime(iso: string) {
  const day = dayOf(iso)
  if (day === TODAY) return timeOf(iso)
  if (day === addDays(TODAY, -1)) return 'Gisteren'
  return capitalize(formatShortDate(day))
}

export function isBefore(a: string, b: string) {
  return new Date(a).getTime() < new Date(b).getTime()
}

export function isNowBetween(start: string, end: string) {
  return !isBefore(NOW, start) && isBefore(NOW, end)
}

/** 15.5 → "15,5" */
export function formatNumber(value: number) {
  return String(value).replace('.', ',')
}

/** Groet volgens het uur van NOW */
export function greeting() {
  const hour = Number(timeOf(NOW).slice(0, 2))
  if (hour < 12) return 'Goedemorgen'
  if (hour < 18) return 'Goedemiddag'
  return 'Goedenavond'
}
