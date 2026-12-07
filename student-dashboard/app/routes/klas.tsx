import { MailIcon } from '~/components/nav/icons/MailIcon'
import { SendIcon } from '~/components/nav/icons/SendIcon'
import { useState } from 'react'
import { Link } from 'react-router'
import { personFromLabel, NewMessageDialog } from '~/components/messages/NewMessageDialog'
import { YearBadge } from '~/components/courses/YearBadge'
import { Avatar } from '~/components/ui/Avatar'
import { Button } from '~/components/ui/Button'
import { Card } from '~/components/ui/Card'
import { IconButton } from '~/components/ui/IconButton'
import { PageHeader } from '~/components/ui/PageHeader'
import { courses, findCourse, studentClass } from '~/data'
import './klas.css'

const DIALOG_ID = 'bericht-klas'

/** Klas (Figma: 'Klas'): trajectcoach, docenten en vakken in andere klassen */
export default function ClassPage() {
  const { group, studentCount, coach, teachers } = studentClass
  const coachLabel = `${coach.name} · ${coach.role}`
  const teacherRows = teachers.map(teacher => {
    const course = findCourse(teacher.courseId)
    return {
      ...teacher,
      course,
      label: `${teacher.name} · Docent ${course?.name ?? ''}`,
    }
  })
  // Vakken uit een ander jaar volg je met een andere klas (combinatietraject)
  const otherClasses = courses.filter(course => course.note)

  const [recipient, setRecipient] = useState(coachLabel)

  return (
    <>
      <title>Klas · Mijn studie</title>
      <PageHeader
        eyebrow={`${studentCount} studenten`}
        title={`Klas ${group}`}
      />

      <div className="p-klas">
        <Card title="Trajectcoach" subtitle="Voor vragen over je traject en je contract">
          <div className="p-klas__coach">
            <Avatar initials={personFromLabel(coachLabel).initials} size="large" />
            <div>
              <p className="text-heading-16">{coach.name}</p>
              <p className="text-body-14 text-subtle">{coach.role}</p>
            </div>
          </div>
          <Button
            variant="primary"
            icon={SendIcon}
            command="show-modal"
            commandfor={DIALOG_ID}
            onClick={() => setRecipient(coachLabel)}
          >
            Nieuw bericht
          </Button>
        </Card>

        <Card title="Docenten" subtitle="Per vak in je contract">
          <ul className="p-klas__list">
            {teacherRows.map(teacher => (
              <li key={teacher.courseId} className="p-klas__person">
                <Avatar initials={personFromLabel(teacher.label).initials} />
                <div className="p-klas__person-text">
                  <p className="text-label-14">{teacher.name}</p>
                  {teacher.course && (
                    <Link
                      to={`/vakken/${teacher.course.id}`}
                      className="text-body-14 p-klas__course"
                    >
                      {teacher.course.name}
                    </Link>
                  )}
                </div>
                <IconButton
                  icon={MailIcon}
                  label={`Bericht aan ${teacher.name}`}
                  command="show-modal"
                  commandfor={DIALOG_ID}
                  onClick={() => setRecipient(teacher.label)}
                />
              </li>
            ))}
          </ul>
        </Card>

        {otherClasses.length > 0 && (
          <Card
            title="Ook in andere klassen"
            subtitle="Vakken uit een ander jaar volg je met een andere groep"
          >
            <ul className="p-klas__list">
              {otherClasses.map(course => (
                <li key={course.id} className="p-klas__person">
                  <div className="p-klas__person-text">
                    <Link
                      to={`/vakken/${course.id}`}
                      className="text-label-14 p-klas__course"
                    >
                      {course.name}
                    </Link>
                    <p className="text-body-14 text-subtle">
                      Klas 1TI-A · {course.teacher}
                    </p>
                  </div>
                  <YearBadge year={course.year} />
                </li>
              ))}
            </ul>
          </Card>
        )}
      </div>

      <NewMessageDialog
        id={DIALOG_ID}
        extraRecipients={[coachLabel, ...teacherRows.map(t => t.label)]}
        defaultRecipient={recipient}
      />
    </>
  )
}
