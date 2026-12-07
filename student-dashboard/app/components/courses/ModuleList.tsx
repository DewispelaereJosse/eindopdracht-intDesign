import {
  ChevronDown,
  FlaskConical,
  Paperclip,
  PencilLine,
  Presentation,
} from 'lucide-react'
import type { CourseFile, CourseModule } from '~/data/types'
import { Card } from '../ui/Card'
import './ModuleList.css'

const FILE_ICONS = {
  theorie: Presentation,
  labo: FlaskConical,
  oefening: PencilLine,
  extra: Paperclip,
}

/**
 * Figma: component 'Cursusmodule'. Een accordion met native
 * <details name="…">: er staat telkens één module open, zonder JavaScript
 * (→ les Accessibility). Toetsenbord en screenreader werken vanzelf.
 */
export function ModuleList({
  courseId,
  modules,
}: {
  courseId: string
  modules: CourseModule[]
}) {
  return (
    <Card title="Cursus" subtitle="Per module: dia's, labo en extra bestanden">
      <div className="c-module-list">
        {modules.map((module, index) => (
          <details
            key={module.id}
            name={`modules-${courseId}`}
            className="c-module"
            open={index === 0}
          >
            <summary className="c-module__summary">
              <span className="c-module__number" aria-hidden="true">
                {index + 1}
              </span>
              <span className="c-module__titles">
                <span className="c-module__title">
                  <span className="text-heading-16">{module.title}</span>
                  <span className="text-label-12 text-subtle">
                    {module.weeks} · {lessonCount(module.items)}
                  </span>
                </span>
                <span className="text-body-14 text-subtle">
                  {module.description}
                </span>
              </span>
              <ChevronDown className="c-module__chevron" aria-hidden="true" />
            </summary>
            <ul className="c-module__files">
              {module.files.map(file => (
                <FileItem key={file.id} file={file} />
              ))}
            </ul>
          </details>
        ))}
      </div>
    </Card>
  )
}

/** "3 lessen · slides en checklist" → "3 lessen" */
function lessonCount(items: string) {
  return items.split(' · ')[0]
}

function FileItem({ file }: { file: CourseFile }) {
  const Icon = FILE_ICONS[file.type]
  return (
    <li className="c-module__file">
      <Icon aria-hidden="true" />
      <span className="c-module__file-type">{file.label}</span>
      <span className="c-module__file-title">{file.title}</span>
      <span className="text-label-12 text-subtle">
        {file.format} · {file.size}
      </span>
    </li>
  )
}
