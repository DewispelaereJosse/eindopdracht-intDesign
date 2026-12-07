import { Search } from 'lucide-react'
import { useState } from 'react'
import { CourseCard } from '~/components/courses/CourseCard'
import { PageHeader } from '~/components/ui/PageHeader'
import '~/components/ui/form.css'
import { courses } from '~/data'
import './vakken.css'

type YearFilter = 'alle' | '1' | '2'

const YEARS: { value: YearFilter; label: string }[] = [
  { value: 'alle', label: 'Alle jaren' },
  { value: '1', label: '1e jaar' },
  { value: '2', label: '2e jaar' },
]

/**
 * Vakken: zoeken en filteren op jaar (Figma: 'Vakken').
 * State = enkel wat de student intypt en kiest. De gefilterde lijst wordt
 * tijdens het renderen berekend, niet in extra state (→ les React intro).
 */
export default function CoursesPage() {
  const [query, setQuery] = useState('')
  const [year, setYear] = useState<YearFilter>('alle')

  const search = query.trim().toLowerCase()
  const visible = courses.filter(
    course =>
      (year === 'alle' || String(course.year) === year) &&
      (course.name.toLowerCase().includes(search) ||
        course.teacher.toLowerCase().includes(search)),
  )
  const totalCredits = courses.reduce((sum, course) => sum + course.credits, 0)

  return (
    <>
      <title>Vakken · Mijn studie</title>
      <PageHeader
        eyebrow={`Academiejaar 2026–2027 · ${courses.length} vakken · ${totalCredits} studiepunten`}
        title="Vakken"
      />

      {/* Een form, zodat Enter werkt; filteren gebeurt al tijdens het typen */}
      <form
        role="search"
        className="p-vakken__filters"
        onSubmit={event => event.preventDefault()}
      >
        <div className="c-field p-vakken__search">
          <label htmlFor="zoek-vak" className="c-field__label">
            Zoek een vak
          </label>
          <div className="p-vakken__search-input">
            <Search aria-hidden="true" />
            <input
              id="zoek-vak"
              name="zoek"
              type="search"
              className="c-input"
              placeholder="Vaknaam of docent"
              value={query}
              onChange={event => setQuery(event.target.value)}
            />
          </div>
        </div>

        <fieldset className="c-fieldset">
          <legend className="c-fieldset__legend">Jaar</legend>
          <div className="p-vakken__years">
            {YEARS.map(option => (
              <label key={option.value} className="p-vakken__year">
                <input
                  type="radio"
                  name="jaar"
                  value={option.value}
                  checked={year === option.value}
                  onChange={() => setYear(option.value)}
                />
                {option.label}
              </label>
            ))}
          </div>
        </fieldset>
      </form>

      {/* Live region: staat altijd in de DOM, de tekst verandert */}
      <p className="visually-hidden" aria-live="polite">
        {visible.length} {visible.length === 1 ? 'vak' : 'vakken'} gevonden
      </p>

      {visible.length > 0 ? (
        <ul className="p-vakken__grid">
          {visible.map(course => (
            <li key={course.id}>
              <CourseCard course={course} />
            </li>
          ))}
        </ul>
      ) : (
        <p className="p-vakken__empty">
          Geen vakken gevonden voor “{query}”. Probeer een andere naam of kies
          “Alle jaren”.
        </p>
      )}
    </>
  )
}
