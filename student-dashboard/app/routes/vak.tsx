import { Calendar, GraduationCap, User } from 'lucide-react'
import { ViewTransition } from 'react'
import { Outlet, useOutletContext, useParams } from 'react-router'
import { ButtonLink } from '~/components/ui/Button'
import { PageHeader } from '~/components/ui/PageHeader'
import { findCourse, findCourseContent } from '~/data'
import type { Course, CourseContent } from '~/data/types'
import { CourseIcon } from '~/components/courses/CourseIcon'
import './vak.css'

interface CourseOutletContext {
  course: Course
  content: CourseContent
}

/** De kindroutes (overzicht, opdracht, toets) lezen het vak hiermee */
export function useCourse() {
  return useOutletContext<CourseOutletContext>()
}

/**
 * Vakpagina (Figma: 'Vak'). De kop blijft staan, eronder wisselt de
 * <Outlet />: het overzicht, of een opdracht- of toetspaneel.
 */
export default function CoursePage() {
  const { courseId } = useParams()
  const course = findCourse(courseId)
  const content = findCourseContent(courseId)

  // Bestaat het vak niet: een nette melding, geen crash (→ les Routing)
  if (!course || !content) {
    return (
      <>
        <title>Vak niet gevonden · Mijn studie</title>
        <PageHeader title="Vak niet gevonden" />
        <p>Er is geen vak met de code “{courseId}”.</p>
        <p>
          <ButtonLink to="/vakken">Naar alle vakken</ButtonLink>
        </p>
      </>
    )
  }

  return (
    <>
      {/* De <title> staat in de kindroutes (overzicht, opdracht, toets) */}
      <PageHeader
        title={course.name}
        icon={
          <span className="p-vak__icon">
            <CourseIcon name={course.icon} />
          </span>
        }
      />
      <div className="p-vak__intro">
        <ul className="p-vak__meta">
          <li>
            <User aria-hidden="true" />
            <span className="visually-hidden">Docent: </span>
            {course.teacher}
          </li>
          <li>
            <Calendar aria-hidden="true" />
            <span className="visually-hidden">Lessen: </span>
            {content.schedule}
          </li>
          <li>
            <GraduationCap aria-hidden="true" />
            {course.year}e jaar · {course.credits} studiepunten
          </li>
        </ul>
        <p>{content.description}</p>
      </div>
      {/* Eigen boundary: een opdracht openen animeert enkel dit deel (de rij
          morpht naar het paneel), niet de hele pagina. Zonder deze boundary
          zou de paginawissel op <main> mee animeren: dat gaf het haperen. */}
      <ViewTransition default="none">
        <div className="p-vak__outlet">
          <Outlet context={{ course, content } satisfies CourseOutletContext} />
        </div>
      </ViewTransition>
    </>
  )
}
