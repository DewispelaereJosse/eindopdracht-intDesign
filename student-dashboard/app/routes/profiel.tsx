import { SettingsIcon } from '~/components/nav/icons/SettingsIcon'
import { FONTS, TEXT_SIZES, THEMES } from '~/components/settings/SettingsDialog'
import { Avatar } from '~/components/ui/Avatar'
import { Button } from '~/components/ui/Button'
import { Card } from '~/components/ui/Card'
import { DetailList } from '~/components/ui/DetailList'
import { PageHeader } from '~/components/ui/PageHeader'
import { progress } from '~/data'
import { useSettings } from '~/lib/settings'
import './profiel.css'

/** Label bij een waarde uit een lijst met opties */
function labelOf<T>(list: { value: T; label: string }[], value: T) {
  return list.find(item => item.value === value)?.label ?? ''
}

/** Mijn profiel (Figma: 'Profiel'): wie je bent en je voorkeuren */
export default function ProfilePage() {
  const student = progress.student
  const settings = useSettings()

  const details = [
    { label: 'Opleiding', value: student.program },
    { label: 'Klas', value: student.group },
    { label: 'Traject', value: student.trajectory },
    { label: 'Trajectcoach', value: student.coach },
    { label: 'Academiejaar', value: student.academicYear },
  ]

  // Dezelfde voorkeuren als in Figma; de rest staat in Instellingen
  const preferences = [
    { label: 'Thema', value: labelOf(THEMES, settings.theme) },
    { label: 'Lettertype', value: labelOf(FONTS, settings.font) },
    {
      label: 'Tekstgrootte',
      // "Normaal (16 px)" → "Normaal": de px-waarde helpt enkel bij het kiezen
      value: labelOf(TEXT_SIZES, settings.textSize).replace(/ \(.*\)$/, ''),
    },
    { label: 'Voorleesmodus', value: settings.readAloud ? 'Aan' : 'Uit' },
    {
      label: 'Taal',
      value: settings.language === 'nl' ? 'Nederlands' : 'English',
    },
  ]

  return (
    <>
      <title>Mijn profiel · Mijn studie</title>
      <PageHeader
        eyebrow="Je gegevens en voorkeuren"
        title="Mijn profiel"
      />

      <div className="p-profiel">
        <div className="c-card p-profiel__identity">
          <Avatar
            initials={`${student.firstName.charAt(0)}${student.lastName.charAt(0)}`}
            size="large"
          />
          <div>
            <h2 className="text-heading-20">
              {student.firstName} {student.lastName}
            </h2>
            <p className="text-body-14 text-subtle">
              Student · klas {student.group}
            </p>
          </div>
        </div>

        <div className="p-profiel__cards">
          <Card title="Mijn gegevens">
            <DetailList rows={details} />
          </Card>

          <Card title="Mijn voorkeuren">
            <DetailList rows={preferences} />
            <div>
              <Button
                icon={SettingsIcon}
                command="show-modal"
                commandfor="instellingen"
              >
                Naar instellingen
              </Button>
            </div>
          </Card>
        </div>
      </div>
    </>
  )
}
